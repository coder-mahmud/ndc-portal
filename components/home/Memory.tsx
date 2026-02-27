// MemoryLaneSection.jsx
export default function MemoryLaneSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Memory Lane
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A walk down the corridors of time. Relive those precious moments frozen in frames
          </p>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center mb-10 gap-2">
          <button className="px-6 py-2 bg-purple-800 text-white rounded-full text-sm font-medium">
            All Memories
          </button>
          <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-300 transition-colors">
            Campus Life
          </button>
          <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-300 transition-colors">
            Events
          </button>
          <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-300 transition-colors">
            Graduation
          </button>
          <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-300 transition-colors">
            Sports
          </button>
        </div>
        
        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto mb-10">
          {/* Photo 1 - Large */}
          <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
            <img 
              src="https://picsum.photos/seed/campus2001/600/600.jpg" 
              alt="Main Campus Building" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-white font-bold text-lg">Main Campus - 2001</h3>
              <p className="text-gray-200 text-sm">Our beloved college entrance</p>
            </div>
            <div className="absolute top-4 right-4 bg-yellow-400 text-purple-900 px-2 py-1 rounded text-xs font-semibold">
              Featured
            </div>
          </div>
          
          {/* Photo 2 */}
          <div className="relative group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
            <img 
              src="https://picsum.photos/seed/fest2002/300/300.jpg" 
              alt="College Fest" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
            <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-white font-bold text-sm">College Fest 2002</h3>
              <p className="text-gray-200 text-xs">Cultural Night</p>
            </div>
          </div>
          
          {/* Photo 3 */}
          <div className="relative group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
            <img 
              src="https://picsum.photos/seed/library2001/300/300.jpg" 
              alt="Library" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
            <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-white font-bold text-sm">Library Sessions</h3>
              <p className="text-gray-200 text-xs">Late night studies</p>
            </div>
          </div>
          
          {/* Photo 4 */}
          <div className="relative group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
            <img 
              src="https://picsum.photos/seed/sports2002/300/300.jpg" 
              alt="Sports Day" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
            <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-white font-bold text-sm">Sports Day 2002</h3>
              <p className="text-gray-200 text-xs">Championship win</p>
            </div>
          </div>
          
          {/* Photo 5 - Wide */}
          <div className="md:col-span-2 relative group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
            <img 
              src="https://picsum.photos/seed/graduation2003/600/300.jpg" 
              alt="Graduation Day" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
            <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-white font-bold">Graduation Day 2003</h3>
              <p className="text-gray-200 text-sm">The beginning of new journeys</p>
            </div>
            <div className="absolute top-4 right-4 bg-purple-600 text-white px-2 py-1 rounded text-xs font-semibold">
              Most Viewed
            </div>
          </div>
          
          {/* Photo 6 */}
          <div className="relative group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
            <img 
              src="https://picsum.photos/seed/canteen2002/300/300.jpg" 
              alt="Canteen" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
            <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-white font-bold text-sm">Canteen Moments</h3>
              <p className="text-gray-200 text-xs">Chai & conversations</p>
            </div>
          </div>
        </div>
        
        {/* Call to Action */}
        <div className="text-center">
          <p className="text-gray-600 mb-6">
            Have photos from our college days? Share them with the community!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-purple-800 text-white rounded-lg hover:bg-purple-900 transition-colors duration-300 font-medium">
              <i className="fas fa-camera mr-2"></i>
              Upload Your Photos
            </button>
            <button className="px-6 py-3 bg-transparent border-2 border-purple-800 text-purple-800 rounded-lg hover:bg-purple-50 transition-colors duration-300 font-medium">
              <i className="fas fa-images mr-2"></i>
              View Complete Gallery
            </button>
          </div>
        </div>
        
        {/* Photo Stats */}
        <div className="mt-16 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-xl p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-purple-800 mb-2">500+</div>
              <div className="text-sm text-gray-600">Photos Shared</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-800 mb-2">80+</div>
              <div className="text-sm text-gray-600">Contributors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-800 mb-2">10K+</div>
              <div className="text-sm text-gray-600">Memories Revived</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-800 mb-2">3</div>
              <div className="text-sm text-gray-600">Years Captured</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}