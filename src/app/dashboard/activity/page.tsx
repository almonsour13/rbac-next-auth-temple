import RBACGuard from "@/components/rbac-guard";

export default function Page(){
    return (
       <RBACGuard allowedRoles={["admin"]}>
         <div className="">
           Activity
        </div>
       </RBACGuard>
    )

}