import { readOriginal, OriginalAccessError } from "@/lib/documents/original";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const headers = { "Cache-Control": "private, no-store, max-age=0", "X-Content-Type-Options": "nosniff", "Vary": "Cookie, Authorization" };
  try {
    const { id } = await params;
    const original = await readOriginal(id);
    const preview = new URL(request.url).searchParams.get("preview") === "1";
    if (preview && original.fileType !== "pdf") return Response.json({ error: "Word and Excel originals are download only." }, { status: 415, headers });
    const fallbackName = original.filename.replace(/[^\x20-\x7e]/g, "_");
    const encodedName = encodeURIComponent(original.filename).replace(/['()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
    return new Response(original.bytes, { headers: {
      ...headers, "Content-Type": original.bytes.type, "Content-Length": String(original.bytes.size),
      "Content-Disposition": `${preview ? "inline" : "attachment"}; filename="${fallbackName}"; filename*=UTF-8''${encodedName}`,
    } });
  } catch (error) {
    return Response.json({ error: error instanceof OriginalAccessError ? error.message : "Could not retrieve this original. Try again." }, { status: error instanceof OriginalAccessError ? error.status : 503, headers });
  }
}
