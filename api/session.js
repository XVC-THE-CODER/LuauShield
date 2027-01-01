import { del, get, put } from "@vercel/blob";
import { randomBytes, randomInt } from "node:crypto";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function hashTeks(s) {
  let h = 5381;

  for (let i = 0; i < s.length; i++) {
    h = (h * 33 + s.charCodeAt(i)) % 4294967296;
  }

  return h;
}

function keyDariSeed(seed) {
  const key = [];
  let state = seed;

  for (let i = 0; i < 32; i++) {
    state = (state * 1664525 + 1013904223) %
      4294967296;
    key.push(Math.floor(state / 16777216) % 256);
  }

  return key;
}

function encryptPart(bytes, key) {
  const enc = [];
  let state = (key[0] * 37 + key[1]) % 256;

  for (let i = 0; i < bytes.length; i++) {
    const pos = i + 1;
    const k = key[i % 32];
    const c = (bytes[i] + k + pos * 17 + state) % 256;

    enc.push(c);
    state = (state * 33 + c + k) % 256;
  }

  return enc;
}

function gone() {
  return new Response("gone", {
    status: 410,
    headers: {
      ...cors,
      "Content-Type": "text/plain",
      "Cache-Control": "no-store"
    }
  });
}

function textResponse(body) {
  return new Response(body, {
    headers: {
      ...cors,
      "Content-Type": "text/plain",
      "Cache-Control": "no-store"
    }
  });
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

async function burn(id, partCount) {
  const paths = ["builds/" + id + "/meta.json"];

  for (let i = 1; i <= (partCount || 12); i++) {
    paths.push(
      "builds/" + id + "/part-" + i + ".txt"
    );
  }

  for (const pathname of paths) {
    try {
      await del(pathname);
    } catch {}
  }
}

async function claim(id, step) {
  try {
    await put(
      "claims/" + id + "-" + step + ".txt",
      "1",
      {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: false,
        contentType: "text/plain"
      }
    );

    return true;
  } catch {
    return false;
  }
}

async function saveMeta(id, meta) {
  await put(
    "builds/" + id + "/meta.json",
    JSON.stringify(meta),
    {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json"
    }
  );
}

async function handle(params) {
  const id = String(params.id || "");
  const step = Number(params.step);
  const nonce = String(params.nonce || "");
  const proof = String(params.proof || "");

  if (
    !/^[a-f0-9]{32}$/.test(id) ||
    !Number.isInteger(step) ||
    step < 0 ||
    step > 12
  ) {
    return gone();
  }

  let meta;

  try {
    const metaText = await readBlob(
      "builds/" + id + "/meta.json"
    );

    if (!metaText) {
      return gone();
    }

    meta = JSON.parse(metaText);
  } catch {
    return gone();
  }

  if (
    !meta ||
    !Number.isInteger(meta.parts) ||
    Date.now() > meta.expires
  ) {
    await burn(id, meta && meta.parts);
    return gone();
  }

  if (step === 0) {
    if (meta.nextStep !== 0) {
      await burn(id, meta.parts);
      return gone();
    }

    if (!(await claim(id, 0))) {
      await burn(id, meta.parts);
      return gone();
    }

    meta.nonce = randomBytes(12).toString("hex");
    meta.nextStep = 1;
    meta.stateHash = "start";
    await saveMeta(id, meta);

    return textResponse(
      meta.nonce + "\n" + meta.parts
    );
  }

  if (
    step !== meta.nextStep ||
    step > meta.parts ||
    nonce !== meta.nonce
  ) {
    await burn(id, meta.parts);
    return gone();
  }

  const expected = String(hashTeks(
    String(meta.secretHash) + "|" + meta.nonce +
    "|" + step + "|" + meta.stateHash
  ));

  if (proof !== expected) {
    await burn(id, meta.parts);
    return gone();
  }

  if (!(await claim(id, step))) {
    await burn(id, meta.parts);
    return gone();
  }

  const partPath =
    "builds/" + id + "/part-" + step + ".txt";
  const part = await readBlob(partPath);

  if (part === null) {
    await burn(id, meta.parts);
    return gone();
  }

  try {
    await del(partPath);
  } catch {}

  const isLast = step === meta.parts;
  const nextNonce = isLast ?
    "done" : randomBytes(12).toString("hex");

  meta.nextStep = step + 1;
  meta.nonce = nextNonce;
  meta.stateHash = String(hashTeks(part));

  if (isLast) {
    try {
      await del("builds/" + id + "/meta.json");
    } catch {}
  } else {
    await saveMeta(id, meta);
  }

  const seed = randomInt(0, 4294967296);
  const key = keyDariSeed(seed);
  const bytes = Buffer.from(part, "utf8");
  const enc = encryptPart(bytes, key);

  return textResponse(
    nextNonce + "\n" + seed + "\n" +
    enc.join(",")
  );
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: cors
  });
}

export async function GET(request) {
  const url = new URL(request.url);

  return handle({
    id: url.searchParams.get("id"),
    step: url.searchParams.get("step"),
    nonce: url.searchParams.get("nonce"),
    proof: url.searchParams.get("proof")
  });
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return gone();
  }

  return handle(body || {});
}
