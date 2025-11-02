"use client";

import { roleValue } from "@/constant";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AppSidebar() {
    const { data: session, status } = useSession();

    const role = session?.user?.role ? roleValue[session.user.role] : null;

    const menu = [
        {
            title: "Home",
            url: "/home",
            roles: ["user", "admin"],
        },
        {
            title: "Dashboard",
            url: "/dashboard",
            roles: ["user", "admin"],
        },
        {
            title: "Events",
            url: "/event",
            roles: ["user", "admin"],
        },
        {
            title: "Attendance",
            url: "/attendance",
            roles: ["user", "admin"],
        },
        {
            title: "users",
            url: "/user",
            roles: ["admin"],
        },
        {
            title: "Settings",
            url: "/setting",
            roles: ["user"],
        },
    ];
    const visibleItems = menu.filter((item) => {
        // Check role access
        if (item.roles && item.roles.some((rle) => rle === role)) {
            return true;
        }

        return false;
    });

    return (
        <aside className="w-64 border-r min-h-screen p-4 flex flex-col justify-between">
            <div>
                <h2 className="text-xl font-bold mb-6">Dashboard {role}</h2>

                {/* 🔹 Common Links */}
                <nav className="space-y-2">
                    {visibleItems.map((item, index) => (
                        <Link
                            key={index}
                            href={item.url}
                            className="block hover:underline"
                        >
                            {item.title}
                        </Link>
                    ))}
                </nav>
            </div>

            <button
                onClick={() => signOut({ callbackUrl: "/signin" })}
                className="mt-8 px-4 py-2 text-sm bg-red-500 text-white rounded hover:bg-red-600"
            >
                Sign out
            </button>
        </aside>
    );
}
