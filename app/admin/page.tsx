import { redirect } from "next/navigation";

/** /admin itself has no page: go to the dashboard (the proxy sends signed-out visitors to /admin/login first). */
export default function AdminIndex() {
  redirect("/admin/dashboard");
}
