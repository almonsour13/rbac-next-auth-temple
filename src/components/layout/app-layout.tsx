"use client";

import { useSession } from "next-auth/react";
import AppSidebar from "./app-sidebar";
import ProtectedLayout from "./protected-layout";
import { roleValue } from "@/constant";
import AdminSidebar from "./admin-sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession();

    const role = session && session.user.role && roleValue[session.user.role];

    const SidebarLoading = () => {
        return (
            <aside className="w-64 border-r min-h-screen p-4 flex flex-col justify-between">
                <p className="text-gray-500">Loading...</p>
            </aside>
        );
    };
    const Sidebar = () => {
        return status === "loading" ? (
            <SidebarLoading />
        ) : role === "admin" ? (
            <AdminSidebar />
        ) : (
            <AppSidebar />
        );
    };
    return (
        <ProtectedLayout>
            <div className="flex">
                <AppSidebar />
                <div className="">{children}</div>
            </div>
        </ProtectedLayout>
    );
}
