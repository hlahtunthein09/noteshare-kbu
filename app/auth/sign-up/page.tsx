import { AuthForm } from "@/components/auth-form";
export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const params = await searchParams;
  return <AuthForm mode="register" error={params.error} next={params.next} />;
}
