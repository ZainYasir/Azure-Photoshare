import { useNavigate } from 'react-router-dom';
import { Camera, Images } from 'lucide-react';

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              PhotoShare
            </h1>
            <p className="text-xl text-gray-600">
              Share your moments with the world
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <button
              onClick={() => navigate('/creator')}
              className="group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-12"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              <Camera className="w-20 h-20 mx-auto mb-6 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Creator</h2>
              <p className="text-gray-600">
                Upload and share your beautiful photos with metadata
              </p>
            </button>

            <button
              onClick={() => navigate('/consumer')}
              className="group relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-12"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-teal-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              <Images className="w-20 h-20 mx-auto mb-6 text-cyan-600 group-hover:scale-110 transition-transform duration-300" />
              <h2 className="text-3xl font-bold text-gray-800 mb-3">Consumer</h2>
              <p className="text-gray-600">
                Browse and discover amazing photos from creators
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
