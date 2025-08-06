import React, { useState } from 'react';
import { Dumbbell, Zap, Timer, Trophy, Users, Play, ChevronRight, Star, Calendar } from 'lucide-react';

const Workouts = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedWorkout, setSelectedWorkout] = useState(null);

  const workoutCategories = ['all', 'strength', 'cardio', 'flexibility', 'hiit'];

  const workouts = [
    {
      id: 1,
      title: "Full Body Strength",
      category: "strength",
      duration: 45,
      difficulty: "Intermediate",
      calories: 380,
      equipment: "Dumbbells, Barbell",
      rating: 4.8,
      image: "💪",
      exercises: 8,
      description: "Complete full-body strength training focusing on compound movements"
    },
    {
      id: 2,
      title: "HIIT Cardio Blast",
      category: "hiit",
      duration: 25,
      difficulty: "Advanced",
      calories: 420,
      equipment: "No Equipment",
      rating: 4.9,
      image: "🔥",
      exercises: 6,
      description: "High-intensity interval training to boost metabolism and burn fat"
    },
    {
      id: 3,
      title: "Morning Yoga Flow",
      category: "flexibility",
      duration: 30,
      difficulty: "Beginner",
      calories: 150,
      equipment: "Yoga Mat",
      rating: 4.7,
      image: "🧘",
      exercises: 12,
      description: "Gentle yoga sequence to start your day with energy and flexibility"
    },
    {
      id: 4,
      title: "Sprint Intervals",
      category: "cardio",
      duration: 20,
      difficulty: "Advanced",
      calories: 350,
      equipment: "Treadmill",
      rating: 4.6,
      image: "🏃",
      exercises: 5,
      description: "High-intensity sprint intervals for improved cardiovascular fitness"
    },
    {
      id: 5,
      title: "Upper Body Power",
      category: "strength",
      duration: 35,
      difficulty: "Intermediate",
      calories: 280,
      equipment: "Dumbbells",
      rating: 4.8,
      image: "💪",
      exercises: 7,
      description: "Focused upper body workout targeting chest, back, shoulders, and arms"
    },
    {
      id: 6,
      title: "Core & Abs Crusher",
      category: "strength",
      duration: 20,
      difficulty: "Intermediate",
      calories: 200,
      equipment: "No Equipment",
      rating: 4.9,
      image: "⚡",
      exercises: 10,
      description: "Intensive core workout to build strength and definition"
    }
  ];

  const stats = [
    { label: "Total Workouts", value: "150+", icon: <Dumbbell className="w-6 h-6" /> },
    { label: "Active Users", value: "50K+", icon: <Users className="w-6 h-6" /> },
    { label: "Calories Burned", value: "2M+", icon: <Zap className="w-6 h-6" /> },
    { label: "Success Rate", value: "94%", icon: <Trophy className="w-6 h-6" /> }
  ];

  const filteredWorkouts = activeCategory === 'all' 
    ? workouts 
    : workouts.filter(workout => workout.category === activeCategory);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-400 bg-green-500/20';
      case 'Intermediate': return 'text-yellow-400 bg-yellow-500/20';
      case 'Advanced': return 'text-red-400 bg-red-500/20';
      default: return 'text-blue-400 bg-blue-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header 
      <nav className="flex justify-between items-center px-12 py-6">
        <div className="text-2xl font-bold text-white">myFitClock</div>
        <div className="flex space-x-8 text-slate-300">
          <a href="#" className="hover:text-blue-400 transition-colors">Home</a>
          <a href="#" className="hover:text-blue-400 transition-colors">About Us</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Nutrition</a>
          <a href="#" className="text-blue-400">Workouts</a>
        </div>
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all">
          Login/SignUp
        </button>
      </nav> */}

      {/* Hero Section */}
      <section className="px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-8">
              <Dumbbell className="w-4 h-4 text-blue-400 mr-2" />
              <span className="text-blue-300 text-sm">Professional Workouts</span>
            </div>
            <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Unleash Your
              <span className="block text-blue-400">Inner Strength</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-10">
              Access professionally designed workouts for every fitness level. 
              From strength training to cardio, find the perfect routine to achieve your goals.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              {stats.map((stat, index) => (
                <div key={index} className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center justify-center text-blue-400 mb-2">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex justify-center space-x-4">
              <button className="bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-4 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                Start Working Out
              </button>
              <button className="border border-slate-600 px-8 py-4 rounded-full text-white font-semibold hover:bg-slate-800 transition-all flex items-center">
                <Play className="w-4 h-4 mr-2" />
                Preview Workouts
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-12 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {workoutCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all capitalize ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-slate-800/50 text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Workouts Grid */}
      <section className="px-12 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredWorkouts.map((workout) => (
              <div 
                key={workout.id} 
                className="bg-slate-800/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition-all group cursor-pointer"
                onClick={() => setSelectedWorkout(workout)}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-3xl">{workout.image}</div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-white">{workout.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{workout.title}</h3>
                  <p className="text-slate-300 text-sm mb-4">{workout.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm">Duration</span>
                      <div className="flex items-center text-white">
                        <Timer className="w-4 h-4 mr-1" />
                        <span className="text-sm font-semibold">{workout.duration} min</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm">Difficulty</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(workout.difficulty)}`}>
                        {workout.difficulty}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm">Exercises</span>
                      <span className="text-white text-sm font-semibold">{workout.exercises}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm">Calories</span>
                      <div className="flex items-center text-white">
                        <Zap className="w-4 h-4 mr-1 text-yellow-400" />
                        <span className="text-sm font-semibold">{workout.calories}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 py-3 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all group-hover:scale-105">
                      Start Workout
                    </button>
                    <button className="px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition-all">
                      <Play className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workout Detail Modal */}
      {selectedWorkout && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="text-4xl">{selectedWorkout.image}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{selectedWorkout.title}</h3>
                    <div className="flex items-center space-x-1 mt-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-slate-300">{selectedWorkout.rating} • {selectedWorkout.difficulty}</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedWorkout(null)}
                  className="text-slate-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>
              
              <p className="text-slate-300 mb-6">{selectedWorkout.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-700/50 p-4 rounded-lg">
                  <div className="text-slate-400 text-sm">Duration</div>
                  <div className="text-white font-semibold">{selectedWorkout.duration} minutes</div>
                </div>
                <div className="bg-slate-700/50 p-4 rounded-lg">
                  <div className="text-slate-400 text-sm">Calories</div>
                  <div className="text-white font-semibold">{selectedWorkout.calories} cal</div>
                </div>
                <div className="bg-slate-700/50 p-4 rounded-lg">
                  <div className="text-slate-400 text-sm">Exercises</div>
                  <div className="text-white font-semibold">{selectedWorkout.exercises} exercises</div>
                </div>
                <div className="bg-slate-700/50 p-4 rounded-lg">
                  <div className="text-slate-400 text-sm">Equipment</div>
                  <div className="text-white font-semibold">{selectedWorkout.equipment}</div>
                </div>
              </div>
              
              <div className="flex space-x-4">
                <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 py-4 rounded-lg text-white font-bold hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                  Start This Workout
                </button>
                <button className="px-6 py-4 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition-all flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="px-12 py-20 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Fitness Journey?
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Join our community of fitness enthusiasts and transform your body with expert-designed workouts.
          </p>
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 px-10 py-4 rounded-full text-white font-bold text-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all">
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
};

export default Workouts;