import { put } from "@vercel/blob";
import { randomBytes } from "node:crypto";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: cors
  });
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "body ga valid" },
      { status: 400, headers: cors }
    );
  }

  const parts = body && body.parts;
  const secretHash = body && body.secretHash;
  let ttl = body && body.ttl;

  if (
    !Array.isArray(parts) ||
    parts.length < 2 ||
    parts.length > 12 ||
    parts.some(function (part) {
      return typeof part !== "string" ||
        part.length === 0;
    })
  ) {
    return Response.json(
      { error: "parts ga valid" },
      { status: 400, headers: cors }
    );
  }

  const total = parts.reduce(function (sum, part) {
    return sum + part.length;
  }, 0);

  if (total > 2000000) {
    return Response.json(
      { error: "vm kegedean" },
      { status: 400, headers: cors }
    );
  }

  if (
    !Number.isInteger(secretHash) ||
    secretHash < 0 ||
    secretHash > 4294967295
  ) {
    return Response.json(
      { error: "secret ga valid" },
      { status: 400, headers: cors }
    );
  }

  const permanent = body.permanent === true ||
    ttl === 0;

  if (!Number.isInteger(ttl)) {
    ttl = 1800;
  }

  ttl = Math.max(60, Math.min(3600, ttl));

  const id = randomBytes(16).toString("hex");
  const meta = {
    parts: parts.length,
    secretHash: secretHash,
    expires: permanent ? 0 : Date.now() + ttl * 1000,
    permanent: permanent
  };

  try {
    for (let i = 0; i < parts.length; i++) {
      await put(
        "builds/" + id + "/part-" + (i + 1) + ".txt",
        parts[i],
        {
          access: "private",
          addRandomSuffix: false,
          allowOverwrite: false,
          contentType: "text/plain"
        }
      );
    }

    await put(
      "builds/" + id + "/meta.json",
      JSON.stringify(meta),
      {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: false,
        contentType: "application/json"
      }
    );
  } catch (e) {
    return Response.json(
      {
        error: String(
          e && e.message ? e.message : e
        ).slice(0, 160)
      },
      { status: 500, headers: cors }
    );
  }

  return Response.json(
    { id: id, parts: parts.length },
    { headers: cors }
  );
}
