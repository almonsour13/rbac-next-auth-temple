"use client";

import { useSession } from "next-auth/react";
import { ReactNode } from "react";
import AccessDenied from "../access-deniend";

interface ProtectedLayoutProps {
    children: ReactNode;
}

export default function ProtectedLayout({ children }: ProtectedLayoutProps) {
    const { data: session, status } = useSession();

    if (status === "loading") {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-gray-500">Loading...</p>
            </div>
        );
    }

    if (!session) {
        return <AccessDenied />;
    }

    return <>{children}</>;
}
