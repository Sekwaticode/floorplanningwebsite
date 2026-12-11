import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl border border-stone-300 bg-white p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">Website admin</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Sign in</h1>
        <LoginForm />
      </div>
    </div>
  );
}
