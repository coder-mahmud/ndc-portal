'use client'

import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { toast } from 'react-toastify'

interface Props {
  paymentId: string
  updatePaymentStatus: (
    paymentId: string,
    status: 'APPROVED' | 'CANCELLED'
  ) => Promise<{ success: boolean; message?: string }>
}

const IftarOptions = ({ paymentId, updatePaymentStatus }: Props) => {
  const [optionShow, setOptionShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const wrapperRef = useRef<HTMLDivElement | null>(null)

  const toggleOption = () => {
    setOptionShow((prev) => !prev)
  }

  const handleUpdate = async (status: 'APPROVED' | 'CANCELLED') => {
    setLoading(true)

    const res = await updatePaymentStatus(paymentId, status)

    if (!res.success) {
      toast.error(res.message || 'Something went wrong')
      setLoading(false)
      return
    }

    toast.success(`Payment ${status}`)
    setOptionShow(false)
    setLoading(false)
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOptionShow(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div ref={wrapperRef} className="relative inline-block">
      {/* Mobile */}
      <span className="font-semibold md:hidden text-gray-700 dark:text-gray-300">
        Options:
        <Image
          onClick={toggleOption}
          className="cursor-pointer ml-4 inline"
          src="/images/vertical-dots-white.svg"
          alt="Option Menu icon"
          width={12}
          height={40}
        />
      </span>

      {/* Desktop */}
      <Image
        onClick={toggleOption}
        className="cursor-pointer ml-4 hidden md:block"
        src="/images/vertical-dots-white.svg"
        alt="Option Menu icon"
        width={12}
        height={40}
      />

      {optionShow && (
        <div className="absolute left:0 md:right-0 mt-2 min-w-[200px] bg-white shadow-lg rounded-md border z-50">
          <button
            disabled={loading}
            onClick={() => handleUpdate('APPROVED')}
            className="w-full text-left px-4 py-2 hover:bg-green-100 text-green-700"
          >
            Approve
          </button>

          <button
            disabled={loading}
            onClick={() => handleUpdate('CANCELLED')}
            className="w-full text-left px-4 py-2 hover:bg-red-100 text-red-700"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  )
}

export default IftarOptions