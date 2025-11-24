const CTASection = () => {
  return (
    <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-900 to-black relative overflow-hidden'>
      <img
        src='https://images.unsplash.com/photo-1683509602596-f04aca698097?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGJvZHlidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D'
        alt='Fitness Studio Hero'
        className='absolute inset-0 w-full h-full object-cover'
      />
      <div className='absolute inset-0 bg-gradient-to-r from-gray-900/95 to-black z-0'></div>
      <div className='max-w-7xl mx-auto relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
          {/* Left Content */}
          <div>
            <span className='text-green-400 font-bold uppercase tracking-wider text-sm mb-4 block'>
              READY TO TRANSFORM?
            </span>
            <h2 className='text-3xl md:text-4xl font-bold text-white mb-6'>
              Ready to get started with Fitness Studio?
            </h2>
            <p className='text-xl text-gray-300 mb-8'>
              Fill out the form and our coaches will get back to you to
              understand your goals and craft a personalized plan.
            </p>
            <p className='text-gray-500'>
              Trusted by professionals, students, and busy founders worldwide
            </p>
          </div>

          {/* Right Form */}
          <div className='bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8'>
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
                Book a Call
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
