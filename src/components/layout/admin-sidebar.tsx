import { signOut } from "next-auth/react";

export default function AdminSidebar() {
    return (
        <aside className="w-64 border-r min-h-screen p-4 flex flex-col justify-between">
            <div>
                <h2 className="text-xl font-bold mb-6">Dashboard (Admin)</h2>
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
