"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Blog post data
  const blogPosts = [
    {
      id: 1,
      category: "Strength",
      title: "5 Strength Training Mistakes Beginners Should Avoid",
      description:
        "Common errors that prevent progress and how to correct them for maximum gains.",
      readTime: "5 min read",
      date: "Nov 12, 2025",
      featured: false,
    },
    {
      id: 2,
      category: "Nutrition",
      title: "How to Build Muscle on a Busy Schedule",
      description:
        "Effective nutrition strategies to support muscle growth even with a packed routine.",
      readTime: "7 min read",
      date: "Nov 10, 2025",
      featured: false,
    },
    {
      id: 3,
      category: "Fat Loss",
      title: "The Truth About Fat Loss: Training vs Diet",
      description:
        "Understanding the real impact of exercise and nutrition on fat loss results.",
      readTime: "6 min read",
      date: "Nov 8, 2025",
      featured: true,
    },
    {
      id: 4,
      category: "Recovery",
      title: "Why Recovery Days Are Essential for Progress",
      description:
        "The science behind rest and how to maximize your recovery for better performance.",
      readTime: "4 min read",
      date: "Nov 5, 2025",
      featured: false,
    },
    {
      id: 5,
      category: "Mobility",
      title: "Top Mobility Drills for Desk Workers",
      description:
        "Simple exercises to counteract the effects of prolonged sitting and improve posture.",
      readTime: "5 min read",
      date: "Nov 3, 2025",
      featured: false,
    },
    {
      id: 6,
      category: "Nutrition",
      title: "Beginner's Guide to Tracking Your Calories",
      description:
        "A practical introduction to calorie counting and macronutrient balance.",
      readTime: "8 min read",
      date: "Oct 30, 2025",
      featured: false,
    },
    {
      id: 7,
      category: "Mindset",
      title: "Building Unshakeable Consistency Habits",
      description:
        "Psychological techniques to maintain motivation and stick to your fitness goals.",
      readTime: "6 min read",
      date: "Oct 28, 2025",
      featured: false,
    },
    {
      id: 8,
      category: "Strength",
      title: "Progressive Overload: The Key to Continuous Gains",
      description:
        "How to systematically increase training demands for long-term strength development.",
      readTime: "7 min read",
      date: "Oct 25, 2025",
      featured: false,
    },
    {
      id: 9,
      category: "Cardio",
      title: "HIIT vs Steady State: Which Burns More Fat?",
      description:
        "Comparing different cardio approaches for fat loss and cardiovascular health.",
      readTime: "5 min read",
      date: "Oct 22, 2025",
      featured: false,
    },
  ];

  // Filter posts based on search and category
  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Featured post
  const featuredPost = blogPosts.find((post) => post.featured);

  // Categories for filter
  const categories = [
    "All",
    "Strength",
    "Fat Loss",
    "Nutrition",
    "Mindset",
    "Recovery",
  ];

  // Category highlight chips
  const categoryChips = [
    "Strength",
    "Fat Loss",
    "Nutrition",
    "Cardio",
    "Mobility",
    "Mindset",
  ];

  return (
    <div className='min-h-screen bg-black text-white'>
      <Navbar />

      {/* Hero Section */}
      <section className='pt-20 py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black relative overflow-hidden'>
        <div className='absolute inset-0 bg-gradient-to-r from-gray-900/90 to-black/90 z-0'></div>
        <div className='max-w-7xl mx-auto relative z-10 text-center'>
          <span className='inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-800 text-green-400 mb-6'>
            📚 Learn & Grow
          </span>
          <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-6'>
            Fitness Studio{" "}
            <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
              Blog
            </span>
          </h1>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Science-backed tips, workout strategies, nutrition advice, and real
            transformation stories to guide your fitness journey.
          </p>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className='py-10 px-4 sm:px-6 lg:px-8 bg-black'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex flex-col md:flex-row gap-4'>
            <div className='flex-grow'>
              <div className='relative'>
                <input
                  type='text'
                  placeholder='Search articles...'
                  className='w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300'
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg
                  className='absolute right-3 top-3.5 h-5 w-5 text-gray-500'
                  xmlns='http://www.w3.org/2000/svg'
                  viewBox='0 0 20 20'
                  fill='currentColor'>
                  <path
                    fillRule='evenodd'
                    d='M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z'
                    clipRule='evenodd'
                  />
                </svg>
              </div>
            </div>
            <div className='flex flex-wrap gap-2'>
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-green-500 to-cyan-500 text-black"
                      : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                  }`}
                  onClick={() => setSelectedCategory(category)}>
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Highlight Strip */}
      <section className='py-6 px-4 sm:px-6 lg:px-8 bg-gray-900 border-y border-gray-800'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex flex-wrap gap-3 justify-center'>
            {categoryChips.map((chip) => (
              <button
                key={chip}
                className='px-4 py-2 bg-gray-800 text-gray-300 rounded-full text-sm hover:bg-gray-700 transition-all duration-300'>
                {chip}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article Section */}
      {featuredPost && (
        <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black'>
          <div className='max-w-6xl mx-auto'>
            <div className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 md:p-12'>
              <div className='flex flex-col md:flex-row gap-8 items-center'>
                <div className='md:w-1/2'>
                  <span className='inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-green-500 to-cyan-500 text-black mb-4'>
                    Featured
                  </span>
                  <h2 className='text-2xl md:text-3xl font-bold mb-4'>
                    {featuredPost.title}
                  </h2>
                  <p className='text-gray-300 mb-6'>
                    {featuredPost.description}
                  </p>
                  <div className='flex items-center gap-4 mb-6'>
                    <span className='text-gray-500 text-sm'>
                      {featuredPost.readTime}
                    </span>
                    <span className='text-gray-500 text-sm'>•</span>
                    <span className='text-gray-500 text-sm'>
                      {featuredPost.date}
                    </span>
                  </div>
                  <button className='px-6 py-3 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-[1.02]'>
                    Read Featured Story
                  </button>
                </div>
                <div className='md:w-1/2 flex justify-center'>
                  <div className='bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-xl w-full h-64 md:h-80 flex items-center justify-center overflow-hidden'>
                    <img
                      src='https://images.unsplash.com/photo-1581009137042-c552e485697a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D'
                      alt='Featured article'
                      className='w-full h-full object-cover rounded-xl'
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className='py-20 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {filteredPosts
              .filter((post) => !post.featured) // Exclude featured post from grid
              .map((post) => (
                <div
                  key={post.id}
                  className='bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300 group'>
                  <div className='flex justify-between items-start mb-4'>
                    <span className='px-3 py-1 bg-gray-800 text-green-400 text-xs font-medium rounded-full'>
                      {post.category}
                    </span>
                    <span className='text-gray-500 text-sm'>
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className='text-xl font-bold mb-3 group-hover:text-green-400 transition-colors duration-300'>
                    {post.title}
                  </h3>

                  <p className='text-gray-400 text-sm mb-4'>
                    {post.description}
                  </p>

                  <div className='flex justify-between items-center'>
                    <span className='text-gray-500 text-sm'>{post.date}</span>
                    <button className='text-green-400 hover:text-green-300 font-medium text-sm flex items-center group'>
                      Read More
                      <svg
                        className='ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300'
                        xmlns='http://www.w3.org/2000/svg'
                        viewBox='0 0 20 20'
                        fill='currentColor'>
                        <path
                          fillRule='evenodd'
                          d='M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z'
                          clipRule='evenodd'
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA Section */}
      <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black'>
        <div className='max-w-3xl mx-auto text-center bg-gradient-to-br from-gray-900/50 to-black/50 border border-gray-800 rounded-2xl p-12'>
          <h2 className='text-3xl md:text-4xl font-bold mb-4'>
            Stay updated with{" "}
            <span className='bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
              Fitness Studio
            </span>
          </h2>
          <p className='text-xl text-gray-300 mb-8'>
            Get workout tips, nutrition strategies, and motivation straight to
            your inbox.
          </p>

          <div className='flex flex-col sm:flex-row gap-4 max-w-xl mx-auto'>
            <input
              type='email'
              placeholder='Your email address'
              className='flex-grow px-5 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300'
            />
            <button className='px-6 py-3 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-lg transition-all duration-300 hover:scale-105'>
              Subscribe
            </button>
          </div>

          <p className='text-gray-500 text-sm mt-4'>
            No spam, unsubscribe anytime.
          </p>

          <div className='mt-6 text-gray-400'>
            Need help? Chat with us on WhatsApp:{" "}
            <a
              href='https://wa.me/86600000889'
              className='text-green-400 hover:text-green-300'
              target='_blank'
              rel='noopener noreferrer'>
              8600000889
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;
