import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  return (
    <>
      <section className="mt-32 py-14">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-7 items-start gap-8">

            <div className="lg:col-span-2 bg-gray-800 p-4 h-full min-h-auto lg:min-h-[300]">
              <ul className="flex flex-row flex-wrap lg:flex-col gap-2">
                <li className="pr-2 border-r lg:border-r-0 ">
                  <Link href="/dashboard">Dashboard</Link>
                </li>
                {session?.user?.role === 'payment_collector' && (
                  <li className="">
                    <Link href="/dashboard/iftar-payments">Iftar paid to me</Link>
                  </li>
                )}
                
              </ul>
            </div>

            <div className="lg:col-span-5">
              <h1 className='text-2xl mb-2'>Welcome {session.user!.name}!</h1>
              {children}
            </div>
           

          </div>


        </div>



      </section>  
    </>
  )
}