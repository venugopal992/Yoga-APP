import React, { useState } from 'react';
import { Heart, Calendar, BookOpen, User, Play, Clock, Star, ChevronRight } from 'lucide-react';

const YogaApp = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [completedSessions, setCompletedSessions] = useState([]);
  const [selectedPose, setSelectedPose] = useState(null);

  const poses = [
    { id: 1, name: 'Mountain Pose', sanskrit: 'Tadasana', level: 'Beginner', duration: '2 min', benefits: 'Improves posture, strengthens thighs', image: '🧘' },
    { id: 2, name: 'Downward Dog', sanskrit: 'Adho Mukha Svanasana', level: 'Beginner', duration: '3 min', benefits: 'Stretches hamstrings, strengthens arms', image: '🐕' },
    { id: 3, name: 'Warrior I', sanskrit: 'Virabhadrasana I', level: 'Intermediate', duration: '4 min', benefits: 'Builds focus, strength, and stability', image: '⚔️' },
    { id: 4, name: 'Tree Pose', sanskrit: 'Vrksasana', level: 'Beginner', duration: '3 min', benefits: 'Improves balance and concentration', image: '🌳' },
    { id: 5, name: 'Child Pose', sanskrit: 'Balasana', level: 'Beginner', duration: '5 min', benefits: 'Relaxes body, relieves stress', image: '🙏' },
    { id: 6, name: 'Cobra Pose', sanskrit: 'Bhujangasana', level: 'Intermediate', duration: '3 min', benefits: 'Strengthens spine, opens chest', image: '🐍' },
  ];

  const sessions = [
    { id: 1, title: 'Morning Flow', duration: '20 min', level: 'Beginner', description: 'Gentle wake-up sequence to energize your day' },
    { id: 2, title: 'Power Vinyasa', duration: '45 min', level: 'Advanced', description: 'Dynamic flow to build strength and stamina' },
    { id: 3, title: 'Evening Relaxation', duration: '30 min', level: 'All Levels', description: 'Calming practice to unwind before bed' },
    { id: 4, title: 'Core Strength', duration: '25 min', level: 'Intermediate', description: 'Focus on building core stability' },
  ];

  const availableSlots = [
    { date: 'Mon, Dec 2', time: '9:00 AM', available: true },
    { date: 'Mon, Dec 2', time: '5:00 PM', available: true },
    { date: 'Tue, Dec 3', time: '9:00 AM', available: false },
    { date: 'Tue, Dec 3', time: '5:00 PM', available: true },
    { date: 'Wed, Dec 4', time: '9:00 AM', available: true },
    { date: 'Wed, Dec 4', time: '5:00 PM', available: true },
  ];

  const markComplete = (sessionId) => {
    if (!completedSessions.includes(sessionId)) {
      setCompletedSessions([...completedSessions, sessionId]);
    }
  };

  const HomePage = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome Back!</h1>
        <p className="text-purple-100 mb-6">Continue your yoga journey today</p>
        <div className="flex gap-4">
          <div className="bg-white/20 backdrop-blur rounded-lg p-4 flex-1">
            <div className="text-2xl font-bold">{completedSessions.length}</div>
            <div className="text-sm text-purple-100">Sessions Complete</div>
          </div>
          <div className="bg-white/20 backdrop-blur rounded-lg p-4 flex-1">
            <div className="text-2xl font-bold">{completedSessions.length * 25}</div>
            <div className="text-sm text-purple-100">Minutes Practiced</div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4 text-gray-800">Quick Start</h2>
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => setActiveTab('sessions')} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition text-left">
            <Play className="text-purple-600 mb-3" size={32} />
            <div className="font-semibold text-gray-800">Start Session</div>
            <div className="text-sm text-gray-500">Pre-recorded classes</div>
          </button>
          <button onClick={() => setActiveTab('booking')} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition text-left">
            <Calendar className="text-indigo-600 mb-3" size={32} />
            <div className="font-semibold text-gray-800">Book Live Class</div>
            <div className="text-sm text-gray-500">1-on-1 with instructor</div>
          </button>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4 text-gray-800">Featured Poses</h2>
        <div className="grid grid-cols-3 gap-3">
          {poses.slice(0, 3).map(pose => (
            <div key={pose.id} onClick={() => { setSelectedPose(pose); setActiveTab('poses'); }} className="bg-white p-4 rounded-xl shadow-md cursor-pointer hover:shadow-lg transition text-center">
              <div className="text-4xl mb-2">{pose.image}</div>
              <div className="font-semibold text-sm text-gray-800">{pose.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const PosesPage = () => (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Pose Library</h1>
      {selectedPose ? (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <button onClick={() => setSelectedPose(null)} className="text-purple-600 mb-4 hover:underline">← Back to all poses</button>
          <div className="text-center mb-6">
            <div className="text-7xl mb-4">{selectedPose.image}</div>
            <h2 className="text-2xl font-bold text-gray-800">{selectedPose.name}</h2>
            <p className="text-gray-500 italic">{selectedPose.sanskrit}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">Level</div>
              <div className="font-semibold text-purple-700">{selectedPose.level}</div>
            </div>
            <div className="bg-indigo-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">Duration</div>
              <div className="font-semibold text-indigo-700">{selectedPose.duration}</div>
            </div>
          </div>
          <div className="mb-6">
            <h3 className="font-semibold text-gray-800 mb-2">Benefits</h3>
            <p className="text-gray-600">{selectedPose.benefits}</p>
          </div>
          <div className="mb-4">
            <h3 className="font-semibold text-gray-800 mb-2">Instructions</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-600">
              <li>Stand with feet hip-width apart</li>
              <li>Engage your core and lengthen your spine</li>
              <li>Breathe deeply and hold the position</li>
              <li>Focus on your alignment and balance</li>
            </ol>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {poses.map(pose => (
            <div key={pose.id} onClick={() => setSelectedPose(pose)} className="bg-white rounded-xl shadow-md p-5 cursor-pointer hover:shadow-lg transition flex items-center gap-4">
              <div className="text-5xl">{pose.image}</div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{pose.name}</h3>
                <p className="text-sm text-gray-500 italic">{pose.sanskrit}</p>
                <div className="flex gap-3 mt-2">
                  <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">{pose.level}</span>
                  <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">{pose.duration}</span>
                </div>
              </div>
              <ChevronRight className="text-gray-400" />
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const SessionsPage = () => (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Guided Sessions</h1>
      {sessions.map(session => (
        <div key={session.id} className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-bold text-lg text-gray-800">{session.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{session.description}</p>
            </div>
            {completedSessions.includes(session.id) && (
              <Star className="text-yellow-500 fill-yellow-500" size={24} />
            )}
          </div>
          <div className="flex gap-3 mb-4">
            <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full flex items-center gap-1">
              <Clock size={12} /> {session.duration}
            </span>
            <span className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">{session.level}</span>
          </div>
          <button 
            onClick={() => markComplete(session.id)}
            className={`w-full py-3 rounded-lg font-semibold transition ${
              completedSessions.includes(session.id) 
                ? 'bg-gray-200 text-gray-600' 
                : 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white hover:from-purple-600 hover:to-indigo-700'
            }`}
          >
            {completedSessions.includes(session.id) ? 'Completed ✓' : 'Start Session'}
          </button>
        </div>
      ))}
    </div>
  );

  const BookingPage = () => (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Book Live Session</h1>
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl p-6 text-white mb-6">
        <h2 className="text-xl font-bold mb-2">1-on-1 Private Sessions</h2>
        <p className="text-purple-100">Personalized yoga instruction tailored to your goals</p>
      </div>
      <div className="space-y-3">
        {availableSlots.map((slot, index) => (
          <div key={index} className={`bg-white rounded-xl shadow-md p-5 flex items-center justify-between ${!slot.available && 'opacity-50'}`}>
            <div>
              <div className="font-semibold text-gray-800">{slot.date}</div>
              <div className="text-sm text-gray-500">{slot.time}</div>
            </div>
            <button 
              disabled={!slot.available}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                slot.available 
                  ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white hover:from-purple-600 hover:to-indigo-700' 
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            >
              {slot.available ? 'Book' : 'Booked'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const ProfilePage = () => (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Your Profile</h1>
      <div className="bg-white rounded-xl shadow-md p-6 text-center">
        <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
          YP
        </div>
        <h2 className="text-xl font-bold text-gray-800">Yoga Practitioner</h2>
        <p className="text-gray-500">Member since Nov 2025</p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="font-bold text-gray-800 mb-4">Your Progress</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-600">Sessions Completed</span>
              <span className="text-sm font-semibold text-purple-600">{completedSessions.length}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 rounded-full" style={{width: `${(completedSessions.length / sessions.length) * 100}%`}}></div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-purple-700">{completedSessions.length * 25}</div>
              <div className="text-xs text-gray-600">Minutes</div>
            </div>
            <div className="bg-indigo-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-indigo-700">{completedSessions.length}</div>
              <div className="text-xs text-gray-600">Streak Days</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      <div className="max-w-2xl mx-auto pb-24">
        <div className="p-6">
          {activeTab === 'home' && <HomePage />}
          {activeTab === 'poses' && <PosesPage />}
          {activeTab === 'sessions' && <SessionsPage />}
          {activeTab === 'booking' && <BookingPage />}
          {activeTab === 'profile' && <ProfilePage />}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-2xl mx-auto px-6 py-3">
          <div className="flex justify-around">
            <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 py-2 px-4 transition ${activeTab === 'home' ? 'text-purple-600' : 'text-gray-400'}`}>
              <Heart size={24} fill={activeTab === 'home' ? 'currentColor' : 'none'} />
              <span className="text-xs font-medium">Home</span>
            </button>
            <button onClick={() => setActiveTab('poses')} className={`flex flex-col items-center gap-1 py-2 px-4 transition ${activeTab === 'poses' ? 'text-purple-600' : 'text-gray-400'}`}>
              <BookOpen size={24} />
              <span className="text-xs font-medium">Poses</span>
            </button>
            <button onClick={() => setActiveTab('sessions')} className={`flex flex-col items-center gap-1 py-2 px-4 transition ${activeTab === 'sessions' ? 'text-purple-600' : 'text-gray-400'}`}>
              <Play size={24} />
              <span className="text-xs font-medium">Sessions</span>
            </button>
            <button onClick={() => setActiveTab('booking')} className={`flex flex-col items-center gap-1 py-2 px-4 transition ${activeTab === 'booking' ? 'text-purple-600' : 'text-gray-400'}`}>
              <Calendar size={24} />
              <span className="text-xs font-medium">Book</span>
            </button>
            <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1 py-2 px-4 transition ${activeTab === 'profile' ? 'text-purple-600' : 'text-gray-400'}`}>
              <User size={24} />
              <span className="text-xs font-medium">Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YogaApp;
