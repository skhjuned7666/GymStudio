"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CoachesPage = () => {
  const [activeCoach, setActiveCoach] = useState(0);

  // Coach data
  const coaches = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Strength & Conditioning Coach",
      description:
        "Specializes in building functional strength and explosive power for athletes and fitness enthusiasts.",
      specialties: ["Strength", "Athlete Training", "Powerlifting"],
      experience: "8+ years",
      transformations: "400+",
      certifications: "CSCS, USAW",
      image:
        "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Fat Loss & Nutrition Specialist",
      description:
        "Helps clients achieve sustainable weight loss through personalized nutrition plans and metabolic training.",
      specialties: ["Fat Loss", "Nutrition", "Metabolic Conditioning"],
      experience: "10+ years",
      transformations: "600+",
      certifications: "ISSA, CNC",
      image:
        "https://images.unsplash.com/photo-1683509602596-f04aca698097?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Yoga & Mobility Expert",
      description:
        "Focuses on flexibility, injury prevention, and holistic wellness through yoga and mobility training.",
      specialties: ["Mobility", "Yoga", "Recovery"],
      experience: "7+ years",
      transformations: "350+",
      certifications: "RYT 500, NASM-CES",
      image:
        "https://images.unsplash.com/photo-1704223523508-b0d42b9b7722?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTgzfHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 4,
      name: "David Wilson",
      role: "Bodybuilding Coach",
      description:
        "Specializes in hypertrophy training and contest preparation for bodybuilders and physique athletes.",
      specialties: ["Bodybuilding", "Hypertrophy", "Contest Prep"],
      experience: "12+ years",
      transformations: "500+",
      certifications: "NPC, ACSM",
      image:
        "https://images.unsplash.com/photo-1647098698065-27dfcc3a492a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjA0fHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 5,
      name: "Priya Sharma",
      role: "Functional Fitness Trainer",
      description:
        "Creates functional movement patterns for everyday activities and sports performance enhancement.",
      specialties: [
        "Functional Fitness",
        "Sports Performance",
        "Injury Prevention",
      ],
      experience: "6+ years",
      transformations: "300+",
      certifications: "NASM, FMS",
      image:
        "https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTR8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 6,
      name: "James Miller",
      role: "Senior Fitness Advisor",
      description:
        "Specializes in training clients over 50 with joint-friendly exercises and bone density improvement.",
      specialties: ["Senior Fitness", "Bone Health", "Low Impact"],
      experience: "15+ years",
      transformations: "700+",
      certifications: "ACSM, AFAA",
      image:
        "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjEyfHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    },
  ];

  // Steps data
  const steps = [
    {
      id: 1,
      title: "Tell us your goals",
      description:
        "Share your fitness objectives and preferences in a quick consultation.",
      icon: "🎯",
    },
    {
      id: 2,
      title: "Get matched with a coach",
      description:
        "We'll pair you with the perfect coach based on your goals and personality.",
      icon: "🤝",
    },
    {
      id: 3,
      title: "Follow your custom plan",
      description:
        "Receive a personalized training and nutrition program designed just for you.",
      icon: "📋",
    },
    {
      id: 4,
      title: "Track progress & adjust",
      description:
        "Monitor your results and make adjustments as you progress toward your goals.",
      icon: "📈",
    },
  ];

  return (
    <div className='min-h-screen bg-black text-white'>
      <Navbar />

      {/* Hero Section */}
      <section className='pt-20 py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black relative overflow-hidden'>
        <div className='absolute inset-0 bg-gradient-to-r from-gray-900/90 to-black/90 z-0'></div>
        <div className='max-w-7xl mx-auto relative z-10 text-center'>
          <span className='inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-800 text-green-400 mb-6'>
            👟 Fitness Studio Coaches
          </span>
          <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-6'>
            Meet Our{" "}
            <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
              Coaches
            </span>
          </h1>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Certified experts dedicated to transforming your fitness journey
            with personalized guidance and support.
          </p>
        </div>
      </section>

      {/* Coaches Grid Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {coaches.map((coach) => (
              <div
                key={coach.id}
                className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300 group'>
                <div className='flex flex-col h-full'>
                  {/* Coach Image Placeholder */}
                  <div className='bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-xl h-48 mb-6 flex items-center justify-center overflow-hidden'>
                    <img
                      src={coach.image}
                      alt={coach.name}
                      className='w-full h-full object-cover rounded-xl'
                    />
                  </div>

                  <div className='flex-grow'>
                    <h3 className='text-xl font-bold mb-1'>{coach.name}</h3>
                    <p className='text-green-400 mb-3'>{coach.role}</p>
                    <p className='text-gray-400 mb-4 text-sm'>
                      {coach.description}
                    </p>

                    <div className='flex flex-wrap gap-2 mb-6'>
                      {coach.specialties.map((specialty, index) => (
                        <span
                          key={index}
                          className='px-3 py-1 bg-gray-800 text-gray-300 text-xs rounded-full'>
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    className='w-full py-3 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-[1.02]'
                    onClick={() => setActiveCoach(coach.id - 1)}>
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Coach Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black'>
        <div className='max-w-7xl mx-auto'>
          <div className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 md:p-12'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
              <div>
                <span className='text-green-400 font-bold uppercase tracking-wider text-sm mb-4 block'>
                  Featured Coach
                </span>
                <h2 className='text-3xl md:text-4xl font-bold mb-4'>
                  {coaches[activeCoach].name}
                </h2>
                <p className='text-green-400 text-xl mb-6'>
                  {coaches[activeCoach].role}
                </p>
                <p className='text-gray-300 mb-8'>
                  {coaches[activeCoach].description} With over{" "}
                  {coaches[activeCoach].experience} of experience and{" "}
                  {coaches[activeCoach].transformations}+ client
                  transformations, {coaches[activeCoach].name} brings expertise
                  and dedication to every client relationship.
                </p>

                <div className='grid grid-cols-3 gap-4 mb-8'>
                  <div className='bg-gray-800/50 p-4 rounded-lg text-center'>
                    <p className='text-2xl font-bold text-green-400'>
                      {coaches[activeCoach].experience}
                    </p>
                    <p className='text-gray-400 text-sm'>Experience</p>
                  </div>
                  <div className='bg-gray-800/50 p-4 rounded-lg text-center'>
                    <p className='text-2xl font-bold text-green-400'>
                      {coaches[activeCoach].transformations}+
                    </p>
                    <p className='text-gray-400 text-sm'>Transformations</p>
                  </div>
                  <div className='bg-gray-800/50 p-4 rounded-lg text-center'>
                    <p className='text-2xl font-bold text-green-400'>
                      {coaches[activeCoach].certifications.split(",").length}+
                    </p>
                    <p className='text-gray-400 text-sm'>Certifications</p>
                  </div>
                </div>

                <button className='px-6 py-3 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-[1.02]'>
                  Book a Session with {coaches[activeCoach].name}
                </button>
              </div>

              <div className='flex justify-center'>
                <div className='bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-xl w-full h-96 flex items-center justify-center overflow-hidden'>
                  <img
                    src={coaches[activeCoach].image}
                    alt={coaches[activeCoach].name}
                    className='w-full h-full object-cover rounded-xl'
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Coaching Works Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold mb-4'>
              How Coaching Works at{" "}
              <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                Fitness Studio
              </span>
            </h2>
            <p className='text-gray-400 max-w-2xl mx-auto'>
              Our proven process ensures you get the right guidance, every step
              of the way
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            {steps.map((step) => (
              <div
                key={step.id}
                className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300 group text-center'>
                <div className='text-4xl mb-4'>{step.icon}</div>
                <h3 className='text-xl font-bold mb-2'>{step.title}</h3>
                <p className='text-gray-400'>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black'>
        <div className='max-w-4xl mx-auto text-center bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-800 rounded-2xl p-12'>
          <h2 className='text-3xl md:text-4xl font-bold mb-6'>
            Ready to train with our{" "}
            <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
              coaches
            </span>
            ?
          </h2>
          <p className='text-xl text-gray-300 mb-8 max-w-2xl mx-auto'>
            Fill out a quick form and we'll match you with the best coach for
            your goals.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
            <button className='px-8 py-4 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/30'>
              Get Matched with a Coach
            </button>
            <div className='text-gray-400'>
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

export default CoachesPage;
