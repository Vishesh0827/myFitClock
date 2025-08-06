import React, { useState } from 'react';
import { Apple, Utensils, Target, TrendingUp, Clock, Users, ChevronRight, Play } from 'lucide-react';

const Nutrition = () => {
  const [activeTab, setActiveTab] = useState('plans');

  const nutritionPlans = [
    {
      id: 1,
      title: "Weight Loss Plan",
      description: "Balanced calorie-deficit meals designed for sustainable weight loss",
      calories: "1500-1800",
      duration: "12 weeks",
      meals: 4,
      image: "🥗"
    },
    {
      id: 2,
      title: "Muscle Building",
      description: "High-protein meals to support muscle growth and recovery",
      calories: "2200-2800",
      duration: "16 weeks",
      meals: 6,
      image: "🥩"
    },
    {
      id: 3,
      title: "Maintenance Plan",
      description: "Balanced nutrition for maintaining your current healthy weight",
      calories: "1800-2200",
      duration: "Ongoing",
      meals: 3,
      image: "🍎"
    }
  ];

  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Personalized Meal Plans",
      description: "Custom nutrition plans tailored to your goals, preferences, and dietary restrictions"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Meal Timing",
      description: "Optimize your meal timing for better metabolism and energy levels"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Progress Tracking",
      description: "Track your nutrition intake and see how it impacts your fitness journey"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Guidance",
      description: "Access to certified nutritionists and personalized recommendations"
    }
  ];

  const recipes = [
    {
      name: "Protein Power Bowl",
      time: "15 min",
      calories: 450,
      protein: "35g",
      category: "Post-Workout"
    },
    {
      name: "Green Detox Smoothie",
      time: "5 min",
      calories: 220,
      protein: "15g",
      category: "Breakfast"
    },
    {
      name: "Lean Turkey Wrap",
      time: "10 min",
      calories: 380,
      protein: "28g",
      category: "Lunch"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
    {/* Header 
      <nav className="flex justify-between items-center px-12 py-6">
        <div className="text-2xl font-bold text-white">myFitClock</div>
        <div className="flex space-x-8 text-slate-300">
          <a href="#" className="hover:text-blue-400 transition-colors">Home</a>
          <a href="#" className="hover:text-blue-400 transition-colors">About Us</a>
          <a href="#" className="text-blue-400">Nutrition</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Workouts</a>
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
              <Apple className="w-4 h-4 text-blue-400 mr-2" />
              <span className="text-blue-300 text-sm">Smart Nutrition Planning</span>
            </div>
            <h1 className="text-6xl font-bold text-white mb-6 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Fuel Your
              <span className="block text-blue-400">Transformation</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-10">
              Discover personalized nutrition plans that align with your fitness goals. 
              From weight loss to muscle building, we've got the perfect meal strategy for you.
            </p>
            <div className="flex justify-center space-x-4">
              <button className="bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-4 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                Start Your Plan
              </button>
              <button className="border border-slate-600 px-8 py-4 rounded-full text-white font-semibold hover:bg-slate-800 transition-all flex items-center">
                <Play className="w-4 h-4 mr-2" />
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center space-x-8 mb-16">
            {['plans', 'features', 'recipes'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full font-semibold transition-all capitalize ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Based on Active Tab */}
      {activeTab === 'plans' && (
        <section className="px-12 pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {nutritionPlans.map((plan) => (
                <div key={plan.id} className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all group">
                  <div className="text-4xl mb-4">{plan.image}</div>
                  <h3 className="text-2xl font-bold text-white mb-3">{plan.title}</h3>
                  <p className="text-slate-300 mb-6">{plan.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Daily Calories</span>
                      <span className="text-white font-semibold">{plan.calories}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Duration</span>
                      <span className="text-white font-semibold">{plan.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Meals/Day</span>
                      <span className="text-white font-semibold">{plan.meals}</span>
                    </div>
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 py-3 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all group-hover:scale-105">
                    Choose Plan
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'features' && (
        <section className="px-12 pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="bg-blue-500/20 p-4 rounded-lg text-blue-400 group-hover:bg-blue-500/30 transition-all">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-slate-300">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'recipes' && (
        <section className="px-12 pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              {recipes.map((recipe, index) => (
                <div key={index} className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/50 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">{recipe.name}</h3>
                      <span className="text-sm text-blue-400">{recipe.category}</span>
                    </div>
                    <Utensils className="w-5 h-5 text-slate-400" />
                  </div>
                  
                  <div className="flex justify-between text-sm text-slate-300 mb-4">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {recipe.time}
                    </span>
                    <span>{recipe.calories} cal</span>
                    <span>{recipe.protein} protein</span>
                  </div>
                  
                  <button className="w-full bg-slate-700 hover:bg-slate-600 py-2 rounded-lg text-white font-semibold transition-all flex items-center justify-center">
                    View Recipe
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="px-12 py-20 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Nutrition?
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Join thousands who've already started their journey to better health with personalized nutrition plans.
          </p>
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 px-10 py-4 rounded-full text-white font-bold text-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all">
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
};

export default Nutrition;