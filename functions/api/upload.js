// Cloudflare Pages Function: POST /api/upload  ->  stores the image in R2 and returns { url }
// Needs: R2 binding named R2, env vars ADMIN_EMAIL, FIREBASE_API_KEY, R2_PUBLIC_URL (no trailing slash)
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json' } });
const TYPES = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' };

export async function onRequestPost({ request, env }) {
  try {
    const h = request.headers.get('Authorization') || '';
    const token = h.startsWith('Bearer ') ? h.slice(7) : '';
    if (!token) return json({ error: 'Login first' }, 401);

    // verify the Firebase ID token and read the account email
    const v = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${env.FIREBASE_API_KEY}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ idToken: token })
    });
    if (!v.ok) return json({ error: 'Invalid login' }, 401);
    const user = ((await v.json()).users || [])[0];
    if (!user || String(user.email || '').toLowerCase() !== String(env.ADMIN_EMAIL || '').toLowerCase()) return json({ error: 'Not allowed' }, 403);

    const type = (request.headers.get('Content-Type') || '').split(';')[0];
    const ext = TYPES[type];
    if (!ext) return json({ error: 'Only webp, jpeg or png images' }, 415);
    const body = await request.arrayBuffer();
    if (!body.byteLength || body.byteLength > 2 * 1024 * 1024) return json({ error: 'Image must be under 2 MB' }, 413);

    const key = `cars/${crypto.randomUUID()}.${ext}`;
    await env.R2.put(key, body, { httpMetadata: { contentType: type, cacheControl: 'public, max-age=31536000, immutable' } });
    return json({ url: `${String(env.R2_PUBLIC_URL).replace(/\/$/, '')}/${key}` });
  } catch (e) {
    return json({ error: 'Upload failed' }, 500);
  }
}
