import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import AdminDashboard from "./AdminDashboard";
import { business } from "@/config/business";

export const metadata = { title: `Admin — ${business.name}` };

export default async function AdminPage() {
  const cookieStore = await cookies();
  if (cookieStore.get("admin_auth")?.value !== "1") {
    redirect("/admin/login");
  }
  return <AdminDashboard />;
}
