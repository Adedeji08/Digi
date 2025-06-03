import React from 'react';
import {  Clock, TrendingUp, Users, BookOpen, DollarSign, Trophy } from 'lucide-react';
import { Profile } from '../../../components/types';

interface UserProfile {
  profile: Profile | null;
}
const Educator: React.FC<UserProfile> = ({ profile }) => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, {profile?.fullname} 👋</h1>
        <p className="text-gray-600">Here's what's happening with your courses today.</p>
      </div>

      {/* Share Expertise Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 mb-8 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20">
          <div className="w-full h-full bg-gradient-to-l from-purple-400 to-pink-400 rounded-r-xl flex items-center justify-center">
            <div className="text-6xl">🎯📊💡</div>
          </div>
        </div>
        <div className="relative z-10 max-w-md">
          <h2 className="text-xl font-bold mb-4">Share your expertise with students around the world.</h2>
          <button className="bg-green-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors">
            Create new course
          </button>
        </div>
      </div>

      {/* Time Filter */}
      <div className="flex gap-4 mb-6">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium">Today</button>
        <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Last 7 days</button>
        <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Last 30 days</button>
        <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Custom range</button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-sm text-gray-600">Total students</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">1,245</div>
          <div className="text-sm text-gray-500">↗ +18.2% vs last period</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-sm text-gray-600">Total courses</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">3</div>
          <div className="text-sm text-gray-500">↗ 0% vs last period</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
            <span className="text-sm text-gray-600">Total course views</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">2,456</div>
          <div className="text-sm text-gray-500">↗ +1% vs last period</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-sm text-gray-600">Total earnings</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">$1000.57</div>
          <div className="text-sm text-gray-500">↗ +185.1% vs last period</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Live Classes */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming live classes</h3>
            <button className="text-blue-600 text-sm hover:underline">View all →</button>
          </div>
          
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-medium text-gray-900 mb-1">Introduction to UX design principles</h4>
              <p className="text-sm text-gray-500 mb-2">Entrepreneurship course</p>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>10:00 am - 11:00 am</span>
                <button className="ml-auto bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700 transition-colors">
                  Today
                </button>
              </div>
            </div>
            
            <div className="border-l-4 border-gray-300 pl-4">
              <h4 className="font-medium text-gray-900 mb-1">Advanced JavaScript concepts</h4>
              <p className="text-sm text-gray-500 mb-2">Web development course</p>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>2:00 pm - 3:40 pm</span>
                <span className="ml-auto text-gray-500">Tomorrow</span>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Highlights */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance highlights</h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500">Top performing course this Week</p>
                <p className="font-medium text-gray-900">Machine Learning Basics</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500">Most viewed course today</p>
                <p className="font-medium text-gray-900">Python for Beginners</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Trophy className="w-4 h-4 text-yellow-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500">Average completion rate</p>
                <p className="font-medium text-gray-900">87.5%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Educator