import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import dbConnect from "@/lib/db";
import User from "@/models/user";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "example@example.com" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required");
        }

        await dbConnect(); // connect to MongoDB

        const user = await User.findOne({ email: credentials.email });
        if (!user) throw new Error("No user found");

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) throw new Error("Invalid password");

        // Return safe user object
        return { id: user._id.toString(), email: user.email };
      },
    }),
  ],
  session: { strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
   },
   secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/auth/signin", // optional custom login page
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user)  {token.user = user;
        token.id=user.id
      }
      return token;
    },
    async session({ session, token }) {
    if(session.user){
        session.user.id=token.id as string
    }
      return session;
    },
  },
};

