"use client";

import { useState } from "react";
import FuzzyText from "../FuzzyText";

const HeroSection = () => {
  return (
    <section className='pt-52 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden'>
      <img
        src='/heroImg1.png'
        alt='Fitness Studio Hero'
        className='absolute inset-0 w-full h-full object-cover'
      />
      <div className='absolute inset-0 bg-gradient-to-r from-green-900/70 via-black/20 to-green-800/40'></div>
      <div className='absolute inset-0 bg-black/60'></div>
      <div className='max-w-7xl mx-auto relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
          {/* Left Content */}
          <div className='order-2 lg:order-1'>
            <div className='mb-6'>
              <div className='inline-flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-700'>
                <span className='text-red-500'>🔥</span>
                <span className='text-gray-300'>
                  Premium Training • Personalized Plans • Real-Time Progress
                </span>
              </div>
            </div>

            <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6  leading-tight'>
              <FuzzyText
                baseIntensity={0.2}
                hoverIntensity={0.5}
                enableHover={true}
                fontSize='clamp(2.5rem, 5vw, 3.75rem)'
                fontWeight={600}>
                Fitness Studio..
              </FuzzyText>{" "}
              <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text md:pl-22 text-transparent'>
                Simplified
              </span>
            </h1>

            <p className='text-xl text-gray-300 mb-10 max-w-2xl'>
              “Fitness Studio is your all-in-one training hub — personalized
              workouts, live classes, expert coaches, and real-time progress
              tracking in one place.”
            </p>

            <div className='flex flex-col sm:flex-row gap-4 mb-12'>
              <button className='px-8 py-4 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/30'>
                Start Your 7-Day Free Trial
              </button>
              <button className='px-8 py-4 bg-transparent border-2 border-gray-700 hover:border-green-500 text-white font-bold rounded-full transition-all duration-300 hover:bg-green-500/10'>
                View Membership Plans
              </button>
            </div>

            <p className='text-gray-400 text-sm'>
              Trusted by 1,500+ members • 98% see results in 12 weeks
            </p>
          </div>

          {/* Right Visual Dashboard */}
          <div className='order-1 lg:order-2'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              {/* Today's Workout Card */}
              <div className='bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-green-500 transition-all duration-300 relative overflow-hidden group hover:shadow-[0_0_15px_rgba(72,187,120,0.5)]'>
                <div className='absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-90'></div>
                <div className='relative z-10'>
                  <h3 className='text-lg font-bold text-white mb-4'>
                    Today's Workout
                  </h3>
                  <div className='space-y-4'>
                    <div className='flex items-center justify-between'>
                      <div>
                        <p className='font-medium text-white'>
                          Upper Body Strength
                        </p>
                        <p className='text-gray-400 text-sm'>45 min</p>
                      </div>
                      <span className='px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-xs font-medium'>
                        LIVE
                      </span>
                    </div>
                    <div className='flex items-center justify-between'>
                      <div>
                        <p className='font-medium text-white'>HIIT Finisher</p>
                        <p className='text-gray-400 text-sm'>20 min</p>
                      </div>
                      <span className='px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-xs font-medium'>
                        UPCOMING
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Members Card */}
              <div className='bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-green-500 transition-all duration-300 relative overflow-hidden group hover:shadow-[0_0_15px_rgba(72,187,120,0.5)]'>
                <div className='absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-90'></div>
                <div className='relative z-10'>
                  <div className='text-3xl font-bold bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent mb-2'>
                    1,532
                  </div>
                  <p className='text-gray-300'>Active Members</p>
                  <p className='text-gray-400 text-sm mt-2'>
                    Training this month
                  </p>
                </div>
              </div>

              {/* Calories Burned Card */}
              <div className='bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-green-500 transition-all duration-300 relative overflow-hidden group hover:shadow-[0_0_15px_rgba(72,187,120,0.5)]'>
                <div className='absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-90'></div>
                <div className='relative z-10'>
                  <div className='text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2'>
                    82,450
                  </div>
                  <p className='text-gray-300'>kcal burned</p>
                  <p className='text-gray-400 text-sm mt-2'>This week</p>
                </div>
              </div>

              {/* Coach Spotlight Card */}
              <div className='bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-green-500 transition-all duration-300 relative overflow-hidden group hover:shadow-[0_0_15px_rgba(72,187,120,0.5)]'>
                <div className='absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-90'></div>
                <div className='relative z-10'>
                  <div className='flex items-center space-x-3'>
                    <div className='w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-cyan-500 flex items-center justify-center text-black font-bold'>
                      SJ
                    </div>
                    <div>
                      <p className='font-medium text-white'>Priya S.</p>
                      <p className='text-gray-400 text-sm'>Strength Coach</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
