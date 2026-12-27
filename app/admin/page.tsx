import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };

export default async function Page() {
  if (await getServerSession(authOptions)) redirect("/admin/dashboard");
  return <LoginForm />;
}
