'use client'

import Modal from '@/lib/Modal'
import React, { useState, ChangeEvent, FormEvent } from 'react'
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation'
import { CreatePaymentResponse, PaymentInput } from '@/lib/actions/PaymentAction';


interface Collector {
  id: string
  name: string
}

interface Props {
  collectors: Collector[]
  createPayment: (data: PaymentInput) => Promise<CreatePaymentResponse>
}

const ConfirmationForm = ({collectors, createPayment}:Props) => {
  const [showForm, setShowForm] = useState(false)

  const router = useRouter()

  

  const [formData, setFormData] = useState({
    name: '',
    collegeRoll: '',
    paidTo: '',
  })

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // console.log("formData:",formData)

    const apiRes = await createPayment(formData)
    // console.log("apiRes",apiRes)

    if(!apiRes.success){
      toast.error("Something went wrong, Please try again.")
      return
    }

    toast.success("Your payment submitted for confirmation!")
    setShowForm(false)

  }

  return (
    <div className="mt-4">
      <button
        onClick={() => setShowForm(true)}
        className="bg-gray-600 hover:bg-gray-400 hover:text-black transition-colors duration-300 p-4 rounded cursor-pointer"
      >
        Confirm your payment
      </button>

      {showForm && (
        <Modal onClose={() => setShowForm(false)}>
          <h2 className="mb-4 text-xl font-semibold">
            Payment Confirmation
          </h2>

          <form 
            onSubmit={handleSubmit}
            className="space-y-4">
            
            <div>
              <label className="block mb-1 text-sm font-medium">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* College Roll */}
            <div>
              <label className="block mb-1 text-sm font-medium">
                College Roll
              </label>
              <input
                type="text"
                name="collegeRoll"
                value={formData.collegeRoll}
                onChange={handleChange}
                placeholder="Enter your college roll"
                required
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Paid To */}
            <div>
              <label className="block mb-1 text-sm font-medium">
                Paid To
              </label>

              <select
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                name="paidTo"
                value={formData.paidTo}
                onChange={handleChange}
              >
                <option value="">Select Collector</option>
                {collectors.map((collector:any) => (
                  <option className='text-black' key={collector.id} value={collector.id}>
                    {collector.name}
                  </option>
                ))}
              </select>




            </div>

            <button
              type="submit"
              className="w-full p-2  rounded bg-gray-800 hover:bg-gray-600 cursor-pointer transition-colors duration-300"
            >
              Submit
            </button>
          </form>
        </Modal>
      )}
    </div>
  )
}

export default ConfirmationForm