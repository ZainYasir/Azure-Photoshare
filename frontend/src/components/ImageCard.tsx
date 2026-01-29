import { MapPin, Users, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ImageData } from '../types';
import axios from 'axios';

interface ImageCardProps {
  image: ImageData;
}

function ImageCard({ image }: ImageCardProps) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [avgRating, setAvgRating] = useState<number | null>(null);

  const fetchRating = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/ratings/${image.id}`);
      const ratings = res.data;
      if (ratings.length) {
        const avg = ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length;
        setAvgRating(Number(avg.toFixed(1)));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRating();
  }, []);

  const handleSubmitRating = async () => {
    if (!name) {
      setMessage('Please enter your name');
      return;
    }

    try {
      await axios.post('http://localhost:5000/rate', {
        imageId: image.id,
        name,
        rating,
      });
      setMessage('Rating submitted!');
      fetchRating();
    } catch (err) {
      console.error(err);
      setMessage('Failed to submit rating');
    }
  };

  return (
    <div className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={image.imageUrl}
          alt={image.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-5 space-y-3">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">
          {image.title}
        </h3>
        <p className="text-gray-600 mb-2 line-clamp-2 min-h-[3rem]">
          {image.caption}
        </p>
        <div className="space-y-1 text-sm text-gray-500">
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
            {image.location}
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-2 flex-shrink-0" />
            {image.people}
          </div>
        </div>

        {avgRating && (
          <div className="flex items-center text-yellow-500">
            <Star className="w-4 h-4 mr-1" />
            <span className="font-semibold">{avgRating} / 5</span>
          </div>
        )}

        <div className="mt-2 space-y-2">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{n} Star{n > 1 ? 's' : ''}</option>
            ))}
          </select>
          <button
            onClick={handleSubmitRating}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all"
          >
            Submit Rating
          </button>
          {message && <p className="text-sm text-gray-600">{message}</p>}
        </div>
      </div>
    </div>
  );
}

export default ImageCard;
