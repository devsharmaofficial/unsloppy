import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../dist/client/", import.meta.url));
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".ttf": "font/ttf",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
};

const mutableExtensions = new Set([".html", ".txt", ".xml", ".webmanifest"]);

const securityHeaders = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "SAMEORIGIN",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "content-security-policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; media-src 'self' blob:; connect-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self' https://accounts.google.com",
};

function applySecurityHeaders(res) {
  for (const [key, value] of Object.entries(securityHeaders)) {
    if (!res.getHeader(key)) {
      res.setHeader(key, value);
    }
  }
}

async function staticAsset(pathname) {
  const relative = pathname.replace(/^\/+/, "");
  const candidate = normalize(join(root, relative));
  if (!candidate.startsWith(root)) return null;
  try {
    const body = await readFile(candidate);
    const ext = extname(candidate).toLowerCase();
    return new Response(body, {
      headers: {
        "cache-control": mutableExtensions.has(ext)
          ? "public, max-age=3600"
          : "public, max-age=31536000, immutable",
        "content-type": contentTypes[ext] ?? "application/octet-stream",
      },
    });
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  try {
    const { default: worker } = await import("../dist/server/index.js");
    const url = new URL(req.url, `https://${req.headers.host ?? "unsloppy.vercel.app"}`);
    const asset = await staticAsset(url.pathname);
    if (asset) {
      res.statusCode = asset.status;
      asset.headers.forEach((value, key) => res.setHeader(key, value));
      applySecurityHeaders(res);
      res.end(Buffer.from(await asset.arrayBuffer()));
      return;
    }

    const request = new Request(url, {
      method: req.method,
      headers: req.headers,
      body: ["GET", "HEAD"].includes(req.method) ? undefined : req,
      duplex: "half",
    });
    const env = { ASSETS: { fetch: (assetRequest) => staticAsset(new URL(assetRequest.url).pathname) } };
    const response = await worker.fetch(request, env, { waitUntil() {} });
    res.statusCode = response.status;
    response.headers.forEach((value, key) => res.setHeader(key, value));
    applySecurityHeaders(res);
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    console.error("Unsloppy runtime error", error);
    res.statusCode = 500;
    res.setHeader("content-type", "text/plain; charset=utf-8");
    res.end("Unsloppy runtime error");
  }
}
