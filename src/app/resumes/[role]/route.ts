import { approvedResume } from "@/content/documents";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ role: string }> },
) {
  const doc = approvedResume((await params).role);
  if (!doc) return new Response(null, { status: 404 });
  const disposition = new URL(request.url).searchParams.has("download")
    ? "attachment"
    : "inline";
  return new Response(new Uint8Array(doc.bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": disposition + '; filename="' + doc.filename + '"',
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
