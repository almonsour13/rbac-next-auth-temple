import "next-auth";
import { DefaultUser } from "next-auth"; // Add this import
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
    interface Session {
        user: {
            id: string;
            name?: string | null;
            email?: string | null;
            image?: string | null;
            role?: number | null;
        };
    }

    interface User extends DefaultUser {
        id: string;
        role?: number | null;
    }
}
