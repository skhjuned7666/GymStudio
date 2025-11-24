const ArticlesSection = () => {
  const articles = [
    {
      category: "Strength",
      readTime: "5 min read",
      date: "Mar 15, 2025",
      title: "The Science Behind Progressive Overload",
      description:
        "Understanding how to systematically increase training demands for continuous muscle growth.",
      image:
        "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      category: "Nutrition",
      readTime: "7 min read",
      date: "Mar 10, 2025",
      title: "Macros vs. Calories: What Really Matters?",
      description:
        "Breaking down the differences between macronutrient tracking and calorie counting for optimal results.",
      image:
        "https://images.unsplash.com/photo-1683509602596-f04aca698097?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      category: "Mindset",
      readTime: "4 min read",
      date: "Mar 5, 2025",
      title: "Building Consistency: Habits That Stick",
      description:
        "Practical strategies to develop lasting fitness habits that become second nature.",
      image:
        "https://images.unsplash.com/photo-1704223523508-b0d42b9b7722?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTgzfHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    },
    {
      category: "Recovery",
      readTime: "6 min read",
      date: "Feb 28, 2025",
      title: "Sleep Optimization for Peak Performance",
      description:
        "How quality sleep impacts recovery, performance, and overall fitness gains.",
      image:
        "https://images.unsplash.com/photo-1647098698065-27dfcc3a492a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjA0fHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    },
    {
      category: "Training",
      readTime: "8 min read",
      date: "Feb 22, 2025",
      title: "Periodization: Planning Your Training Year",
      description:
        "A comprehensive guide to structuring your training for long-term progress and peak performance.",
      image:
        "https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTR8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      category: "Success Story",
      readTime: "5 min read",
      date: "Feb 18, 2025",
      title: "From Desk Job to Marathon Runner",
      description:
        "How Priya transformed her health and completed her first marathon in just 12 months.",
      image:
        "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjEyfHxib2R5YnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    },
  ];

  return (
    <section className='py-20 px-4 sm:px-6 lg:px-8 bg-black'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-white mb-6'>
            Recent Articles & Insights
          </h2>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Stay updated with the latest trends, science-backed advice, and
            inspiration.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {articles.map((article, index) => (
            <div
              key={index}
              className='bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden hover:border-green-500 transition-all duration-300 group relative transform transition-transform duration-300 hover:-translate-y-2'>
              <div className='relative h-48 overflow-hidden'>
                <img
                  src={article.image}
                  alt={article.title}
                  className='w-full h-full object-cover'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent'></div>
              </div>
              <div className='p-6'>
                <div className='flex justify-between items-center mb-4'>
                  <span className='px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium'>
                    {article.category}
                  </span>
                  <span className='text-gray-500 text-sm'>
                    {article.readTime}
                  </span>
                </div>

                <p className='text-gray-500 text-sm mb-3'>{article.date}</p>

                <h3 className='text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors'>
                  {article.title}
                </h3>

                <p className='text-gray-400 mb-4'>{article.description}</p>

                <button className='text-green-400 font-medium hover:text-green-300 transition-colors'>
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;
