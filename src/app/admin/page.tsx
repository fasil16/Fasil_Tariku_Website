import type { Metadata } from "next";
import AdminComposer from "@/components/sections/AdminComposer";

export const metadata: Metadata = {
  title: "Admin Composer",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminComposer />;
}
