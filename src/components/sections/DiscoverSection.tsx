const DiscoverSection = () => {
  const features = [
    {
      title: "Easy Setup",
      description: "Get started in minutes with our intuitive platform",
    },
    {
      title: "Progress Analytics",
      description: "Track your improvements with detailed analytics",
    },
    {
      title: "Certified Coaches",
      description: "Work with experts who care about your success",
    },
    {
      title: "Flexible Memberships",
      description: "Choose plans that fit your lifestyle and budget",
    },
  ];

  return (
    <section id='about' className='py-20 px-4 sm:px-6 lg:px-8 bg-gray-900'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-white mb-6'>
            Simplify your fitness journey — from first session to transformation
          </h2>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            “Fitness Studio gives you structured workouts, real-time progress
            tracking, coach support, and flexible classes designed for busy
            schedules.”
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12'>
          {features.map((feature, index) => (
            <div
              key={index}
              className='bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-green-500 transition-all duration-300 relative overflow-hidden group'>
              <div className='absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-70'></div>
              <img
                src={
                  index === 0
                    ? "https://images.unsplash.com/photo-1669322779651-5ca89652492e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjZ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D"
                    : index === 1
                    ? "https://images.unsplash.com/photo-1654796997166-44fabb280a06?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzB8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D"
                    : index === 2
                    ? "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D"
                    : "https://images.unsplash.com/photo-1683509602596-f04aca698097?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D"
                }
                alt={feature.title}
                className='absolute inset-0 w-full h-full object-cover mix-blend-overlay'
              />
              <div className='relative z-10'>
                <div className='w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-cyan-500 flex items-center justify-center mb-4'>
                  <div className='w-6 h-6 bg-black rounded-full'></div>
                </div>
                <h3 className='text-xl font-bold text-white mb-2'>
                  {feature.title}
                </h3>
                <p className='text-gray-400'>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className='text-center'>
          <a
            href='/about'
            className='px-8 py-4 bg-transparent border-2 border-gray-700 hover:border-green-500 text-white font-bold rounded-full transition-all duration-300 mb-6 hover:bg-green-500/10 inline-block'>
            Learn More About Fitness Studio
          </a>
          <p className='text-gray-400'>
            Personalized for every fitness level — beginner to pro athletes.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DiscoverSection;
