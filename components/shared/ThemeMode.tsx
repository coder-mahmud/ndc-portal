'use client'
import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import {Moon, Sun} from 'lucide-react'

export  const ThemeChanger = () => {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);

if (!mounted) return null;

  return (
    <div>
      {/* The current theme is: {theme} */}
      {theme === 'light' && <button className='border p-2 cursor-pointer rounded' onClick={() => setTheme('dark')}>
        <Moon className='w-4 h-4 ' />
      </button> }
      {theme === 'dark' && <button className='border p-2 cursor-pointer rounded' onClick={() => setTheme('light')}>
        <Sun className='w-4 h-4 ' />
      </button> }
      
      
    </div>
  )
}