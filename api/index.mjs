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
  ".mp4": "video/mp4",
  ".ttf": "font/ttf",
};

async function staticAsset(pathname) {
  const relative = pathname.replace(/^\/+/, "");
  const candidate = normalize(join(root, relative));
  if (!candidate.startsWith(root)) return null;
  try {
    const body = await readFile(candidate);
    return new Response(body, {
      headers: {
        "cache-control": "public, max-age=31536000, immutable",
        "content-type": contentTypes[extname(candidate).toLowerCase()] ?? "application/octet-stream",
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
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    console.error("Unsloppy runtime error", error);
    res.statusCode = 500;
    res.setHeader("content-type", "text/plain; charset=utf-8");
    res.end("Unsloppy runtime error");
  }
}
