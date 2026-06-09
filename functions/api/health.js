export async function onRequestGet() {
  return Response.json({
    ok: true,
    app: "FairPlay Research Logger",
    phase: "Step 1",
    message: "Cloudflare Pages Function is working",
    timestamp: new Date().toISOString(),
  });
}
