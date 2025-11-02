import AppLayout from "@/components/layout/app-layout";
import RBACGuard from "@/components/rbac-guard";

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <AppLayout>
            <RBACGuard allowedRoles={["user", "admin"]}>{children}</RBACGuard>
        </AppLayout>
    );
}
