"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AboutPage = () => {
  // Stats data
  const stats = [
    { value: "7+", label: "Years of Coaching Experience" },
    { value: "1,500+", label: "Members Trained" },
    { value: "300+", label: "Transformations" },
    { value: "4.9/5", label: "Member Rating" },
  ];

  // Mission, Vision, Values data
  const mvv = [
    {
      title: "Mission",
      description:
        "To simplify fitness with structured, personalized training that fits real life.",
      icon: "🎯",
    },
    {
      title: "Vision",
      description:
        "To become the most trusted performance training hub for everyday people and athletes.",
      icon: "👁️",
    },
    {
      title: "Values",
      description: "",
      icon: "💎",
      values: [
        "Honesty & transparency",
        "Science over trends",
        "Consistency over shortcuts",
        "Community & support",
      ],
    },
  ];

  // Why Choose Us data
  const features = [
    {
      title: "Certified Coaches",
      description:
        "Expert guidance from certified professionals with real-world experience.",
      icon: "👨‍🏫",
    },
    {
      title: "Personalized Plans",
      description:
        "Customized training programs designed around your goals and lifestyle.",
      icon: "📋",
    },
    {
      title: "Progress Tracking",
      description:
        "Real-time monitoring of your workouts, metrics, and improvements.",
      icon: "📊",
    },
    {
      title: "Flexible Schedule",
      description:
        "Programs that adapt to your busy life, not the other way around.",
      icon: "🗓️",
    },
    {
      title: "Form & Safety Focus",
      description:
        "Emphasis on proper technique to prevent injury and maximize results.",
      icon: "🛡️",
    },
    {
      title: "Community Vibe",
      description:
        "Supportive environment where everyone celebrates each other's wins.",
      icon: "🤝",
    },
  ];

  // Team preview data
  const team = [
    {
      name: "Sarah Johnson",
      role: "Head Coach",
      image:
        "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      name: "Michael Chen",
      role: "Strength Coach",
      image:
        "https://images.unsplash.com/photo-1683509602596-f04aca698097?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      name: "Emma Rodriguez",
      role: "Wellness Director",
      image:
        "https://images.unsplash.com/photo-1704223523508-b0d42b9b7722?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTgzfHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    },
  ];

  // Facility images
  const facilityImages = [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww",
  ];

  return (
    <div className='min-h-screen bg-black text-white'>
      <Navbar />

      {/* Hero Section */}
      <section className='pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden'>
        <div className='absolute inset-0'>
          <img
            src='https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww'
            alt='Fitness Studio'
            className='w-full h-full object-cover opacity-20'
          />
        </div>
        <div className='absolute inset-0 bg-gradient-to-r from-gray-900/90 to-black/90'></div>
        <div className='max-w-7xl mx-auto relative z-10'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
            <div>
              <span className='inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-800 text-green-400 mb-6'>
                Since 2017 • Built by Coaches
              </span>
              <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-6'>
                About{" "}
                <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                  Fitness Studio
                </span>
              </h1>
              <p className='text-xl text-gray-300 max-w-2xl'>
                We're not just a gym — we're a performance-focused training hub
                helping people transform their bodies, mindset, and lifestyle.
              </p>
            </div>
            <div className='flex justify-center'>
              <div className='relative'>
                <div className='absolute inset-0 bg-gradient-to-r from-green-500 to-cyan-500 rounded-2xl transform rotate-6'></div>
                <div className='relative bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden w-full h-96 md:h-[500px]'>
                  <img
                    src='https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Z3ltJTIwZXF1aXBtZW50fGVufDB8fDB8fHww'
                    alt='Fitness Studio Team'
                    className='w-full h-full object-cover'
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-black'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
            <div>
              <h2 className='text-3xl md:text-4xl font-bold mb-8'>
                <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                  Our Story
                </span>
              </h2>
              <div className='space-y-6'>
                <p className='text-gray-300 text-lg'>
                  Fitness Studio was born from a simple idea: fitness should be
                  accessible, personalized, and effective for everyone. Our
                  founders, all experienced coaches, were frustrated with the
                  one-size-fits-all approach of traditional gyms.
                </p>
                <p className='text-gray-300 text-lg'>
                  We believe in science-backed training, personalized attention,
                  and building a supportive community. Our approach focuses on
                  consistency over perfection, helping busy professionals and
                  dedicated athletes alike achieve their goals.
                </p>
                <p className='text-gray-300 text-lg'>
                  From busy professionals to athletes, we've trained 1,500+
                  members with one simple rule — consistency over perfection.
                </p>
              </div>
            </div>
            <div className='grid grid-cols-2 gap-6'>
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 text-center hover:border-green-500/50 transition-all duration-300'>
                  <p className='text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent mb-2'>
                    {stat.value}
                  </p>
                  <p className='text-gray-400'>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold mb-4'>
              Our{" "}
              <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                Mission, Vision & Values
              </span>
            </h2>
            <p className='text-gray-400 max-w-2xl mx-auto'>
              The principles that guide everything we do at Fitness Studio
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {mvv.map((item, index) => (
              <div
                key={index}
                className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-300'>
                <div className='text-4xl mb-6'>{item.icon}</div>
                <h3 className='text-2xl font-bold mb-4'>{item.title}</h3>
                {item.values ? (
                  <ul className='space-y-3'>
                    {item.values.map((value, valueIndex) => (
                      <li key={valueIndex} className='flex items-start'>
                        <span className='text-green-500 mr-2'>✓</span>
                        <span className='text-gray-300'>{value}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className='text-gray-300'>{item.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-black'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold mb-4'>
              Why Choose{" "}
              <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                Fitness Studio
              </span>
            </h2>
            <p className='text-gray-400 max-w-2xl mx-auto'>
              What sets us apart from traditional gyms and other fitness
              programs
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {features.map((feature, index) => (
              <div
                key={index}
                className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-300 group'>
                <div className='text-4xl mb-6 group-hover:scale-110 transition-transform duration-300'>
                  {feature.icon}
                </div>
                <h3 className='text-xl font-bold mb-3'>{feature.title}</h3>
                <p className='text-gray-400'>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold mb-4'>
              Train in a Space{" "}
              <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                Built for Progress
              </span>
            </h2>
            <p className='text-gray-400 max-w-2xl mx-auto'>
              Our facility is designed to support your fitness journey with
              top-quality equipment and a motivating atmosphere
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {facilityImages.map((image, index) => (
              <div
                key={index}
                className='relative rounded-2xl overflow-hidden h-80 border border-gray-800 group'>
                <img
                  src={image}
                  alt={`Fitness Studio Facility ${index + 1}`}
                  className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/80 to-transparent'></div>
              </div>
            ))}
          </div>

          <div className='mt-12 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
              <div>
                <h3 className='text-xl font-bold mb-4 text-green-400'>
                  Quality Equipment
                </h3>
                <p className='text-gray-400'>
                  State-of-the-art machines and free weights from top
                  manufacturers, regularly maintained for safety and
                  performance.
                </p>
              </div>
              <div>
                <h3 className='text-xl font-bold mb-4 text-green-400'>
                  Clean & Safe
                </h3>
                <p className='text-gray-400'>
                  Rigorous cleaning protocols and safety measures to ensure a
                  hygienic environment for all members.
                </p>
              </div>
              <div>
                <h3 className='text-xl font-bold mb-4 text-green-400'>
                  Supportive Atmosphere
                </h3>
                <p className='text-gray-400'>
                  A welcoming community where beginners and experienced athletes
                  alike feel comfortable pushing their limits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Preview Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-black'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center mb-16'>
            <h2 className='text-3xl md:text-4xl font-bold mb-4'>
              Meet the{" "}
              <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                Team
              </span>
            </h2>
            <p className='text-gray-400 max-w-2xl mx-auto'>
              The passionate professionals behind your Fitness Studio experience
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-12'>
            {team.map((member, index) => (
              <div
                key={index}
                className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 text-center hover:border-green-500/50 transition-all duration-300'>
                <div className='bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-full w-32 h-32 mx-auto mb-6 flex items-center justify-center overflow-hidden'>
                  <img
                    src={member.image}
                    alt={member.name}
                    className='w-full h-full object-cover rounded-full'
                  />
                </div>
                <h3 className='text-xl font-bold mb-2'>{member.name}</h3>
                <p className='text-green-400 mb-4'>{member.role}</p>
              </div>
            ))}
          </div>

          <div className='text-center'>
            <a
              href='/coaches'
              className='inline-block px-8 py-4 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/30'>
              View All Coaches
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black'>
        <div className='max-w-4xl mx-auto text-center bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-800 rounded-2xl p-12'>
          <h2 className='text-3xl md:text-4xl font-bold mb-6'>
            Ready to start your journey with{" "}
            <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
              us?
            </span>
          </h2>
          <p className='text-xl text-gray-300 mb-8'>
            Join Fitness Studio today and take the first step towards a
            stronger, healthier you.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <button className='px-8 py-4 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/30'>
              Start Your 7-Day Free Trial
            </button>
            <button className='px-8 py-4 border border-green-500 text-green-500 hover:bg-green-500/10 font-bold rounded-full transition-all duration-300'>
              Book Free Session
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
