import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getAdminSession, type AdminSession } from "@/lib/cms/auth";
import { isSupabaseConfigured } from "@/lib/supabase/env";

/**
 * Renders `children(session)` only for a signed-in admin. Reads the auth
 * cookies, so it must sit inside a <Suspense> boundary.
 */
export async function AdminGate({
  children,
}: {
  children: (session: AdminSession) => ReactNode | Promise<ReactNode>;
}) {
  if (!isSupabaseConfigured) {
    return (
      <Notice title="Supabase is not configured">
        Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>{" "}
        in <code>.env.local</code>, then restart the server. See the README for the full setup.
      </Notice>
    );
  }

  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  if (!session.isAdmin) {
    return (
      <Notice title="No admin access">
        You&apos;re signed in as <strong>{session.email}</strong>, but this account isn&apos;t an
        admin yet. In the Supabase SQL editor, run:
        <pre className="mt-3 overflow-x-auto rounded-lg bg-stone-950 p-4 text-xs text-stone-100">
          {`insert into public.admins (user_id)\nselect id from auth.users where email = '${session.email}';`}
        </pre>
      </Notice>
    );
  }

  return children(session);
}

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="max-w-2xl rounded-2xl border border-stone-300 bg-white p-8">
      <h1 className="text-xl font-bold">{title}</h1>
      <div className="mt-3 text-sm leading-relaxed text-stone-600">{children}</div>
    </div>
  );
}

export function AdminLoading() {
  return <p className="text-sm text-stone-500">Loading…</p>;
}
