'use client'
import React, { useState, useEffect } from 'react'
import { Phone, Facebook, Youtube, Menu, X } from 'lucide-react'
import Link from 'next/link'
import LogoutButton from './Logout'
import { ThemeChanger } from './ThemeMode'
import Image from 'next/image'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section>
      <div
        className={`main_header fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-gray-900/95 backdrop-blur-md shadow-lg py-2'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container">
          <div className={`flex justify-between items-center relative transition-all duration-500 
          ${ isScrolled ? "h-[70px]" : "h-[110px]"}`}>

           
            <div className={`transition-transform duration-500 ${
                isScrolled ? 'scale-70' : 'scale-100'
              }`}
            >
              <Link href="/">
                <Image
                  src="/images/logo.png"
                  alt="Logo"
                  width={100}
                  height={100}
                  priority
                  className="transition-transform duration-500"
                />
              </Link>
            </div>

            <div className="flex gap-2 items-center">

              {/* Desktop Menu */}
              <div className="hidden md:flex gap-4 items-center">
                {/* <ThemeChanger /> */}

                <ul className="flex gap-4 items-center">
                  <li>
                    <Link
                      className="hover:text-primary nav-underline px-2 py-1"
                      href="/"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-primary nav-underline px-2 py-1"
                      href="/iftar"
                    >
                      Iftar
                    </Link>
                  </li>
                </ul>

                <LogoutButton />
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-primary focus:outline-none"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="w-8 h-8" />
                ) : (
                  <Menu className="w-8 h-8" />
                )}
              </button>

              {/* Mobile Navigation */}
              {isMenuOpen && (
                <div className="absolute w-full left-0 top-full md:hidden bg-gray-900  shadow-lg h-[40vh] overflow-y-scroll pt-10">
                  <div className="container py-4">
                    <ul className="flex flex-col gap-3 font-bold">
                      <li>
                        <Link
                          className="block hover:text-primary nav-underline px-2 py-2 border-b"
                          href="/"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          Home
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="block hover:text-primary nav-underline px-2 py-2 border-b"
                          href="/iftar"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          Iftar
                        </Link>
                      </li>

                      <LogoutButton setIsMenuOpen={setIsMenuOpen} />


                    </ul>


                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Header