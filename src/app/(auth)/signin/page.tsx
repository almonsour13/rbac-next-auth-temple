"use client";

import { roleValue } from "@/constant";
import { getServerSession } from "next-auth";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Page() {
    const router = useRouter();
    const [form, setForm] = useState({
        email: "admin@gmail.com",
        password: "admin123",
    });

    const handleInputChange = (name: string, value: string) => {
        setForm((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    };
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!form.email || !form.password) return;
        const res = await signIn("credentials", {
            email: form.email,
            password: form.password,
            redirect: true,
            callbackUrl: "/home",

        });
    };
    return (
        <div className="">
            <form onSubmit={handleSubmit}>
                <input
                    placeholder="email"
                    name="email"
                    value={form.email}
                    onChange={(e) =>
                        handleInputChange(e.target.name, e.target.value)
                    }
                />
                <input
                    placeholder="password"
                    name="password"
                    value={form.password}
                    onChange={(e) =>
                        handleInputChange(e.target.name, e.target.value)
                    }
                />
                <button type="submit">submit</button>
            </form>
        </div>
    );
}
