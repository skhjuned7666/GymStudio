const ResourcesSection = () => {
  const resources = [
    {
      badge: "Guide",
      title: "Beginner's Guide to Strength Training",
      description:
        "Learn how to start lifting safely, build muscle, and avoid common mistakes.",
      image:
        "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      badge: "Webinar",
      title: "Fat Loss Fundamentals: Train, Eat, Recover",
      description:
        "Discover how to combine workouts and nutrition for sustainable fat loss.",
      image:
        "https://images.unsplash.com/photo-1683509602596-f04aca698097?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      badge: "Transformation Story",
      title: "How 300+ Members Transformed with Fitness Studio",
      description:
        "Real-life stories of members who transformed their bodies and lifestyles.",
      image:
        "https://images.unsplash.com/photo-1704223523508-b0d42b9b7722?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTgzfHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    },
  ];

  return (
    <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gray-900'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-white mb-6'>
            Resources to help you train smarter
          </h2>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Explore guides, tips, and success stories from Fitness Studio
            coaches and members.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-12'>
          {resources.map((resource, index) => (
            <div
              key={index}
              className='bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden hover:border-green-500 transition-all duration-300 transform transition-transform duration-300 hover:-translate-y-2'>
              <div className='h-48 relative overflow-hidden'>
                <img
                  src={resource.image}
                  alt={resource.title}
                  className='w-full h-full object-cover'
                />
                <div className='absolute inset-0 bg-gradient-to-r from-green-500/70 to-cyan-500/70'></div>
              </div>
              <div className='p-6'>
                <span className='inline-block px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium mb-4'>
                  {resource.badge}
                </span>
                <h3 className='text-xl font-bold text-white mb-3'>
                  {resource.title}
                </h3>
                <p className='text-gray-400 mb-4'>{resource.description}</p>
                <button className='text-green-400 font-medium hover:text-green-300 transition-colors'>
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className='text-center bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-green-500 transition-all duration-300'>
          <h3 className='text-2xl font-bold text-white mb-4'>
            Want to explore more training resources?
          </h3>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <button className='px-6 py-3 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-full transition-all duration-300 hover:scale-105'>
              Get Started
            </button>
            <button className='px-6 py-3 bg-transparent border-2 border-gray-700 hover:border-green-500 text-white font-bold rounded-full transition-all duration-300 hover:bg-green-500/10'>
              Knowledge Hub
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;
