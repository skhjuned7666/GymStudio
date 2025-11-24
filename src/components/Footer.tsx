const Footer = () => {
  const programs = [
    "Strength Training",
    "HIIT & Conditioning",
    "Yoga & Mobility",
    "Personal Training",
    "Online Coaching",
    "Group Classes",
  ];

  const resources = [
    "Blog",
    "Transformations",
    "Guides",
    "Webinars",
    "FAQs",
    "Help Center",
  ];

  const company = [
    "About Us",
    "Coaches",
    "Careers",
    "Contact",
    "Partners",
    "Terms & Privacy",
  ];

  const support = [
    "Membership Support",
    "App Support",
    "Feedback",
    "Community Guidelines",
  ];

  return (
    <footer className='bg-black border-t border-gray-800'>
      {/* Newsletter Section */}
      <div className='py-16 px-4 sm:px-6 lg:px-8 border-b border-gray-800 relative overflow-hidden'>
        <div className='absolute inset-0 bg-gradient-to-r from-gray-900/90 to-black/90 z-0'></div>
        <div className='max-w-4xl mx-auto text-center relative z-10'>
          <h3 className='text-2xl font-bold text-white mb-4'>
            Subscribe to Fitness Studio newsletter
          </h3>
          <p className='text-gray-400 mb-8 max-w-2xl mx-auto'>
            Get workout tips, nutrition insights, and motivation directly in
            your inbox.
          </p>

          <div className='flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto'>
            <input
              type='email'
              placeholder='Your email address'
              className='flex-grow px-5 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300'
            />
            <button className='px-6 py-3 bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 text-black font-bold rounded-lg transition-all duration-300 hover:scale-105'>
              Submit
            </button>
          </div>

          <p className='text-gray-500 text-sm mt-4'>
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>

      {/* Footer Links */}
      <div className='py-16 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12'>
            {/* Logo and Copyright */}
            <div className='lg:col-span-1'>
              <div className='text-2xl font-bold bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent mb-6'>
                Fitness Studio
              </div>
              <p className='text-gray-400 text-sm'>
                © 2025 Fitness Studio. All rights reserved.
              </p>
            </div>

            {/* Programs */}
            <div>
              <h4 className='text-lg font-bold text-white mb-6'>PROGRAMS</h4>
              <ul className='space-y-3'>
                {programs.map((item, index) => (
                  <li key={index}>
                    <a
                      href='#'
                      className='text-gray-400 hover:text-green-400 transition-colors'>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className='text-lg font-bold text-white mb-6'>RESOURCES</h4>
              <ul className='space-y-3'>
                {resources.map((item, index) => (
                  <li key={index}>
                    <a
                      href='#'
                      className='text-gray-400 hover:text-green-400 transition-colors'>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className='text-lg font-bold text-white mb-6'>COMPANY</h4>
              <ul className='space-y-3'>
                {company.map((item, index) => (
                  <li key={index}>
                    <a
                      href='#'
                      className='text-gray-400 hover:text-green-400 transition-colors'>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className='text-lg font-bold text-white mb-6'>SUPPORT</h4>
              <ul className='space-y-3'>
                {support.map((item, index) => (
                  <li key={index}>
                    <a
                      href='#'
                      className='text-gray-400 hover:text-green-400 transition-colors'>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className='py-6 px-4 sm:px-6 lg:px-8 border-t border-gray-800'>
        <div className='max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center'>
          <div className='text-gray-400 text-sm mb-4 md:mb-0'>
            © 2025 Fitness Studio. All rights reserved.
          </div>

          <div className='flex flex-col sm:flex-row items-center gap-4'>
            <div className='text-gray-400 text-sm'>
              Chat with us on WhatsApp:{" "}
              <a
                href='https://wa.me/86600000889'
                className='text-green-400 hover:text-green-300'
                target='_blank'
                rel='noopener noreferrer'>
                8600000889
              </a>
            </div>
            <div className='flex space-x-6'>
              <a
                href='#'
                className='text-gray-400 hover:text-green-400 transition-colors text-sm'>
                Privacy Policy
              </a>
              <a
                href='#'
                className='text-gray-400 hover:text-green-400 transition-colors text-sm'>
                Terms of Service
              </a>
              <a
                href='#'
                className='text-gray-400 hover:text-green-400 transition-colors text-sm'>
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
