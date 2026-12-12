import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import { collections } from "@/lib/cms/schema";
import { NavLink } from "./NavLink";

/** Admin shell: sidebar with every content type. Auth is checked per page. */
export default function DashboardLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] min-h-dvh">
      <aside className="border-b lg:border-b-0 lg:border-r border-stone-300 bg-stone-950 text-stone-300 lg:sticky lg:top-0 lg:h-dvh flex flex-col">
        <div className="p-5 border-b border-stone-800">
          <Link href="/admin" className="block text-sm font-bold uppercase tracking-[0.14em] text-stone-100">
            Website admin
          </Link>
          <Link href="/" target="_blank" className="mt-1 block text-xs text-stone-400 hover:text-hazard">
            View site ↗
          </Link>
        </div>
        <nav aria-label="Content" className="flex-1 overflow-y-auto p-3">
          <ul className="flex lg:flex-col gap-1 overflow-x-auto">
            {collections.map((c) => (
              <li key={c.key}>
                <NavLink href={`/admin/${c.key}`}>{c.label}</NavLink>
              </li>
            ))}
            <li className="lg:mt-3 lg:border-t lg:border-stone-800 lg:pt-3">
              <NavLink href="/admin/brand">Brand &amp; stationery</NavLink>
            </li>
          </ul>
        </nav>
        <form action={signOut} className="p-3 border-t border-stone-800">
          <button
            type="submit"
            className="w-full rounded-lg px-3 py-2 text-left text-sm text-stone-400 hover:bg-stone-800 hover:text-stone-100"
          >
            Sign out
          </button>
        </form>
      </aside>
      <div className="min-w-0 p-6 md:p-10">{children}</div>
    </div>
  );
}
