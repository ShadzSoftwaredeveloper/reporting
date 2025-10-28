import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { AlertCircle, Flag, MapPin, Camera, TrendingUp } from 'lucide-react';

export const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="bg-red-600 rounded-lg p-2">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-red-600">iReporter</h1>
                <p className="text-xs text-gray-500">Empowering Communities</p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => navigate('/signin')}
              >
                Sign In
              </Button>
              <Button
                onClick={() => navigate('/signup')}
              >
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="relative py-32 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(220, 38, 38, 0.85), rgba(234, 88, 12, 0.85)), url('https://images.unsplash.com/photo-1761002278041-509b63db5c58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwY29tbXVuaXR5JTIwZ292ZXJubWVudCUyMGJ1aWxkaW5nfGVufDF8fHx8MTc2MTEwNDUxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full border border-white/30">
              <Flag className="w-4 h-4" />
              <span>Report. Track. Make a Difference.</span>
            </div>
            
            <h2 className="text-white max-w-3xl mx-auto">
              Empowering Citizens to Report Corruption and Request Government Intervention
            </h2>
            
            <p className="text-white/90 max-w-2xl mx-auto">
              iReporter is a platform that enables citizens to bring any form of corruption to the notice of 
              appropriate authorities and the general public. Users can also report on things that need 
              government intervention.
            </p>

            <div className="flex items-center justify-center gap-4">
              <Button
                size="lg"
                variant="secondary"
                onClick={() => navigate('/signup')}
              >
                Get Started
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/signin')}
                className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
              >
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Geolocation Tracking</h3>
            <p className="text-gray-600">
              Pinpoint exact incident locations with interactive Google Maps integration and precise coordinates.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Camera className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Media Evidence</h3>
            <p className="text-gray-600">
              Upload photos and videos to provide visual evidence and strengthen your incident reports.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Real-time Tracking</h3>
            <p className="text-gray-600">
              Monitor the status of your reports and track resolution progress in real-time.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-red-600 rounded-lg p-1.5">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <span className="text-gray-900">iReporter</span>
            </div>
            <p className="text-gray-600">© 2025 iReporter. Empowering communities through transparency.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};