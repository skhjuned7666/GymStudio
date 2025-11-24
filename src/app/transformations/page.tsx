"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TransformationsPage = () => {
  const [selectedGoal, setSelectedGoal] = useState("All");

  // Transformation data
  const transformations = [
    {
      id: 1,
      name: "Aman S.",
      goal: "Fat Loss",
      story:
        "Struggled with weight gain after college and tried multiple diets without success. Lost 12 kg in 16 weeks with Fitness Studio's personalized nutrition plan.",
      result: "Lost 12 kg in 16 weeks",
      beforeImage:
        "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
      afterImage:
        "https://images.unsplash.com/photo-1683509602596-f04aca698097?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 2,
      name: "Priya K.",
      goal: "Muscle Gain",
      story:
        "Wanted to build lean muscle but didn't know where to start. Gained 5 kg of lean muscle in 14 weeks with structured training.",
      result: "Gained 5 kg lean muscle",
      beforeImage:
        "https://images.unsplash.com/photo-1704223523508-b0d42b9b7722?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTgzfHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
      afterImage:
        "https://images.unsplash.com/photo-1647098698065-27dfcc3a492a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjA0fHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 3,
      name: "Rohan M.",
      goal: "Strength",
      story:
        "Plateaued in his powerlifting journey. Increased his deadlift by 40kg in 12 weeks with specialized coaching.",
      result: "Increased deadlift by 40kg",
      beforeImage:
        "https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTR8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
      afterImage:
        "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjEyfHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 4,
      name: "Neha R.",
      goal: "Lifestyle",
      story:
        "Struggled with work-life balance and energy levels. Transformed her lifestyle with consistent workouts and better nutrition habits.",
      result: "Improved energy levels and sleep quality",
      beforeImage:
        "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
      afterImage:
        "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 5,
      name: "Vikram J.",
      goal: "Fat Loss",
      story:
        "Wanted to get in shape for his wedding. Lost 9 kg in 10 weeks with customized training and nutrition guidance.",
      result: "Lost 9 kg in 10 weeks",
      beforeImage:
        "https://images.unsplash.com/photo-1683509602596-f04aca698097?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
      afterImage:
        "https://images.unsplash.com/photo-1704223523508-b0d42b9b7722?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTgzfHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 6,
      name: "Ananya T.",
      goal: "Muscle Gain",
      story:
        "Started her fitness journey post-pregnancy. Built lean muscle and regained confidence in 16 weeks.",
      result: "Built lean muscle and improved posture",
      beforeImage:
        "https://images.unsplash.com/photo-1647098698065-27dfcc3a492a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjA0fHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
      afterImage:
        "https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTR8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
  ];

  // Testimonial data
  const testimonials = [
    {
      id: 1,
      name: "Sarah K.",
      quote:
        "Fitness Studio completely changed my approach to fitness. The coaches are knowledgeable and genuinely care about your progress.",
      goal: "General Fitness",
    },
    {
      id: 2,
      name: "Raj P.",
      quote:
        "I've tried many gyms, but none provided the personalized attention I got here. My strength has doubled in just 3 months.",
      goal: "Strength",
    },
    {
      id: 3,
      name: "Meera S.",
      quote:
        "The nutrition guidance was a game-changer for me. I finally understand what my body needs to thrive.",
      goal: "Fat Loss",
    },
    {
      id: 4,
      name: "Karan D.",
      quote:
        "The community here is incredibly supportive. Everyone celebrates each other's wins, big or small.",
      goal: "Lifestyle",
    },
  ];

  // Filter transformations based on selected goal
  const filteredTransformations =
    selectedGoal === "All"
      ? transformations
      : transformations.filter(
          (transformation) => transformation.goal === selectedGoal
        );

  // Goal filter options
  const goalOptions = [
    "All",
    "Fat Loss",
    "Muscle Gain",
    "Strength",
    "Lifestyle",
  ];

  return (
    <div className='min-h-screen bg-black text-white'>
      <Navbar />

      {/* Hero Section */}
      <section className='pt-20 py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black relative overflow-hidden'>
        <div className='absolute inset-0 bg-gradient-to-r from-gray-900/90 to-black/90 z-0'></div>
        <div className='max-w-7xl mx-auto relative z-10 text-center'>
          <span className='inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-800 text-green-400 mb-6'>
            ✨ 300+ Successful Transformations
          </span>
          <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-6'>
            Member{" "}
            <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
              Transformations
            </span>
          </h1>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Real people. Real results. See how Fitness Studio has helped members
            transform their bodies and lifestyles.
          </p>
        </div>
      </section>

      {/* Stats Strip Section */}
      <section className='py-10 px-4 sm:px-6 lg:px-8 bg-black border-y border-gray-800'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-8 text-center'>
            <div>
              <p className='text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                300+
              </p>
              <p className='text-gray-400 mt-2'>Total Transformations</p>
            </div>
            <div>
              <p className='text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                12 Weeks
              </p>
              <p className='text-gray-400 mt-2'>Average Program Duration</p>
            </div>
            <div>
              <p className='text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                98%
              </p>
              <p className='text-gray-400 mt-2'>Members Feel More Energetic</p>
            </div>
            <div>
              <p className='text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                4.9/5
              </p>
              <p className='text-gray-400 mt-2'>Average Member Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter / Goal Tabs */}
      <section className='py-10 px-4 sm:px-6 lg:px-8 bg-black'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex flex-wrap justify-center gap-3'>
            {goalOptions.map((goal) => (
              <button
                key={goal}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedGoal === goal
                    ? "bg-gradient-to-r from-green-500 to-cyan-500 text-black"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
                onClick={() => setSelectedGoal(goal)}>
                {goal}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Transformations Grid */}
      <section className='py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {filteredTransformations.map((transformation) => (
              <div
                key={transformation.id}
                className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300 group hover:scale-[1.02] hover:shadow-lg hover:shadow-green-500/10'>
                {/* Before/After Images */}
                <div className='grid grid-cols-2 gap-4 mb-6'>
                  <div className='bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-xl h-40 flex items-center justify-center overflow-hidden relative'>
                    <img
                      src={transformation.beforeImage}
                      alt={`${transformation.name} before`}
                      className='w-full h-full object-cover rounded-xl'
                    />
                    <span className='absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded'>
                      Before
                    </span>
                  </div>
                  <div className='bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-xl h-40 flex items-center justify-center overflow-hidden relative'>
                    <img
                      src={transformation.afterImage}
                      alt={`${transformation.name} after`}
                      className='w-full h-full object-cover rounded-xl'
                    />
                    <span className='absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded'>
                      After
                    </span>
                  </div>
                </div>

                <div className='flex justify-between items-start mb-3'>
                  <h3 className='text-xl font-bold'>{transformation.name}</h3>
                  <span className='px-3 py-1 bg-gray-800 text-green-400 text-xs font-medium rounded-full'>
                    {transformation.goal}
                  </span>
                </div>

                <p className='text-gray-400 text-sm mb-4'>
                  {transformation.story}
                </p>

                <div className='flex items-center'>
                  <svg
                    className='w-5 h-5 text-green-500 mr-2'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                    xmlns='http://www.w3.org/2000/svg'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='2'
                      d='M5 13l4 4L19 7'></path>
                  </svg>
                  <p className='text-green-400 font-medium'>
                    {transformation.result}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black'>
        <div className='max-w-6xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold mb-4'>
              What Our{" "}
              <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                Members Say
              </span>
            </h2>
            <p className='text-gray-400 max-w-2xl mx-auto'>
              Hear directly from members who trusted the process.
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6'>
                <div className='flex items-center mb-4'>
                  <div className='w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-cyan-500 flex items-center justify-center text-black font-bold mr-3'>
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className='font-bold'>{testimonial.name}</h4>
                    <p className='text-green-400 text-sm'>{testimonial.goal}</p>
                  </div>
                </div>
                <p className='text-gray-300 text-sm'>"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-black'>
        <div className='max-w-4xl mx-auto text-center bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-800 rounded-2xl p-12'>
          <h2 className='text-3xl md:text-4xl font-bold mb-6'>
            Ready to start your own{" "}
            <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
              transformation
            </span>
            ?
          </h2>
          <p className='text-xl text-gray-300 mb-8'>
            Join Fitness Studio today and get a personalized plan built around
            your goals, lifestyle, and schedule.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
            <button className='px-8 py-4 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-500 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/30'>
              Start Your Transformation
            </button>
            <button className='px-8 py-4 border border-green-500 text-green-500 hover:bg-green-500/10 font-bold rounded-full transition-all duration-300'>
              Book Free Consultation
            </button>
            <div className='text-gray-400 mt-4 sm:mt-0'>
              Or chat with us on WhatsApp:{" "}
              <a
                href='https://wa.me/86600000889'
                className='text-green-400 hover:text-green-300'
                target='_blank'
                rel='noopener noreferrer'>
                8600000889
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TransformationsPage;
