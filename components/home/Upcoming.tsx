// UpcomingEventsSection.jsx
import Image from "next/image";
import { Calendar, Clock, MapIcon, MapPin } from "lucide-react"; 'lucide-react'

export default function UpcomingEventsSection() {
  return (
    <section className="py-16 bg-gray-800 text-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold  mb-4">
            Upcoming Events
          </h2>
          <p className="text-lg  max-w-2xl mx-auto">
            Mark your calendars! Here's what's coming up in our alumni community
          </p>
        </div>
        
        <div className="flex  gap-6 max-w-6xl mx-auto justify-center">
          
          <div className="max-w-lg bg-linear-to-br rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-white">
            <div className="relative">
              <Image src="/images/ramadan3.png" width={150} height={200} alt="Event Image" className="w-full h-52 object-cover" />

            </div>
            
            <div className="p-6 text-white">
              <h2 className="text-2xl font-semibold mb-4">Iftar Party 2026</h2>
              <div className="flex items-center  text-md  mb-2">
                <Calendar className="w-4 h-4 mr-1" />
                <span>March 07, 2026 (Saturday)</span>
              </div>
              <div className="flex items-center  text-md  mb-2">
                <Clock className="w-4 h-4 mr-1" />
                <span>04:00 PM</span>
              </div>
              <div className="flex items-center  text-md  mb-2">
                <MapIcon className="w-4 h-4 mr-1" />
                <span>The Cafe Rio, Pallabi Metro station</span>
              </div>

              <div className="flex items-center  text-md  mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                <span><a target="_blank" href="https://maps.app.goo.gl/TttHPrWoP7MVVifA9">See in Google Map</a></span>
              </div>
              
              <h3 className="text-xl font-bold my-3">
              Join us for a beautiful evening of togetherness at our Iftar Party.
              </h3>
              
              <p className=" mb-4">
              Let’s break our fast, share delicious food, and celebrate unity, gratitude, and community spirit.
              </p>
              

              
              {/* <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  <img className="w-8 h-8 rounded-full border-2 border-white" src="https://picsum.photos/seed/attendee1/100/100.jpg" alt="Attendee" />
                  <img className="w-8 h-8 rounded-full border-2 border-white" src="https://picsum.photos/seed/attendee2/100/100.jpg" alt="Attendee" />
                  <img className="w-8 h-8 rounded-full border-2 border-white" src="https://picsum.photos/seed/attendee3/100/100.jpg" alt="Attendee" />
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-purple-600 text-white flex items-center justify-center text-xs">
                    +47
                  </div>
                </div>
                <button className="px-4 py-2 bg-purple-800 text-white rounded-lg hover:bg-purple-900 transition-colors duration-300 text-sm font-medium">
                  RSVP
                </button>
              </div> */}


            </div>
          </div>



        </div>
        
        
        {/* <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Want to organize an event in your area?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-purple-800 text-white rounded-lg hover:bg-purple-900 transition-colors duration-300 font-medium">
              <i className="fas fa-calendar-plus mr-2"></i>
              Submit an Event
            </button>
            <button className="px-6 py-3 bg-transparent border-2 border-purple-800 text-purple-800 rounded-lg hover:bg-purple-50 transition-colors duration-300 font-medium">
              <i className="far fa-calendar-alt mr-2"></i>
              View All Events
            </button>
          </div>
        </div> */}


      </div>
    </section>
  );
}