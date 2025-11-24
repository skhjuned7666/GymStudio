"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Programs", href: "#programs" },
    { name: "Memberships", href: "/membership-plans" },
    { name: "Coaches", href: "/coaches" },
    { name: "Transformations", href: "/transformations" },
    { name: "Blog / Resources", href: "/blog" },
    { name: "Equipment", href: "/equipment" },
  ];

  const BookFreeSessionPopup = () => {
    if (!showPopup) return null;

    return (
      <div className='fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4'>
        <div
          className='bg-gradient-to-br from-gray-900 to-black border border-gray-700 rounded-2xl w-full max-w-4xl max-h-[75vh] overflow-y-auto'
          onClick={(e) => e.stopPropagation()}>
          <div className='p-6 md:p-8'>
            <div className='flex justify-between items-center mb-6'>
              <h2 className='text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent'>
                Book Your Free Session
              </h2>
              <button
                onClick={() => setShowPopup(false)}
                className='text-gray-400 hover:text-white transition-colors'
                aria-label='Close popup'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  className='h-6 w-6'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'>
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              </button>
            </div>

            <form className='space-y-6'>
              <div>
                <label htmlFor='name' className='block text-gray-300 mb-2'>
                  Full Name
                </label>
                <input
                  type='text'
                  id='name'
                  className='w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300'
                  placeholder='Rahul Sharma'
                />
              </div>

              <div>
                <label htmlFor='email' className='block text-gray-300 mb-2'>
                  Email
                </label>
                <input
                  type='email'
                  id='email'
                  className='w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300'
                  placeholder='rahul.sharma@example.com'
                />
              </div>

              <div>
                <label htmlFor='phone' className='block text-gray-300 mb-2'>
                  Phone Number
                </label>
                <div className='flex gap-3'>
                  <select
                    id='country-code'
                    aria-label='Country code'
                    className='w-1/3 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300'>
                    <option>+1 (US)</option>
                    <option>+44 (UK)</option>
                    <option>+91 (India)</option>
                    <option>+61 (Australia)</option>
                    <option>+1 (Canada)</option>
                  </select>
                  <input
                    type='tel'
                    id='phone'
                    className='w-2/3 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300'
                    placeholder='(987) 654-3210'
                  />
                </div>
              </div>

              <div>
                <label htmlFor='goal' className='block text-gray-300 mb-2'>
                  Fitness Goal
                </label>
                <select
                  id='goal'
                  className='w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300'>
                  <option>Select your goal</option>
                  <option>Fat Loss</option>
                  <option>Muscle Gain</option>
                  <option>Strength</option>
                  <option>General Fitness</option>
                  <option>Sports Performance</option>
                </select>
              </div>

              <div>
                <label htmlFor='training' className='block text-gray-300 mb-2'>
                  Preferred Training Type
                </label>
                <select
                  id='training'
                  className='w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300'>
                  <option>Select training type</option>
                  <option>In-Gym</option>
                  <option>Online Coaching</option>
                  <option>Hybrid</option>
                </select>
              </div>

              <div>
                <label htmlFor='message' className='block text-gray-300 mb-2'>
                  Message (Optional)
                </label>
                <textarea
                  id='message'
                  rows={4}
                  className='w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300'
                  placeholder='Tell us about your fitness journey...'></textarea>
              </div>

              <div className='flex items-start'>
                <input
                  type='checkbox'
                  id='terms'
                  className='mt-1 mr-3 h-4 w-4 text-green-500 focus:ring-green-500 border-gray-600 rounded bg-gray-700 transition-all duration-300'
                />
                <label htmlFor='terms' className='text-gray-400 text-sm'>
                  By submitting this form, you agree to our terms and privacy
                  policy.
                </label>
              </div>

              <button
                type='submit'
                className='w-full px-6 py-4 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-green-500/30'>
                Book Your Free Session
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black/20 backdrop-blur-lg " : "bg-transparent "
        }`}>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center justify-between'>
            {/* Logo */}
            <div className='flex-shrink-0'>
              <img
                src='logo1.png'
                alt='Fitness Studio Logo'
                className='md:h-22 h-17 w-auto object-contain'
              />
            </div>

            {/* Desktop Navigation */}
            <div className='hidden md:block'>
              <div className='ml-10 flex items-center space-x-8'>
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className='text-gray-300 hover:text-green-400 transition-colors font-medium relative group'>
                    {link.name}
                    <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-green-400 transition-all duration-300 group-hover:w-full'></span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Desktop Buttons */}
            <div className='hidden md:flex items-center space-x-4'>
              <button
                className='px-5 py-2 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/30'
                onClick={() => setShowPopup(true)}
                title='Book a free session'>
                Book Free Session
              </button>
            </div>

            {/* Mobile menu button */}
            <div className='md:hidden flex items-center'>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className='inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none'>
                <span className='sr-only'>Open main menu</span>
                {!isMenuOpen ? (
                  <svg
                    className='block h-6 w-6'
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M4 6h16M4 12h16M4 18h16'
                    />
                  </svg>
                ) : (
                  <svg
                    className='block h-6 w-6'
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M6 18L18 6M6 6l12 12'
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className='md:hidden bg-black/95 backdrop-blur-lg border-t border-gray-800'>
            <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3'>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className='block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-green-400 hover:bg-gray-800 transition-colors'
                  onClick={() => setIsMenuOpen(false)}>
                  {link.name}
                </Link>
              ))}
              <div className='pt-4 pb-3 border-t border-gray-700'>
                <div className='mt-3 px-2'>
                  <button
                    className='w-full px-4 py-2 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-full transition-all duration-300'
                    onClick={() => {
                      setShowPopup(true);
                      setIsMenuOpen(false);
                    }}
                    title='Book a free session'>
                    Book Free Session
                  </button>
                  <div className='mt-3 text-center text-gray-400 text-sm'>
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
            </div>
          </div>
        )}
      </nav>

      {/* Book Free Session Popup */}
      <BookFreeSessionPopup />
    </>
  );
};

export default Navbar;
