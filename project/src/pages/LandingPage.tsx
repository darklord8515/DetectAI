import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Zap, Eye, AlertTriangle, Upload, Search, CheckCircle, Users } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            AI-Powered Deepfake &<br />
            <span className="text-blue-600">Misinformation Detection</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            Protecting defense systems from misinformation and deepfake threats with AI-driven detection.
          </p>
          <Link
            to="/upload"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Shield className="w-6 h-6 mr-2" />
            Get Started
          </Link>
        </div>
      </section>

      {/* Problem Highlight Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <AlertTriangle className="w-16 h-16 text-red-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">The Critical Challenge</h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Deepfakes and AI-powered misinformation pose a real threat to national defense. 
            Our system detects and prevents them in real-time.
          </p>
        </div>
      </section>

      {/* Workflow Preview Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <Upload className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload</h3>
              <p className="text-gray-600">Upload images, videos, or audio files for analysis</p>
            </div>
            <div className="text-center group">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                <Search className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Analysis</h3>
              <p className="text-gray-600">Advanced AI algorithms analyze the content for authenticity</p>
            </div>
            <div className="text-center group">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200 transition-colors">
                <Eye className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Detection</h3>
              <p className="text-gray-600">Identify deepfakes and misinformation with high accuracy</p>
            </div>
            <div className="text-center group">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 transition-colors">
                <CheckCircle className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Results</h3>
              <p className="text-gray-600">Receive detailed reports with confidence scores</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why It Matters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <Shield className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Defense Security</h3>
              <p className="text-gray-600">
                Protects national defense systems against sophisticated misinformation campaigns 
                and deepfake attacks that could compromise security operations.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <Zap className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Real-Time Detection</h3>
              <p className="text-gray-600">
                Provides instant alerts and analysis results, enabling rapid response to 
                potential threats before they can cause damage.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <Eye className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Practical Solution</h3>
              <p className="text-gray-600">
                Lightweight, deployable system that integrates seamlessly with existing 
                infrastructure without requiring extensive technical expertise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Meet Our Team</h2>
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="flex justify-center mb-6">
              <Users className="w-16 h-16 text-blue-600" />
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Team Noxora</h3>
                <p className="text-lg text-blue-600 font-semibold">Team Leader: Mohamed Fayez</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="text-center">
                  <h4 className="font-semibold text-gray-900">Isaac Prince</h4>
                  <p className="text-gray-600">AI Engineer</p>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-gray-900">Sadaam Hussain</h4>
                  <p className="text-gray-600">Developer</p>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white text-center">
        <p className="text-lg">
          Built by Team Noxora for <span className="font-semibold text-blue-400">Trinetra'25 Hackathon</span>
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;