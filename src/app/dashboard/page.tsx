"use client";

import AdminDashboard from "@/components/pages/admin-dashboard";
import UserDashboard from "@/components/pages/user-dashboard";
import RoleBasedRender from "@/components/role-based-render";

export default function Page() {
    return (
        <RoleBasedRender
            roleComponents={{
                admin: <AdminDashboard />,
                user: <UserDashboard />,
            }}
        />
    );
}
