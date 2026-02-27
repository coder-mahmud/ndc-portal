// RecentUpdatesSection.jsx
export default function RecentUpdatesSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            What's Happening Now
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Catch up with the latest from our alumni community and relive those unforgettable moments
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Recent Updates Column */}
          <div>
            <h3 className="text-2xl font-semibold text-purple-800 mb-6 flex items-center">
              <i className="fas fa-newspaper mr-3 text-yellow-500"></i>
              Recent Updates
            </h3>
            
            <div className="space-y-4">
              {/* Update Item 1 */}
              <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-purple-600">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-800">20-Year Reunion Planning</h4>
                  <span className="text-xs text-gray-500 whitespace-nowrap">2 days ago</span>
                </div>
                <p className="text-gray-600 text-sm mb-3">
                  We're excited to announce plans for our 20-year reunion! Join the committee to help make it memorable.
                </p>
                <div className="flex items-center text-sm text-purple-600 hover:text-purple-800 cursor-pointer">
                  <span>Learn more</span>
                  <i className="fas fa-arrow-right ml-2"></i>
                </div>
              </div>
              
              {/* Update Item 2 */}
              <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-yellow-500">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-800">Alumni Success Story</h4>
                  <span className="text-xs text-gray-500 whitespace-nowrap">1 week ago</span>
                </div>
                <p className="text-gray-600 text-sm mb-3">
                  Congratulations to Raj Sharma (Class of 2003) on launching his new tech startup!
                </p>
                <div className="flex items-center text-sm text-purple-600 hover:text-purple-800 cursor-pointer">
                  <span>Read story</span>
                  <i className="fas fa-arrow-right ml-2"></i>
                </div>
              </div>
              
              {/* Update Item 3 */}
              <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-indigo-600">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-800">Memory Lane Photo Contest</h4>
                  <span className="text-xs text-gray-500 whitespace-nowrap">2 weeks ago</span>
                </div>
                <p className="text-gray-600 text-sm mb-3">
                  Share your best college memories! Winner gets featured on our homepage.
                </p>
                <div className="flex items-center text-sm text-purple-600 hover:text-purple-800 cursor-pointer">
                  <span>Submit photos</span>
                  <i className="fas fa-arrow-right ml-2"></i>
                </div>
              </div>
            </div>
            
            <button className="mt-6 px-6 py-2 bg-purple-800 text-white rounded-lg hover:bg-purple-900 transition-colors duration-300">
              View All Updates
            </button>
          </div>
          
          {/* Featured Memory Column */}
          <div>
            <h3 className="text-2xl font-semibold text-purple-800 mb-6 flex items-center">
              <i className="fas fa-camera-retro mr-3 text-yellow-500"></i>
              Featured Memory
            </h3>
            
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src="https://picsum.photos/seed/college2003/600/400.jpg" 
                  alt="College days memory" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 bg-yellow-400 text-purple-900 px-3 py-1 rounded-full text-sm font-semibold">
                  2002
                </div>
              </div>
              
              <div className="p-6">
                <h4 className="text-xl font-semibold text-gray-800 mb-3">
                  Annual College Fest - TechnoVision 2002
                </h4>
                <p className="text-gray-600 mb-4">
                  Remember those three days of pure magic? From coding competitions to the battle of bands, 
                  TechnoVision 2002 was truly unforgettable. Who could forget the surprise performance by 
                  the local band that had everyone dancing until midnight?
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex -space-x-2">
                    <img className="w-8 h-8 rounded-full border-2 border-white" src="https://picsum.photos/seed/user1/100/100.jpg" alt="User" />
                    <img className="w-8 h-8 rounded-full border-2 border-white" src="https://picsum.photos/seed/user2/100/100.jpg" alt="User" />
                    <img className="w-8 h-8 rounded-full border-2 border-white" src="https://picsum.photos/seed/user3/100/100.jpg" alt="User" />
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-purple-600 text-white flex items-center justify-center text-xs">
                      +12
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <i className="far fa-heart mr-1"></i>
                    <span>45 memories</span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 bg-purple-100 text-purple-800 rounded-lg hover:bg-purple-200 transition-colors duration-300 text-sm font-medium">
                    <i className="far fa-comment mr-2"></i>
                    Share Memory
                  </button>
                  <button className="flex-1 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg hover:bg-yellow-200 transition-colors duration-300 text-sm font-medium">
                    <i className="far fa-images mr-2"></i>
                    View Gallery
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Nostalgic Quote */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <div className="relative">
            <i className="fas fa-quote-left text-4xl text-purple-200 absolute -top-4 -left-4"></i>
            <p className="text-xl text-gray-700 italic px-8">
              "Those three years weren't just about education; they were about finding ourselves, 
              making lifelong friends, and creating memories that still make us smile after two decades."
            </p>
            <i className="fas fa-quote-right text-4xl text-purple-200 absolute -bottom-4 -right-4"></i>
          </div>
          <p className="mt-4 text-sm text-gray-500">- Class of 2003</p>
        </div>
      </div>
    </section>
  );
}