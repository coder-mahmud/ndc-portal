// HeroSection.jsx
export default function HeroSection() {
  return (
    // <section className="mt-[90px] relative bg-linear-to-r from-purple-900 to-indigo-800 p-10 rounded-lg">
    <section className="mt-[90px] relative  p-10 rounded-lg">

      <div className="container">
        <div className="relative z-10 container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge/Tag for era */}
            <div className="inline-block mb-6 px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm font-medium backdrop-blur-sm text-black">
              Class of 2001-2003
            </div>
            
            {/* Main heading */}
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-white">
              Reconnecting the <span className="text-yellow-300">Golden Years</span>
            </h1>
            
            {/* Subheading */}
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-purple-100">
              Two decades later, let's reminisce about our college memories and catch up on where life has taken us.
            </p>
            
            {/* Call to action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://www.facebook.com/groups/2637839069821268" target="_blank" className="px-8 py-3 bg-yellow-400 hover:bg-yellow-300 text-purple-900 font-bold rounded-lg transition duration-300 transform hover:scale-105 shadow-lg cursor-pointer">
                Join Our FB Network
              </a>
            </div>
            
            {/* Stats/Features */}
            <div className="grid grid-cols-3 gap-4 mt-16 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">1200+</div>
                <div className="text-sm text-purple-100">Alumni</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">20+</div>
                <div className="text-sm text-purple-100">Years Later</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">∞</div>
                <div className="text-sm text-purple-100">Memories</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      






    </section>
  );
}