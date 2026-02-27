// components/HeroSectionModern.js
import Image from 'next/image';
import { Calendar, Clock, MapIcon, MapPin } from "lucide-react"; 'lucide-react'

const HeroSectionModern = () => {
  return (
    <header className="relative flex items-center justify-center h-auto lg:h-screen overflow-hidden pt-[150px] pb-24 lg:pt-0 lg:pb-0">

      <div className="bg absolute w-full h-full left-0 top-0 z-10">
        <Image className='h-full w-auto' src="/images/iftar-hero-bg.png" alt="Bg image" width={1200} height={400} />
      </div>

      <div className="overlay absolute w-full h-full left-0 top-0 z-20 bg-black/70"></div>
 
      <div className="relative z-30 container mx-auto text-left  px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
          Share the Blessings of Ramadan
        </h1>
        <p className="mt-6 text-xl md:text-2xl max-w-3xl ">
          We invite you to our annual Iftar program, a celebration of community, spirituality, and shared meals. Let's unite this Ramadan.
        </p>
        

        <div className="mt-8 space-y-2 text-lg font-medium ">
          <p className='flex gap-1 items-center'><Calendar className="w-6 h-6 mr-1" /><span className="font-semibold">Date:</span> March 07 2026</p>
          <p  className='flex gap-1 items-center'><Clock className="w-6 h-6 mr-1" /><span className="font-semibold">Time:</span> 04:00 PM</p>
          <p  className='flex gap-1 items-center'><MapIcon className="w-6 h-6 mr-1" /><span className="font-semibold">Location:</span> The Cafe Rio, Pallabi Metro station</p>
          <p  className='flex gap-1 items-center'><MapPin className="w-6 h-6 mr-1" /><span className="font-semibold">Google Map:</span> <a target="_blank" href="https://maps.app.goo.gl/TttHPrWoP7MVVifA9">Click Here</a></p>
        </div>

      </div>

    </header>
  );
};

export default HeroSectionModern;