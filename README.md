# 📸 Azure PhotoShare — Cloud-Based Image Sharing Platform

A full-stack cloud-based photo sharing platform built using **React + Node.js + Azure Blob Storage**. This application enables users to upload photos with metadata and allows others to browse and rate them in real-time.

This project demonstrates real-world cloud integration, secure media handling, and scalable backend architecture using Microsoft Azure.

---

## 🚀 Features

* **📤 Upload photos with:**
    * Title & Caption
    * Location
    * People tagging
* **☁️ Cloud image storage:** Integrated with Azure Blob Storage.
* **🖼️ Real-time gallery view:** Instant display of uploaded media.
* **⭐ Photo rating system:** Rate photos with usernames.
* **🔄 Live refresh:** Dynamic UI updates.
* **⚡ High Performance:** Fast and scalable backend API.

---

## 🏗️ Tech Stack

### Frontend
* **React** + **TypeScript**
* **Tailwind CSS** (Styling)
* **Axios** (API Requests)
* **Lucide Icons**

### Backend
* **Node.js** & **Express.js**
* **Multer** (File handling)
* **Azure Blob Storage SDK**

### Cloud
* **Microsoft Azure Blob Storage**

---

## ☁️ Azure Integration – How It Works



1.  **Upload:** User uploads an image via the React frontend.
2.  **Processing:** Backend receives the image using Multer memory storage.
3.  **Streaming:** Image is streamed directly to **Azure Blob Storage**.
4.  **Response:** Azure returns a public blob URL.
5.  **Sync:** Backend sends the URL and metadata back to the frontend.
6.  **Display:** Gallery dynamically renders images using Azure-hosted URLs.

> **Key Benefits:** High performance, secure storage, cloud scalability, and minimal backend disk usage.

### 🖼️ UI Screenshots
**Landing Page**
![Landing Page](./preview/Landing.png)

**Gallery Page**
![Gallery Page](./preview/galleryPage.png)


---
### 📂 Project Structure
* Azure-Photoshare/
* │
* ├── frontend/     # React app
* └── backend/      # Express + Azure API

### ⚙️ Setup Instructions
1️⃣ Clone the repository
git clone https://github.com/ZainYasir/Azure-Photoshare.git
cd Azure-Photoshare

2️⃣ Configure Azure Environment Variables

**Create file:**

* backend/.env


* Add:

AZURE_STORAGE_ACCOUNT=your_account_name  
AZURE_STORAGE_KEY=your_account_key  
AZURE_STORAGE_CONTAINER=your_container_name  
PORT=5000  


⚠️ Never commit .env to GitHub.

3️⃣ Install Dependencies

**Backend**

cd backend  
npm install  



**Frontend**

cd ../frontend
npm install

4️⃣ Run Backend
cd backend
node index.js


Backend runs at:

http://localhost:5000

5️⃣ Run Frontend
cd ../frontend
npm start


Frontend runs at:

http://localhost:3000

## 👨‍💻 Author

**Zain Yasir**
*AI & ML Engineer | Full Stack Developer | Cloud & AI Enthusiast*
