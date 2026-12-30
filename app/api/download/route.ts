import { createReadStream, statSync } from "fs";
import path from "path";
import { Readable } from "stream";
import { NextRequest, NextResponse } from "next/server";
import { verifyDownloadToken } from "@/lib/download-token";
import { assetUrl, DOWNLOADS } from "@/lib/downloads";
import { getProductBySlug } from "@/lib/products";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

async function resolvePrivateGithubAsset(fileName: string): Promise<string | null> {
  const token = process.env.GITHUB_RELEASES_TOKEN;
  if (!token) return null;
  const repo = process.env.PRIVATE_RELEASE_REPO || "AkshatNaruka/iOS-Tools";
  const tag = process.env.PRIVATE_RELEASE_TAG || "paid-v3.3.0";
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const releaseRes = await fetch(`https://api.github.com/repos/${repo}/releases/tags/${tag}`, {
    headers,
    cache: "no-store",
  });
  if (!releaseRes.ok) return null;
  const release = (await releaseRes.json()) as { assets?: Array<{ name: string; url: string }> };
  const asset = release.assets?.find((a) => a.name === fileName);
  if (!asset) return null;

  const assetRes = await fetch(asset.url, {
    headers: { ...headers, Accept: "application/octet-stream" },
    redirect: "manual",
    cache: "no-store",
  });
  return assetRes.headers.get("location");
}

/**
 * Signed download route for one-time purchase apps and bundles.
 * Requires a valid HMAC-SHA256 token issued after payment.
 */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  const claims = verifyDownloadToken(token);
  if (!claims) {
    return NextResponse.json(
      { error: "This download link is invalid or has expired. Visit /support#lost-key to get a fresh link." },
      { status: 401, headers: NO_STORE }
    );
  }

  const product = getProductBySlug(claims.slug);
  if (!product || product.draft) {
    return NextResponse.json({ error: "Product not available." }, { status: 404, headers: NO_STORE });
  }

  const askedApp = req.nextUrl.searchParams.get("app")?.trim().toLowerCase();
  let targetSlug: string;
  if (askedApp) {
    if (!product.includes?.includes(askedApp)) {
      return NextResponse.json({ error: "This token does not cover that app." }, { status: 403, headers: NO_STORE });
    }
    targetSlug = askedApp;
  } else if (product.includes) {
    return NextResponse.json({ error: "Specify which app from the set to download with ?app=." }, { status: 400, headers: NO_STORE });
  } else {
    targetSlug = product.slug;
  }

  const zip = DOWNLOADS[targetSlug]?.zip;
  if (!zip) {
    return NextResponse.json({ error: "Archive not found." }, { status: 404, headers: NO_STORE });
  }

  // 1. Local private releases directory (used in local QA and self-hosted mounts).
  const localDir = process.env.TREXOO_PRIVATE_RELEASES_DIR;
  if (localDir) {
    const resolvedDir = path.resolve(localDir);
    const fullPath = path.resolve(resolvedDir, zip.file);
    if (fullPath.startsWith(resolvedDir + path.sep)) {
      try {
        const stat = statSync(fullPath);
        if (stat.isFile()) {
          const stream = Readable.toWeb(createReadStream(fullPath)) as ReadableStream;
          return new NextResponse(stream, {
            status: 200,
            headers: {
              ...NO_STORE,
              "Content-Type": "application/zip",
              "Content-Disposition": `attachment; filename="${zip.file}"`,
              "Content-Length": String(stat.size),
            },
          });
        }
      } catch {
        // Fall through to configured remote stores.
      }
    }
  }

  // 2. Supabase private storage bucket ("paid-releases").
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { data, error } = await supabase.storage.from("paid-releases").createSignedUrl(zip.file, 900);
      if (!error && data?.signedUrl) {
        return NextResponse.redirect(data.signedUrl, { status: 302, headers: NO_STORE });
      }
    }
  }

  // 3. Private GitHub release asset redirect.
  try {
    const githubUrl = await resolvePrivateGithubAsset(zip.file);
    if (githubUrl) {
      return NextResponse.redirect(githubUrl, { status: 302, headers: NO_STORE });
    }
  } catch (error) {
    console.error("[download] Private GitHub lookup failed:", error);
  }

  // 4. Temporary fallback to public release asset while private hosting is configured.
  return NextResponse.redirect(assetUrl(zip.file), { status: 302, headers: NO_STORE });
}
