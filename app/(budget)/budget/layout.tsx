import "./tailwind.css";
import DashboardShell from '@/components/budget/DashboardShell';
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const firstName = user?.user_metadata?.first_name || "Guest";
  const lastName = user?.user_metadata?.last_name || "Guest";
  const firstInitial = firstName ? firstName[0].toUpperCase() : "";
  const lastInitial = lastName ? lastName[0].toUpperCase() : "";

  return (
     <html lang="en">
       <body className="bg-slate-50 text-slate-900 antialiased">
        <DashboardShell
          user={user}
          firstName={firstName}
          lastName={lastName}
          firstInitial={firstInitial}
          lastInitial={lastInitial}
        >
          {children}
        </DashboardShell>
      </body>
    </html>
  );
}
