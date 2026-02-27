// StayConnectedSection.jsx
export default function StayConnectedSection() {
  return (
    <section className="py-16 bg-linear-to-br from-purple-900 to-indigo-900 text-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Stay Connected
          </h2>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto">
            Keep in touch with your alma mater and fellow alumni. Together we're stronger!
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-8">
            <h3 className="text-2xl font-semibold mb-6 flex items-center">
              <i className="fas fa-envelope mr-3 text-yellow-400"></i>
              Get in Touch
            </h3>
            
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-purple-200">First Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 bg-white bg-opacity-20 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-white placeholder-purple-200"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-purple-200">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 bg-white bg-opacity-20 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-white placeholder-purple-200"
                    placeholder="Doe"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-purple-200">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-2 bg-white bg-opacity-20 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-white placeholder-purple-200"
                  placeholder="john.doe@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-purple-200">Graduation Year</label>
                <select className="w-full px-4 py-2 bg-white bg-opacity-20 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-white">
                  <option value="2001">2001</option>
                  <option value="2002">2002</option>
                  <option value="2003">2003</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-purple-200">Message</label>
                <textarea 
                  className="w-full px-4 py-2 bg-white bg-opacity-20 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-white placeholder-purple-200"
                  placeholder="Share your thoughts, memories, or suggestions..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full px-6 py-3 bg-yellow-400 text-purple-900 font-semibold rounded-lg hover:bg-yellow-300 transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
          
          {/* Contact Info & Newsletter */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-8">
              <h3 className="text-2xl font-semibold mb-6 flex items-center">
                <i className="fas fa-info-circle mr-3 text-yellow-400"></i>
                Alumni Association
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <i className="fas fa-map-marker-alt mt-1 mr-4 text-yellow-400"></i>
                  <div>
                    <h4 className="font-semibold mb-1">Visit Us</h4>
                    <p className="text-purple-200">Old College Campus, Alumni Office<br />123 University Road, College Town</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <i className="fas fa-phone mt-1 mr-4 text-yellow-400"></i>
                  <div>
                    <h4 className="font-semibold mb-1">Call Us</h4>
                    <p className="text-purple-200">+91 98765 43210<br />Mon-Fri: 9AM-5PM</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <i className="fas fa-envelope mt-1 mr-4 text-yellow-400"></i>
                  <div>
                    <h4 className="font-semibold mb-1">Email Us</h4>
                    <p className="text-purple-200">alumni@college.edu<br />reunion@college.edu</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Newsletter Subscription */}
            <div className="bg-yellow-400 text-purple-900 rounded-xl p-8">
              <h3 className="text-2xl font-semibold mb-4 flex items-center">
                <i className="fas fa-newspaper mr-3"></i>
                Alumni Newsletter
              </h3>
              
              <p className="mb-6">
                Get monthly updates on alumni events, success stories, and opportunities to give back to our alma mater.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  className="flex-1 px-4 py-2 border-2 border-purple-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                  placeholder="Your email address"
                />
                <button className="px-6 py-2 bg-purple-800 text-white font-semibold rounded-lg hover:bg-purple-900 transition-colors duration-300">
                  Subscribe
                </button>
              </div>
              
              <p className="text-xs mt-3 text-purple-700">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
        
        {/* Social Media Links */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold mb-6">Follow Us on Social Media</h3>
          <div className="flex justify-center space-x-4">
            <a href="#" className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-300">
              <i className="fab fa-facebook-f text-xl"></i>
            </a>
            <a href="#" className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-300">
              <i className="fab fa-twitter text-xl"></i>
            </a>
            <a href="#" className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-300">
              <i className="fab fa-instagram text-xl"></i>
            </a>
            <a href="#" className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-300">
              <i className="fab fa-linkedin-in text-xl"></i>
            </a>
            <a href="#" className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-300">
              <i className="fab fa-youtube text-xl"></i>
            </a>
            <a href="#" className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-300">
              <i className="fab fa-whatsapp text-xl"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}