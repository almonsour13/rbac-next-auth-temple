"use client";

import { useRouter } from "next/navigation";

export default function Unauthorized() {
    const router = useRouter();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-center">
            <h1 className="text-3xl font-bold text-red-500 mb-4">
                403 – Unauthorized
            </h1>
            <p className="text-gray-600 mb-6">
                You don’t have permission to access this page.
            </p>

            <div className="flex gap-3">
                <button
                    onClick={() => router.back()}
                    className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                >
                    Go Back
                </button>
                <button
                    onClick={() => router.push("/")}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Go Home
                </button>
            </div>
        </div>
    );
}
