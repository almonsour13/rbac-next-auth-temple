// [...nextauth].ts
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials){
                if (!credentials?.email || !credentials.password) return null;

               const users = [
                { id: 1, name: "Admin", email: "admin@gmail.com", password: "admin", role: 1 },
                { id: 2, name: "User", email: "user@gmail.com", password: "user", role: 2 },
                ];

                const user = users.find(u => u.email === credentials?.email && u.password === credentials?.password); 
                 if (!user) throw new Error("User not found");
                 return {
                    id: user.id.toString(),
                    name: user.name,
                    email: user.email,
                    role: user.role
                 };
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) token.role = user.role; // Add role to JWT
            return token;
        },
        async session({ session, token }) {
            if (token) session.user.role = token.role as number; // Pass role to session
            return session;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };