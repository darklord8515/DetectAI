import React from 'react';
import { Shield, Users, Target, Zap, Eye, Lock } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Our Mission</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dedicated to protecting national security through advanced AI-powered detection systems
            that identify deepfakes and misinformation before they can cause harm.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <div className="flex items-center mb-6">
            <Target className="w-8 h-8 text-blue-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed">
            In an era where artificial intelligence can create convincing fake content, we stand as guardians
            of truth and security. Our cutting-edge detection system protects defense operations, public 
            institutions, and critical infrastructure from sophisticated misinformation campaigns and 
            deepfake attacks that threaten national security and public trust.
          </p>
        </div>

        {/* Technology Stack */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <div className="flex items-center mb-6">
            <Zap className="w-8 h-8 text-green-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Advanced Technology</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Eye className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Computer Vision</h3>
              <p className="text-gray-600">Advanced image and video analysis algorithms</p>
            </div>
            <div className="text-center p-4">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Neural Networks</h3>
              <p className="text-gray-600">Deep learning models for pattern recognition</p>
            </div>
            <div className="text-center p-4">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Lock className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Secure Processing</h3>
              <p className="text-gray-600">End-to-end encrypted analysis pipeline</p>
            </div>
          </div>
        </div>

        {/* Team Details */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center mb-8">
            <Users className="w-8 h-8 text-purple-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Team Noxora</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Team Leadership</h3>
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
                <h4 className="text-lg font-bold text-gray-900">Mohamed Fayez</h4>
                <p className="text-blue-600 font-semibold mb-3">Team Leader</p>
                <p className="text-gray-700">
                  Cybersecurity enthusiast with learnings in defense systems and threat analysis.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Core Team Members</h3>
              <div className="space-y-6">
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-gray-900">Isaac Prince</h4>
                  <p className="text-green-600 font-medium">AI Engineer</p>
                  <p className="text-gray-600 text-sm">
                    Machine learning expert specializing in neural network architecture and model optimization.
                  </p>
                </div>
                
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-gray-900">Sadaam Hussain</h4>
                  <p className="text-blue-600 font-medium">Developer</p>
                  <p className="text-gray-600 text-sm">
                    App and Frontend developer with a passion for building secure and user-friendly applications.
                  </p>
                </div>
                
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-gray-900"></h4>
                  <p className="text-purple-600 font-medium"> </p>
                  <p className="text-gray-600 text-sm">
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center bg-gray-50 rounded-lg p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Built for Trinetra'25</h3>
            <p className="text-gray-700 mb-4">
              This project was developed as part of the Trinetra'25 Hackathon, showcasing innovative 
              solutions for national security challenges in the digital age.
            </p>
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg">
              <Shield className="w-5 h-5 mr-2" />
              Protecting Our Digital Future
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;