import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

// 1. Export the options object separately
export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      async authorize(credentials) {
        try {
          const res = await axios.post(
            "http://localhost:5000/api/auth/login",
            credentials
          );
          if (res.data) return res.data;
          return null;
        } catch (e) {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.accessToken = user.token; // Ensure this matches backend response
      }
      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role;
      session.user.accessToken = token.accessToken;
      return session;
    },
  },
  pages: { signIn: "/login" },
};

// 2. Export default NextAuth using those options
export default NextAuth(authOptions);
