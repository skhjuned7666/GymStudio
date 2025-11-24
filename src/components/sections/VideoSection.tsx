const VideoSection = () => {
  return (
    <section className='py-20 px-4 sm:px-6 lg:px-8 bg-black'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold text-white mb-6'>
            Experience Fitness Studio in Action
          </h2>
          <p className='text-xl text-gray-300 max-w-3xl mx-auto'>
            Watch how our app, classes, and coaching all come together to
            transform your fitness.
          </p>
        </div>

        <div className='relative aspect-video bg-gray-800 rounded-2xl overflow-hidden mb-8 border border-gray-700 group'>
          <div className='absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-70'></div>
          <div className='absolute inset-0 flex items-center justify-center'>
            {/* YouTube Embed */}
            <iframe
              className='w-full h-full'
              src='https://www.youtube.com/embed/uNN62f55EV0?autoplay=1&mute=1&loop=1&playlist=uNN62f55EV0'
              title='Fitness Studio Video'
              frameBorder='0'
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
              allowFullScreen></iframe>
          </div>
        </div>

        <div className='flex flex-wrap justify-center gap-4 mb-6'>
          <div className='px-4 py-2 bg-gray-800 rounded-full text-gray-300 text-sm cursor-pointer hover:text-green-400 transition-colors hover:bg-gray-700'>
            Smart Class Booking
          </div>
          <div className='px-4 py-2 bg-gray-800 rounded-full text-gray-300 text-sm cursor-pointer hover:text-green-400 transition-colors hover:bg-gray-700'>
            Real-Time Progress
          </div>
          <div className='px-4 py-2 bg-gray-800 rounded-full text-gray-300 text-sm cursor-pointer hover:text-green-400 transition-colors hover:bg-gray-700'>
            Coach-Led Sessions
          </div>
        </div>

        <p className='text-center text-gray-500 text-sm'>
          Click the dots to navigate between features
        </p>
      </div>
    </section>
  );
};

export default VideoSection;
