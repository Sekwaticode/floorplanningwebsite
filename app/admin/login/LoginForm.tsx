"use client";

import { useActionState } from "react";
import { signIn } from "@/app/admin/actions";
import { buttonClass, inputClass, labelClass } from "@/app/admin/_components/styles";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(signIn, null);

  return (
    <form action={formAction} className="mt-6 grid gap-4">
      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="password" className={labelClass}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClass}
        />
      </div>
      {state && !state.ok && (
        <p role="alert" className="text-sm text-red-600">
          {state.message}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${buttonClass} mt-2`}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
