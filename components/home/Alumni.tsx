// AlumniSpotlightSection.jsx
export default function AlumniSpotlightSection() {
  return (
    <section className="py-16 bg-linear-to-br">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold  mb-4">
            Where Are They Now?
          </h2>
          <p className="text-lg  max-w-2xl mx-auto">
            Meet some of our alumni and see where their journeys have taken them since 2003
          </p>
        </div>

        <h3 className="text-lg text-center">This section is under construction and we'll show some featured friends here.</h3>
        
        {/* <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/alumni1/400/300.jpg" 
                alt="Priya Nair" 
                className="w-full h-56 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black to-transparent p-4">
                <h3 className="text-xl font-bold text-white">Priya Nair</h3>
                <p className="text-purple-200 text-sm">Class of 2003</p>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center mb-3">
                <i className="fas fa-briefcase text-purple-600 mr-2"></i>
                <span className="text-gray-700 font-medium">Chief Technology Officer</span>
              </div>
              
              <div className="flex items-center mb-4">
                <i className="fas fa-building text-purple-600 mr-2"></i>
                <span className="text-gray-700">TechInnovate Solutions, Bangalore</span>
              </div>
              
              <div className="border-t pt-4 mb-4">
                <p className="text-gray-600 italic">
                  "Those late-night coding sessions in the computer lab prepared me for the startup world. 
                  I still use the problem-solving skills I developed during our college projects."
                </p>
              </div>
              
              <div className="flex items-center justify-between">
                <button className="text-purple-600 hover:text-purple-800 font-medium text-sm">
                  View Profile
                </button>
                <div className="flex space-x-3">
                  <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                    <i className="fab fa-linkedin"></i>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                    <i className="fab fa-twitter"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div> */}
        
        {/* Call to Action */}
        <div className="mt-12 text-center">
          <p className=" mb-4">
            Are you an alumni? We'd love to feature your story!
          </p>
          <button className="cursor-pointer px-6 py-3 bg-yellow-400 text-purple-900 rounded-lg hover:bg-greeyellow-300 transition-colors duration-300 font-medium shadow-md">
            <i className="fas fa-star mr-2"></i>
            Submit Your Profile
          </button>
        </div>
        
       
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-800 mb-2">50+</div>
            <div className="text-sm text-gray-600">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-800 mb-2">500+</div>
            <div className="text-sm text-gray-600">Companies</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-800 mb-2">50+</div>
            <div className="text-sm text-gray-600">Industries</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-800 mb-2">100+</div>
            <div className="text-sm text-gray-600">Entrepreneurs</div>
          </div>
        </div>
      </div>
    </section>
  );
}