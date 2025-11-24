const FeaturesSection = () => {
  const features = [
    {
      title: "Smart Class Booking",
      description:
        "Reserve classes instantly with real-time slot availability.",
    },
    {
      title: "Progress Tracking",
      description:
        "Track lifts, body measurements, and calories burned over time.",
    },
    {
      title: "Personalized Programs",
      description: "Get workout plans tailored to your goals and level.",
    },
    {
      title: "Nutrition Guidance",
      description:
        "Access meal suggestions and macro guidance from certified experts.",
    },
    {
      title: "Community & Leaderboards",
      description: "Stay motivated with challenges and team-based goals.",
    },
    {
      title: "Mobile App Access",
      description: "Train anywhere with on-the-go workout access.",
    },
  ];

  return (
    <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gray-900'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-white mb-6'>
            Power Your Fitness Journey with Fitness Studio
          </h2>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Discover how our features turn training into a sustainable
            lifestyle.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12'>
          {features.map((feature, index) => (
            <div
              key={index}
              className='bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-green-500 transition-all duration-300 group relative overflow-hidden'>
              <div className='absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-70'></div>
              <img
                src={
                  index === 0
                    ? "https://images.unsplash.com/photo-1654796997166-44fabb280a06?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzB8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D"
                    : index === 1
                    ? "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D"
                    : index === 2
                    ? "https://images.unsplash.com/photo-1683509602596-f04aca698097?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D"
                    : index === 3
                    ? "https://images.unsplash.com/photo-1704223523493-84c92ac51ad7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTY4fHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D"
                    : index === 4
                    ? "https://images.unsplash.com/photo-1704223523508-b0d42b9b7722?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTgzfHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D"
                    : "https://images.unsplash.com/photo-1647098698065-27dfcc3a492a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjA0fHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D"
                }
                alt={feature.title}
                className='absolute inset-0 w-full h-full object-cover mix-blend-overlay'
              />
              <div className='relative z-10'>
                <h3 className='text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors'>
                  {feature.title}
                </h3>
                <p className='text-gray-400'>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className='text-center'>
          <button className='px-8 py-4 bg-transparent border-2 border-gray-700 hover:border-green-500 text-white font-bold rounded-full transition-all duration-300'>
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
