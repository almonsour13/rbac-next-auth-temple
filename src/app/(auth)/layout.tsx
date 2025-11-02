"use client";

import AuthGuard from "@/components/auth-guard";
import { useSession } from "next-auth/react";

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <AuthGuard>{children}</AuthGuard>
        </>
    );
}
