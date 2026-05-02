import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import AdminDashboard from "./AdminDashboard";

export const metadata = { title: "Admin — Bartow Awards & Trophies" };

export default async function AdminPage() {
  const cookieStore = await cookies();
  if (cookieStore.get("admin_auth")?.value !== "1") {
    redirect("/admin/login");
  }
  return <AdminDashboard />;
}
