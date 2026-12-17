import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdminGate, AdminLoading } from "@/app/admin/_components/AdminGate";
import { ItemControls } from "@/app/admin/_components/ItemControls";
import { ItemForm, NewItemForm } from "@/app/admin/_components/ItemForm";
import type { AdminSession } from "@/lib/cms/auth";
import { collections, getCollection, type Collection } from "@/lib/cms/schema";

export function generateStaticParams() {
  return collections.map((c) => ({ collection: c.key }));
}

export default function CollectionPage({ params }: PageProps<"/admin/[collection]">) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <CollectionEditor params={params} />
    </Suspense>
  );
}

async function CollectionEditor({ params }: { params: PageProps<"/admin/[collection]">["params"] }) {
  const collection = getCollection((await params).collection);
  if (!collection) notFound();

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">{collection.label}</h1>
      <p className="mt-2 text-stone-600">{collection.description}</p>
      <div className="mt-8 max-w-3xl">
        <AdminGate>{(session) => <Items collection={collection} session={session} />}</AdminGate>
      </div>
    </>
  );
}

// Only plain data (no functions) may cross into the client form component.
const formSchema = ({ key, fields }: Collection) => ({ key, fields });

async function Items({ collection, session }: { collection: Collection; session: AdminSession }) {
  if (collection.singleton) {
    const { data, error } = await session.supabase
      .from(collection.table)
      .select("*")
      .eq("id", 1)
      .maybeSingle();
    if (error) return <LoadError message={error.message} />;

    return (
      <div className="rounded-2xl border border-stone-300 bg-white p-6">
        <ItemForm collection={formSchema(collection)} item={data ?? undefined} />
      </div>
    );
  }

  const { data: rows, error } = await session.supabase
    .from(collection.table)
    .select("*")
    .order("sort_order")
    .order("id");
  if (error) return <LoadError message={error.message} />;

  const singular = collection.itemLabel ?? "item";

  return (
    <div className="space-y-3">
      {rows.length === 0 && <p className="text-sm text-stone-500">Nothing here yet.</p>}

      {rows.map((row, i) => {
        const title = String(row[collection.titleField] || "Untitled");
        return (
          <details
            key={row.id}
            className="group rounded-2xl border border-stone-300 bg-white open:border-stone-900"
          >
            <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4">
              <span
                aria-hidden="true"
                className="text-stone-400 transition-transform group-open:rotate-90"
              >
                ▸
              </span>
              <span className="min-w-0 flex-1 truncate font-medium">{title}</span>
              {collection.visibleField && (
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    row[collection.visibleField] === false
                      ? "bg-stone-200 text-stone-600"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {row[collection.visibleField] === false ? "Hidden" : "Shown"}
                </span>
              )}
              {!collection.fixed && (
                <ItemControls
                  collectionKey={collection.key}
                  id={Number(row.id)}
                  title={title}
                  isFirst={i === 0}
                  isLast={i === rows.length - 1}
                />
              )}
            </summary>
            <div className="border-t border-stone-200 p-5">
              <ItemForm collection={formSchema(collection)} item={row} />
            </div>
          </details>
        );
      })}

      {!collection.fixed && (
        <details className="rounded-2xl border border-dashed border-stone-400 bg-stone-50 open:bg-white">
          <summary className="cursor-pointer list-none px-5 py-4 font-semibold">+ Add {singular}</summary>
          <div className="border-t border-stone-200 p-5">
            <NewItemForm collection={formSchema(collection)} label={singular} />
          </div>
        </details>
      )}
    </div>
  );
}

function LoadError({ message }: { message: string }) {
  return (
    <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
      Could not load this content: {message}. Has the migration in supabase/migrations been run?
    </p>
  );
}
