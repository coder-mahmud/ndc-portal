import IftarOptions from "@/components/dashboard/IftarOptions"
import Image from "next/image"
import { getMyPayments, updatePaymentStatus } from "@/lib/actions/PaymentAction"

const IftarPaymentPage = async () => {
  const paymentsData = await getMyPayments();
  // console.log("My payments:", paymentsData)
  const payments = paymentsData.payments;

  return (
    <>
      <div>
        
        <p>Here you will see the list of payments that was made to you. You can confirm the payment if received or reject if not received yet!</p>


      
        <p className="text-xl mt-4">Total Payments: {payments!.length}</p>
        <div className="w-full my-10">
          {payments!.length > 0  && (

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
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="">

              {payments!.map((payment, index) => (
                <tr
                  key={payment.id}
                  className="block md:table-row border md:border-0 rounded-lg md:rounded-none mb-4 md:mb-0 p-4 md:p-0 bg-white dark:bg-gray-900"
                >
                  
                  <td className="block md:table-cell py-2 md:px-6 md:py-4 text-gray-800 dark:text-gray-200">
                    <span className="font-semibold md:hidden">SL: </span>
                    {index + 1}.
                  </td>

                  
                  <td className="block md:table-cell py-2 md:px-6 md:py-4 text-gray-800 dark:text-gray-200">
                    <span className="font-semibold md:hidden">Name: </span>
                    {payment.name}
                  </td>

                  
                  <td className="block md:table-cell py-2 md:px-6 md:py-4 text-gray-800 dark:text-gray-200">
                    <span className="font-semibold md:hidden">College Roll: </span>
                    {payment.collegeRoll}
                  </td>

                  
                  <td className="block md:table-cell py-2 md:px-6 md:py-4 text-gray-800 dark:text-gray-200">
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

                  
                  <td className="block md:table-cell py-2 md:px-6 md:py-4 text-gray-800 dark:text-gray-200">
                    <span className="font-semibold md:hidden text-gray-700 dark:text-gray-300">
                      Date:
                    </span>
                    {new Date(payment.createdAt).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </td>

                  
                  <td className="relative block md:table-cell py-2 md:px-6 md:py-4 text-gray-800 dark:text-gray-200">
                    <IftarOptions paymentId={payment.id}  updatePaymentStatus={updatePaymentStatus} />
                  </td>
                </tr>
              ))}




                {/* <tr className="block md:table-row border md:border-0 rounded-lg md:rounded-none mb-4 md:mb-0 p-4 md:p-0 bg-white dark:bg-gray-900">

                  <td className="block md:table-cell py-2 md:px-6 md:py-4 text-gray-800 dark:text-gray-200">
                    <span className="font-semibold md:hidden">SL: </span>
                    01.
                  </td>
                  <td className="block md:table-cell py-2 md:px-6 md:py-4 text-gray-800 dark:text-gray-200">
                    <span className="font-semibold md:hidden">Name: </span>
                    John Smith
                  </td>

                  <td className="block md:table-cell py-2 md:px-6 md:py-4 text-gray-800 dark:text-gray-200">
                    <span className="font-semibold md:hidden">College Roll:: </span>
                    1036047
                  </td>

                  <td className="block md:table-cell py-2 md:px-6 md:py-4 text-gray-800 dark:text-gray-200">
                    <span className="font-semibold md:hidden">Status: </span>
                    Pending
                  </td>

                  <td className="block md:table-cell py-2 md:px-6 md:py-4 text-gray-800 dark:text-gray-200">
                    <span className="font-semibold md:hidden text-gray-700 dark:text-gray-300">
                    Date:
                    </span>
                    27 February
                  </td>
                  <td className="relative block md:table-cell py-2 md:px-6 md:py-4 text-gray-800 dark:text-gray-200">
                    <IftarOptions />
                  </td>

                </tr> */}





              </tbody>
            </table>
          )}

        </div>


      </div>
      
    </>
  )
}

export default IftarPaymentPage