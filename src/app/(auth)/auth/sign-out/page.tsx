import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function SignOutPage() {
  try {
    await auth.api.signOut({ headers: await headers() })
  } finally {
    redirect("/auth/sign-in")
  }
}
