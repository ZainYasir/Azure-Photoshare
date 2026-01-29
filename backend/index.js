import express from 'express';
import multer from 'multer';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { BlobServiceClient, StorageSharedKeyCredential } from '@azure/storage-blob';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Azure Storage setup
const account = process.env.AZURE_STORAGE_ACCOUNT;
const key = process.env.AZURE_STORAGE_KEY;
const containerName = process.env.AZURE_STORAGE_CONTAINER;

const sharedKeyCredential = new StorageSharedKeyCredential(account, key);
const blobServiceClient = new BlobServiceClient(
  `https://${account}.blob.core.windows.net`,
  sharedKeyCredential
);

// Create container if it doesn't exist
async function createContainer() {
  const containerClient = blobServiceClient.getContainerClient(containerName);
  const exists = await containerClient.exists();
  if (!exists) {
    await containerClient.create({ access: 'container' });
    console.log(`Container "${containerName}" created`);
  }
}
createContainer();

// Multer setup for file upload
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Ratings JSON file
const ratingsFile = path.join(process.cwd(), 'ratings.json');

function readRatings() {
  try {
    return JSON.parse(fs.readFileSync(ratingsFile, 'utf-8'));
  } catch {
    return {};
  }
}

function writeRatings(data) {
  fs.writeFileSync(ratingsFile, JSON.stringify(data, null, 2));
}

// Upload endpoint
app.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).send('No file uploaded');

    // Capture metadata from frontend
    const { title, caption, location, people } = req.body;

    const blobName = `${Date.now()}-${req.file.originalname}`;
    const containerClient = blobServiceClient.getContainerClient(containerName);
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    await blockBlobClient.upload(req.file.buffer, req.file.size, {
      blobHTTPHeaders: { blobContentType: req.file.mimetype },
    });

    const url = `https://${account}.blob.core.windows.net/${containerName}/${blobName}`;

    // Generate an image ID for ratings
    const imageId = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // Return URL + metadata + ID
    res.json({
      id: imageId,
      imageUrl: url,
      title,
      caption,
      location,
      people
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Upload failed');
  }
});

// List images endpoint
app.get('/images', async (req, res) => {
  try {
    const containerClient = blobServiceClient.getContainerClient(containerName);
    const urls = [];
    for await (const blob of containerClient.listBlobsFlat()) {
      const imageId = blob.name.split('-')[0] + '-' + Math.floor(Math.random() * 1000); // fallback ID
      urls.push({
        id: imageId,
        imageUrl: `https://${account}.blob.core.windows.net/${containerName}/${blob.name}`
      });
    }
    res.json(urls);
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to list images');
  }
});

// Submit rating
app.post('/rate', (req, res) => {
  try {
    const { imageId, name, rating } = req.body;
    if (!imageId || !name || !rating) return res.status(400).send('Missing fields');

    const allRatings = readRatings();

    if (!allRatings[imageId]) allRatings[imageId] = [];
    allRatings[imageId].push({ name, rating: Number(rating) });

    writeRatings(allRatings);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to save rating');
  }
});

// Fetch ratings for an image
app.get('/ratings/:imageId', (req, res) => {
  const allRatings = readRatings();
  res.json(allRatings[req.params.imageId] || []);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
