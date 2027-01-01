import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/supabase/auth";

export default async function DashboardLayout({ children }: LayoutProps<"/admin">) {
  const admin = await requireAdmin();

  return (
    <div className="flex min-h-screen flex-col bg-sand lg:flex-row">
      <AdminNav email={admin.email} />
      <div className="flex-1 px-5 py-8 lg:px-10 lg:py-10">{children}</div>
    </div>
  );
}
