import { readFile } from "node:fs/promises";
import path from "node:path";
import { getAdminSession } from "@/lib/cms/auth";
import { getBrandDoc } from "@/lib/cms/brand";

/**
 * Serves a brand document to signed-in admins only.
 * Add ?download=1 to save it as a file instead of viewing it.
 */
export async function GET(request: Request, ctx: { params: Promise<{ doc: string }> }) {
  const doc = getBrandDoc((await ctx.params).doc);
  if (!doc) return new Response("Not found", { status: 404 });

  const session = await getAdminSession();
  if (!session) return new Response("Sign in at /admin/login", { status: 401 });
  if (!session.isAdmin) return new Response("Admin access required", { status: 403 });

  const html = await readFile(path.join(process.cwd(), "content", "brand", doc.file), "utf8");
  const download = new URL(request.url).searchParams.has("download");

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Frame-Options": "SAMEORIGIN",
      "X-Robots-Tag": "noindex",
      ...(download && {
        "Content-Disposition": `attachment; filename="surface-company-${doc.file}"`,
      }),
    },
  });
}
