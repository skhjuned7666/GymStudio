"use client";

import { useState } from "react";

interface TrainingCategory {
  id: number;
  name: string;
  description: string;
  goal: string;
  level: string;
  tags: string[];
  image: string;
}

const CategoriesSection = () => {
  const [activeGoal, setActiveGoal] = useState("All");
  const [activeLevel, setActiveLevel] = useState("All");

  const goals = [
    "All",
    "Fat Loss",
    "Muscle Gain",
    "Strength",
    "Endurance",
    "Mobility",
    "Athletic",
  ];
  const levels = ["All", "Beginner", "Intermediate", "Advanced"];

  const categories: TrainingCategory[] = [
    {
      id: 1,
      name: "Strength Training",
      description: "Build raw strength with progressive overload",
      goal: "Strength",
      level: "All",
      tags: ["Beginner Friendly", "Popular", "30-45 min"],
      image:
        "https://images.unsplash.com/photo-1545346315-f4c47e3e1b55?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 2,
      name: "HIIT & Conditioning",
      description: "High intensity sessions to torch calories",
      goal: "Fat Loss",
      level: "Intermediate",
      tags: ["Calorie Burn", "Popular", "20-30 min"],
      image:
        "https://images.unsplash.com/photo-1532384661798-58b53a4fbe37?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 3,
      name: "Yoga & Flexibility",
      description: "Improve mobility and reduce stress",
      goal: "Mobility",
      level: "All",
      tags: ["Beginner Friendly", "Relaxation", "30-60 min"],
      image:
        "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 4,
      name: "CrossFit & Functional",
      description: "Functional movements for athletic performance",
      goal: "Athletic",
      level: "Advanced",
      tags: ["High Intensity", "Equipment", "45-60 min"],
      image:
        "https://images.unsplash.com/photo-1610312856669-2cee66b2949c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Ym9keWJ1aWxkaW5nfGVufDB8fDB8fHww",
    },
    {
      id: 5,
      name: "Personal Training",
      description: "Customized plans with expert guidance",
      goal: "All",
      level: "All",
      tags: ["1-on-1", "Customized", "Flexible"],
      image:
        "https://images.unsplash.com/photo-1532384816664-01b8b7238c8d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 6,
      name: "Cardio & Endurance",
      description: "Boost stamina and cardiovascular health",
      goal: "Endurance",
      level: "Intermediate",
      tags: ["Heart Health", "Low Impact", "30-45 min"],
      image:
        "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 7,
      name: "Mobility & Rehab",
      description: "Recover faster and move better",
      goal: "Mobility",
      level: "Beginner",
      tags: ["Injury Prevention", "Recovery", "15-30 min"],
      image:
        "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 8,
      name: "Online Coaching",
      description: "Expert guidance from anywhere",
      goal: "All",
      level: "All",
      tags: ["Remote", "Flexible", "Monthly Plans"],
      image:
        "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 9,
      name: "Group Classes",
      description: "Community-driven fitness sessions",
      goal: "All",
      level: "Intermediate",
      tags: ["Social", "Motivating", "45-60 min"],
      image:
        "https://images.unsplash.com/photo-1585892478726-d26363dbf9e8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
  ];

  const filteredCategories = categories.filter((category) => {
    const goalMatch = activeGoal === "All" || category.goal === activeGoal;
    const levelMatch = activeLevel === "All" || category.level === activeLevel;
    return goalMatch && levelMatch;
  });

  return (
    <section
      id='programs'
      className='py-20 px-4 sm:px-6 lg:px-8 bg-black relative'>
      {/* Floating Icons */}
      <div className='absolute top-20 left-10 w-8 h-8 rounded-full bg-green-500/20 blur-md animate-pulse'></div>
      <div
        className='absolute top-1/3 right-20 w-6 h-6 rounded-full bg-cyan-500/20 blur-md animate-bounce'
        style={{ animationDuration: "5s" }}></div>
      <div className='absolute bottom-40 left-1/4 w-10 h-10 rounded-full bg-purple-500/20 blur-md animate-pulse'></div>
      <div
        className='absolute bottom-1/4 right-1/3 w-7 h-7 rounded-full bg-yellow-500/20 blur-md animate-bounce'
        style={{ animationDuration: "6s" }}></div>

      <div className='max-w-7xl mx-auto relative z-10'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-white mb-6'>
            Explore Training Categories
          </h2>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Find the perfect program for your goals — fat loss, muscle gain,
            strength, mobility, and more.
          </p>
        </div>

        {/* Filter Bar */}
        <div className='mb-12'>
          {/* Goal Filters */}
          <div className='flex flex-wrap gap-3 mb-6 justify-center overflow-x-auto pb-2 scrollbar-hide'>
            {goals.map((goal) => (
              <button
                key={goal}
                onClick={() => setActiveGoal(goal)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  activeGoal === goal
                    ? "bg-gradient-to-r from-green-500 to-cyan-500 text-black border-0 shadow-lg shadow-green-500/30"
                    : "bg-gray-800 text-gray-300 border border-gray-700 hover:border-green-500"
                }`}>
                {goal}
              </button>
            ))}
          </div>

          {/* Level Filters */}
          <div className='flex flex-wrap gap-3 justify-center overflow-x-auto pb-2 scrollbar-hide'>
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => setActiveLevel(level)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap ${
                  activeLevel === level
                    ? "bg-gradient-to-r from-green-500 to-cyan-500 text-black border-0 shadow-lg shadow-green-500/30"
                    : "bg-gray-800 text-gray-300 border border-gray-700 hover:border-green-500"
                }`}>
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className='group relative overflow-hidden rounded-2xl h-80 cursor-pointer transform transition-all duration-500 hover:scale-105 animate-fadeIn'>
              <div className='absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all duration-300'></div>
              <img
                src={category.image}
                alt={category.name}
                className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
              />
              <div className='absolute inset-0 bg-gradient-to-br from-gray-900/80 to-black/60 group-hover:from-gray-900/60 group-hover:to-black/40 transition-all duration-300'></div>

              <div className='relative h-full flex flex-col justify-end p-6'>
                <div className='mb-3'>
                  {category.tags.map((tag, index) => (
                    <span
                      key={index}
                      className='inline-block bg-gray-800/50 backdrop-blur-sm text-gray-300 text-xs px-2 py-1 rounded mr-2 mb-2 border border-gray-700'>
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className='text-2xl font-bold text-white mb-2 group-hover:scale-105 transition-transform duration-300'>
                  {category.name}
                </h3>
                <p className='text-gray-200 text-sm mb-4'>
                  {category.description}
                </p>

                <div className='opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0'>
                  <button className='px-4 py-2 bg-gradient-to-r from-green-500 to-cyan-500 text-black text-sm font-bold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30'>
                    Explore Workouts
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Extra CTA */}
        <div className='mt-16 text-center'>
          <p className='text-gray-300 mb-6'>
            Not sure which category to choose?
          </p>
          <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
            <button className='px-6 py-3 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/30'>
              Talk to a Coach
            </button>
            <a href='#' className='text-cyan-400 hover:text-cyan-300 underline'>
              View all programs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
