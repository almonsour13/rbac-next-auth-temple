"use client";

import { useRouter } from "next/navigation";

export default function NotFound() {
    const router = useRouter();
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center">
            <h1 className="text-4xl font-bold text-red-600 mb-4">
                404 – Not Found
            </h1>
            <p className="text-gray-600">
                The page you’re looking for doesn’t exist or you don’t have
                access.
            </p>
            <button
                onClick={() => {
                    router.back();
                }}
            >
                go back
            </button>
        </div>
    );
}
