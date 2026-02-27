// lib/db/payment.ts
import { prisma } from '@/lib/prisma'

export async function getPaymentCollectors() {
  return prisma.user.findMany({
    where: { role: 'payment_collector' },
    select: {
      id: true,
      name: true,
    },
  })
}

export async function getPayments() {
  return prisma.payment.findMany({
    select: {
      id: true,
      name: true,
      collegeRoll: true,
      status: true,
      createdAt:true,
      paidTo: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
}