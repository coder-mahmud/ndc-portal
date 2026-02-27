import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "./lib/prisma";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt"
import Google from "next-auth/providers/google";

 

 
export const { auth, handlers, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  secret: process.env.AUTH_SECRET!,
  session: { 
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  },
  providers: [
    
    Google({
      clientId: process.env.AUTH_GOOGLE_CLIENT_ID!,
      clientSecret: process.env.AUTH_GOOGL_CLIENT_SECRET!,
      allowDangerousEmailAccountLinking: true,
    }),

    CredentialsProvider({
      name: "Credentials",
      credentials: {
        // username: { label: "Username", type: "text", placeholder: "jsmith" },
        email: { label: "Email", type: "email", placeholder: "Your email..." },
        password: { label: "Password", type: "password" }
      },

      async authorize(credentials) {
        if (!credentials) return null
      
        const email = credentials.email as string
        const password = credentials.password as string
      
        if (!email || !password) return null
      
        const user = await prisma.user.findUnique({
          where: { email },
        })
      
        if (!user || !user.password) {
          return null
        }
      
        const isValid = await bcrypt.compare(password, user.password!)
      
        if (!isValid) {
          return null
        }
      
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        }
      }
      
      
      // End authorize fn.

    })
  ],

  callbacks: {

    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        // `role` is added via module augmentation in `next-auth.d.ts`
        ;(token as any).role = (user as any).role
      }
      return token
    },

    async session({ session, token }) {
      if (session.user) {
        // `id` and `role` are added via module augmentation in `next-auth.d.ts`
        ;(session.user as any).id = token.id as string
        ;(session.user as any).role = (token as any).role as string | null | undefined
      }
      return session
    },

    async signIn({ user, account }) {
      if (account?.provider === "google") {
        const existing = await prisma.user.findUnique({
          where: { email: user.email! },
        })
  
        if (!existing) {
          // allow new user creation
          return true
        }
      }
  
      return true
    }





  },
  
  pages: {
    signIn: '/login',
  }

})