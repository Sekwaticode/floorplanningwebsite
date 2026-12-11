import Link from "next/link";
import { Suspense } from "react";
import { AdminGate, AdminLoading } from "@/app/admin/_components/AdminGate";
import { collections } from "@/lib/cms/schema";

export default function AdminHome() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Website content</h1>
      <p className="mt-2 text-stone-600">
        Choose what to edit. Changes go live on the website as soon as you save.
      </p>
      <Suspense fallback={<AdminLoading />}>
        <AdminGate>
          {(session) => (
            <>
              <p className="mt-1 text-xs text-stone-500">Signed in as {session.email}</p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {collections.map((c) => (
                  <li key={c.key}>
                    <Link
                      href={`/admin/${c.key}`}
                      className="block h-full rounded-2xl border border-stone-300 bg-white p-5 transition-colors hover:border-stone-900"
                    >
                      <h2 className="font-semibold">{c.label}</h2>
                      <p className="mt-1 text-sm text-stone-600">{c.description}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </AdminGate>
      </Suspense>
    </>
  );
}
