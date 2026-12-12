import { Suspense } from "react";
import { AdminGate, AdminLoading } from "@/app/admin/_components/AdminGate";
import { ghostButtonClass } from "@/app/admin/_components/styles";
import { brandDocs } from "@/lib/cms/brand";

export default function BrandPage() {
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">Brand &amp; stationery</h1>
      <p className="mt-2 text-stone-600">
        The brand guidelines and corporate stationery templates. Open a document full size to print
        it or copy email signatures and templates.
      </p>
      <Suspense fallback={<AdminLoading />}>
        <AdminGate>
          {() => (
            <div className="mt-8 grid gap-8">
              {brandDocs.map((doc) => {
                const href = `/admin/brand/${doc.slug}`;
                return (
                  <section key={doc.slug} className="rounded-2xl border border-stone-300 bg-white">
                    <div className="flex flex-wrap items-start justify-between gap-4 p-5">
                      <div className="max-w-2xl">
                        <h2 className="text-lg font-semibold">{doc.title}</h2>
                        <p className="mt-1 text-sm text-stone-600">{doc.description}</p>
                      </div>
                      <div className="flex gap-2">
                        <a href={href} target="_blank" rel="noopener" className={ghostButtonClass}>
                          Open full size ↗
                        </a>
                        <a href={`${href}?download=1`} className={ghostButtonClass}>
                          Download
                        </a>
                      </div>
                    </div>
                    <iframe
                      src={href}
                      title={doc.title}
                      loading="lazy"
                      className="block h-[70vh] w-full rounded-b-2xl border-t border-stone-200"
                    />
                  </section>
                );
              })}
            </div>
          )}
        </AdminGate>
      </Suspense>
    </>
  );
}
