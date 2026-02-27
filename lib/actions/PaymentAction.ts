'use server'

import { prisma } from '@/lib/prisma'
import { auth } from '@/auth'
import { revalidatePath } from 'next/cache'
import { Payment } from '@/prisma/generated/prisma/client'


export interface PaymentInput {
  name: string
  collegeRoll: string
  paidTo: string
}

export type CreatePaymentResponse =  { success: true; payment: Payment }  | { success: false; message: string }

export async function createPayment(data: PaymentInput) : Promise<CreatePaymentResponse>  {
  try {

    const payment = await prisma.payment.create({
      data: {
        name: data.name,
        collegeRoll: data.collegeRoll,
        status: 'PENDING',
        paidTo: {
          connect: {
            id: data.paidTo,
          },
        },
      },
    })

    revalidatePath('/iftar')

    return { success: true, payment }
  } catch (error) {
    console.error(error)
    return { success: false, message: 'Failed to create payment' }
  }
}



export async function getPaymentCollectors() {
  try {
    const collectors = await prisma.user.findMany({
      where: { role: 'payment_collector' },
      select: {
        id: true,
        name: true,
      },
    })

    return collectors
  } catch (error) {
    console.error(error)
    return []
  }
}


export async function getPayments(){
  try {
    const payments = await prisma.payment.findMany({
      include: {
        paidTo: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    })
    // console.log("Payments:", payments)
    return {success:true, payments}
  } catch (error:any) {
    console.log("error:",error)
    return {success:false, message:error?.message}
  }
}


export async function getMyPayments()  {

  try {
    const session = await auth()

    if (!session?.user?.email) {
      throw new Error('Unauthorized')
    }
  
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })
  
    if (!user) {
      throw new Error('User not found')
    }
  
    if (user.role !== 'payment_collector') {
      throw new Error('Access denied: Not a payment collector')
    }
  
    const myPayments = await prisma.payment.findMany({
      where: {
        paidToId: user.id
      }
    })

    return {success:true, payments: myPayments}

  } catch (error) {
    
    console.log("error:",error)
    if (error instanceof Error) {
      return { success: false, message: error.message }
    }
  
    return { success: false, message: "Something went wrong" }  
  }

}

export type UpdatePaymentResponse =
  | { success: true }
  | { success: false; message: string }


export async function updatePaymentStatus(
  paymentId: string,
  status: 'APPROVED' | 'CANCELLED'
): Promise<UpdatePaymentResponse> {
  try {
    await prisma.payment.update({
      where: { id: paymentId },
      data: { status },
    })

    revalidatePath('/iftar')

    return { success: true }
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error.message }
    }
    return { success: false, message: 'Failed to update payment' }
  }
}