// FooterSection.jsx
'use client'
export default function FooterSection() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* College Branding */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-yellow-400 rounded-lg flex items-center justify-center mr-3">
                <i className="fas fa-graduation-cap text-purple-900 text-xl"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold">Alumni Network</h3>
                <p className="text-xs text-yellow-400">Class of 2001-2003</p>
              </div>
            </div>
            
            <p className="text-gray-400 mb-6 text-sm">
              Reconnecting hearts and minds from the golden years of our college journey.
            </p>
            
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-purple-900 transition-all duration-300">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-purple-900 transition-all duration-300">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-purple-900 transition-all duration-300">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-purple-900 transition-all duration-300">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-yellow-400">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Home</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Events</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Alumni Directory</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Photo Gallery</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Success Stories</a></li>
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-yellow-400">Resources</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Update Profile</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Mentorship Program</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Job Board</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Donations</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Alumni Merchandise</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">College Archives</a></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-yellow-400">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <i className="fas fa-map-marker-alt mt-1 mr-3 text-purple-400"></i>
                <p className="text-gray-400 text-sm">
                  Alumni Association Office<br />
                  Old College Campus<br />
                  123 University Road, College Town
                </p>
              </div>
              
              <div className="flex items-center">
                <i className="fas fa-phone mr-3 text-purple-400"></i>
                <p className="text-gray-400 text-sm">+91 98765 43210</p>
              </div>
              
              <div className="flex items-center">
                <i className="fas fa-envelope mr-3 text-purple-400"></i>
                <p className="text-gray-400 text-sm">alumni@college.edu</p>
              </div>
              
              <div className="flex items-center">
                <i className="fas fa-clock mr-3 text-purple-400"></i>
                <p className="text-gray-400 text-sm">Mon-Fri: 9AM-5PM</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Nostalgic Divider */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="text-center">
            <p className="text-lg text-purple-300 italic mb-4">
              "Two decades may have passed, but the memories of our college days remain forever young in our hearts."
            </p>
            <p className="text-sm text-gray-500">
              From the Class of 2001-2003, with love and nostalgia
            </p>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="bg-black py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} College Alumni Network. All rights reserved.
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Cookie Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Back to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-yellow-400 text-purple-900 rounded-full shadow-lg hover:bg-yellow-300 transition-all duration-300 flex items-center justify-center group"
        aria-label="Back to top"
      >
        <i className="fas fa-arrow-up group-hover:translate-y-[-2px] transition-transform duration-300"></i>
      </button>
    </footer>
  );
}