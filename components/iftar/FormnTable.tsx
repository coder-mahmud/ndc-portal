import React from 'react'
import { createPayment, } from '@/lib/actions/PaymentAction'
import { getPaymentCollectors, getPayments } from '@/lib/db/payment'
import ConfirmationForm from '@/components/iftar/ConfirmationForm'

const FormnTable = async () => {
  const [collectors, payments] = await Promise.all([
    getPaymentCollectors(),
    getPayments(),
  ])


  return (
    <>
      <section className='py-6 lg:py-14'>
        <div className="container">
          <h2 className='text-2xl'>Hi friend, please click the button below if you have made payment for iftar party.</h2>
          <ConfirmationForm collectors={collectors} createPayment={createPayment} />
        </div>
      </section>

      <section className="participant_section py-6 lg:py-14">
        <div className="container">
          <h2 className='text-2xl lg:text-3xl'>Our Participants:</h2>
          {payments && (<p className="mt-2">Total Number of Participants: {payments!.length}</p>)}
          

          <div className="w-full my-10">
            {payments && (
              <table className="w-full border-collapse">

              
                <thead className="hidden md:table-header-group bg-gray-100 dark:bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      SL:
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      College Roll:
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Paid To:
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Date
                    </th>
                  </tr>
                </thead>

                <tbody className="">

                {payments.map((payment, index) => (
                  <tr
                    key={payment.id}
                    className="block md:table-row border md:border-0 rounded-lg md:rounded-none mb-4 md:mb-0 p-4 md:p-0 bg-white dark:bg-gray-900"
                  >
                    
                    <td className="block md:table-cell py-2 md:px-6 md:py-4">
                      <span className="font-semibold md:hidden">SL: </span>
                      {index + 1}.
                    </td>

                    
                    <td className="block md:table-cell py-2 md:px-6 md:py-4">
                      <span className="font-semibold md:hidden">Name: </span>
                      {payment.name}
                    </td>

                    
                    <td className="block md:table-cell py-2 md:px-6 md:py-4">
                      <span className="font-semibold md:hidden">College Roll: </span>
                      {payment.collegeRoll}
                    </td>

                    
                    <td className="block md:table-cell py-2 md:px-6 md:py-4">
                      <span className="font-semibold md:hidden">Paid To: </span>
                      {payment.paidTo?.name ?? ""}
                    </td>

                    
                    <td className="block md:table-cell py-2 md:px-6 md:py-4">
                      <span className="font-semibold md:hidden">Status: </span>
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          payment.status === 'PENDING'
                            ? 'bg-yellow-100 text-yellow-800'
                            : payment.status === 'APPROVED'
                            ? 'bg-green-500 text-white'
                            : 'bg-red-300 text-red-800'
                        }`}
                      >
                        {payment.status}
                      </span>


                     
                    </td>

                    
                    <td className="block md:table-cell py-2 md:px-6 md:py-4">
                      <span className="font-semibold md:hidden">Date: </span>
                      {new Date(payment.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}



                </tbody>
                </table>
            )}

            
          </div>


          
        </div>
      </section>    
    </>
  )
}

export default FormnTable