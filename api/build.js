import { del, get, put } from "@vercel/blob";
import { randomBytes, randomInt } from "node:crypto";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

const maxParts = 128;
const maxPartSize = 260000;
const maxTotalSize = 30720000;

function errorJson(message, status) {
  return Response.json(
    { error: message },
    { status: status, headers: cors }
  );
}

function validSecret(secretHash) {
  return Number.isInteger(secretHash) &&
    secretHash >= 0 &&
    secretHash <= 4294967295;
}

function validId(id) {
  return typeof id === "string" &&
    /^[a-f0-9]{32}$/.test(id);
}

async function readBlob(pathname) {
  const result = await get(pathname, {
    access: "private",
    useCache: false
  });

  if (!result || !result.stream) {
    return null;
  }

  return await new Response(result.stream).text();
}

async function readJson(pathname) {
  const text = await readBlob(pathname);

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function uploadPath(id) {
  return "builds/" + id + "/upload.json";
}

function metaPath(id) {
  return "builds/" + id + "/meta.json";
}

function partPath(id, index) {
  return "builds/" + id + "/part-" + index + ".txt";
}

async function putJson(pathname, data, overwrite) {
  await put(pathname, JSON.stringify(data), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: overwrite,
    contentType: "application/json"
  });
}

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
    return errorJson("body ga valid", 400);
  }

  try {
    if (body && body.mode === "keygen") {
      return await handleKeygen(body);
    }

    if (body && body.mode === "start") {
      return await handleStart(body);
    }

    if (body && body.mode === "part") {
      return await handlePart(body);
    }

    if (body && body.mode === "finish") {
      return await handleFinish(body);
    }

    return await handleLegacy(body);
  } catch (e) {
    return errorJson(
      String(e && e.message ? e.message : e)
        .slice(0, 160),
      500
    );
  }
}

async function handleKeygen(body) {
  const secretHash = body.secretHash;

  if (!validSecret(secretHash)) {
    return errorJson("secret ga valid", 400);
  }

  const id = randomBytes(16).toString("hex");
  const seed = randomInt(0, 4294967296);
  const meta = {
    parts: 1,
    keyOnly: true,
    keySeed: seed,
    secretHash: secretHash,
    expires: 0,
    permanent: true,
    created: Date.now()
  };

  await putJson(metaPath(id), meta, false);

  return Response.json(
    { id: id, seed: seed },
    { headers: cors }
  );
}

async function handleStart(body) {
  const secretHash = body.secretHash;
  const totalParts = body.totalParts;
  const totalSize = body.totalSize;
  let ttl = body.ttl;

  if (!validSecret(secretHash)) {
    return errorJson("secret ga valid", 400);
  }

  if (
    !Number.isInteger(totalParts) ||
    totalParts < 1 ||
    totalParts > maxParts
  ) {
    return errorJson("total parts ga valid", 400);
  }

  if (
    !Number.isInteger(totalSize) ||
    totalSize < 1 ||
    totalSize > maxTotalSize
  ) {
    return errorJson("vm kegedean", 400);
  }

  const permanent = body.permanent === true ||
    ttl === 0;

  if (!Number.isInteger(ttl)) {
    ttl = 1800;
  }

  ttl = Math.max(60, Math.min(3600, ttl));

  const id = randomBytes(16).toString("hex");
  const token = randomBytes(32).toString("hex");
  const upload = {
    token: token,
    secretHash: secretHash,
    totalParts: totalParts,
    totalSize: totalSize,
    received: 0,
    nextPart: 1,
    expires: permanent ? 0 : Date.now() + ttl * 1000,
    permanent: permanent,
    created: Date.now()
  };

  await putJson(uploadPath(id), upload, false);

  return Response.json(
    { id: id, token: token, parts: totalParts },
    { headers: cors }
  );
}

async function handlePart(body) {
  const id = body.id;
  const token = body.token;
  const index = body.index;
  const part = body.part;

  if (!validId(id)) {
    return errorJson("id ga valid", 400);
  }

  if (
    !Number.isInteger(index) ||
    index < 1 ||
    index > maxParts
  ) {
    return errorJson("index part ga valid", 400);
  }

  if (
    typeof part !== "string" ||
    part.length === 0 ||
    part.length > maxPartSize
  ) {
    return errorJson("part kegedean", 400);
  }

  const upload = await readJson(uploadPath(id));

  if (!upload) {
    const meta = await readJson(metaPath(id));

    if (meta && index <= meta.parts) {
      return Response.json(
        { ok: true, index: index, already: true },
        { headers: cors }
      );
    }

    return errorJson("upload ga ada", 404);
  }

  if (token !== upload.token) {
    return errorJson("token ga valid", 403);
  }

  if (index < upload.nextPart) {
    return Response.json(
      { ok: true, index: index, already: true },
      { headers: cors }
    );
  }

  if (index !== upload.nextPart) {
    return errorJson(
      "part ga urut, nunggu part " + upload.nextPart,
      409
    );
  }

  if (upload.received + part.length > upload.totalSize) {
    return errorJson("total size kelebihan", 400);
  }

  try {
    await put(partPath(id, index), part, {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: "text/plain"
    });
  } catch (e) {
    const existing = await readBlob(partPath(id, index));

    if (existing !== part) {
      throw e;
    }
  }

  upload.received += part.length;
  upload.nextPart = index + 1;
  await putJson(uploadPath(id), upload, true);

  return Response.json(
    { ok: true, index: index, nextPart: upload.nextPart },
    { headers: cors }
  );
}

async function handleFinish(body) {
  const id = body.id;
  const token = body.token;

  if (!validId(id)) {
    return errorJson("id ga valid", 400);
  }

  const upload = await readJson(uploadPath(id));

  if (!upload) {
    const meta = await readJson(metaPath(id));

    if (meta) {
      return Response.json(
        { id: id, parts: meta.parts },
        { headers: cors }
      );
    }

    return errorJson("upload ga ada", 404);
  }

  if (token !== upload.token) {
    return errorJson("token ga valid", 403);
  }

  if (upload.nextPart !== upload.totalParts + 1) {
    return errorJson(
      "part belum lengkap, baru " +
        (upload.nextPart - 1) + "/" + upload.totalParts,
      409
    );
  }

  if (upload.received !== upload.totalSize) {
    return errorJson("total size ga cocok", 400);
  }

  const meta = {
    parts: upload.totalParts,
    secretHash: upload.secretHash,
    expires: upload.expires,
    permanent: upload.permanent
  };

  try {
    await putJson(metaPath(id), meta, false);
  } catch (e) {
    const existing = await readJson(metaPath(id));

    if (!existing) {
      throw e;
    }
  }

  try {
    await del(uploadPath(id));
  } catch {}

  return Response.json(
    { id: id, parts: upload.totalParts },
    { headers: cors }
  );
}

async function handleLegacy(body) {
  const parts = body && body.parts;
  const secretHash = body && body.secretHash;
  let ttl = body && body.ttl;

  if (
    !Array.isArray(parts) ||
    parts.length < 1 ||
    parts.length > maxParts ||
    parts.some(function (part) {
      return typeof part !== "string" ||
        part.length === 0;
    })
  ) {
    return errorJson("parts ga valid", 400);
  }

  const total = parts.reduce(function (sum, part) {
    return sum + part.length;
  }, 0);

  if (total > maxTotalSize) {
    return errorJson("vm kegedean", 400);
  }

  if (!validSecret(secretHash)) {
    return errorJson("secret ga valid", 400);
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

  for (let i = 0; i < parts.length; i++) {
    await put(partPath(id, i + 1), parts[i], {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: "text/plain"
    });
  }

  await putJson(metaPath(id), meta, false);

  return Response.json(
    { id: id, parts: parts.length },
    { headers: cors }
  );
}
