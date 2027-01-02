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

async function burnBuild(id, partCount) {
  const paths = ["builds/" + id + "/meta.json"];

  for (let i = 1; i <= (partCount || 128); i++) {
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

function sessionPath(id, run) {
  return "sessions/" + id + "/" + run + ".json";
}

async function burnSession(id, run, partCount) {
  try {
    await del(sessionPath(id, run));
  } catch {}

  for (let i = 1; i <= (partCount || 128); i++) {
    try {
      await del("claims/" + run + "-" + i + ".txt");
    } catch {}
  }
}

async function claim(run, step) {
  try {
    await put(
      "claims/" + run + "-" + step + ".txt",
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

async function saveSession(id, run, session) {
  await put(
    sessionPath(id, run),
    JSON.stringify(session),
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
  const run = String(params.run || "");
  const nonce = String(params.nonce || "");
  const proof = String(params.proof || "");
  const vkey = String(params.vkey || "0");

  if (
    !/^[a-f0-9]{32}$/.test(id) ||
    !Number.isInteger(step) ||
    step < 0 ||
    step > 128 ||
    !/^[0-9]{1,10}$/.test(vkey)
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

  if (!meta || !Number.isInteger(meta.parts)) {
    return gone();
  }

  if (meta.expires && Date.now() > meta.expires) {
    await burnBuild(id, meta.parts);
    return gone();
  }

  if (step === 0) {
    const expected = String(hashTeks(
      String(meta.secretHash) + "|" + id +
      "|0|start|" + vkey
    ));

    if (proof !== expected) {
      return gone();
    }

    const runId = randomBytes(16).toString("hex");
    const session = {
      nextStep: 1,
      nonce: randomBytes(12).toString("hex"),
      stateHash: "start",
      vkey: vkey,
      expires: Date.now() + 300000
    };

    try {
      await put(
        sessionPath(id, runId),
        JSON.stringify(session),
        {
          access: "private",
          addRandomSuffix: false,
          allowOverwrite: false,
          contentType: "application/json"
        }
      );
    } catch {
      return gone();
    }

    return textResponse(
      session.nonce + "\n" + meta.parts +
      "\n" + runId
    );
  }

  if (!/^[a-f0-9]{32}$/.test(run)) {
    return gone();
  }

  let session;

  try {
    const sessionText = await readBlob(
      sessionPath(id, run)
    );

    if (!sessionText) {
      return gone();
    }

    session = JSON.parse(sessionText);
  } catch {
    return gone();
  }

  if (
    !session ||
    !Number.isInteger(session.nextStep) ||
    Date.now() > session.expires
  ) {
    await burnSession(id, run, meta.parts);
    return gone();
  }

  if (
    step !== session.nextStep ||
    step > meta.parts ||
    nonce !== session.nonce
  ) {
    await burnSession(id, run, meta.parts);
    return gone();
  }

  const expected = String(hashTeks(
    String(meta.secretHash) + "|" + session.nonce +
    "|" + step + "|" + session.stateHash +
    "|" + session.vkey
  ));

  if (proof !== expected) {
    await burnSession(id, run, meta.parts);
    return gone();
  }

  if (!(await claim(run, step))) {
    await burnSession(id, run, meta.parts);
    return gone();
  }

  const part = meta.keyOnly ?
    String(meta.keySeed) :
    await readBlob(
      "builds/" + id + "/part-" + step + ".txt"
    );

  if (part === null) {
    await burnSession(id, run, meta.parts);
    return gone();
  }

  const isLast = step === meta.parts;
  const nextNonce = isLast ?
    "done" : randomBytes(12).toString("hex");

  if (isLast) {
    await burnSession(id, run, meta.parts);
  } else {
    session.nextStep = step + 1;
    session.nonce = nextNonce;
    session.stateHash = String(hashTeks(part));
    session.expires = Date.now() + 300000;
    await saveSession(id, run, session);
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
    run: url.searchParams.get("run"),
    nonce: url.searchParams.get("nonce"),
    proof: url.searchParams.get("proof"),
    vkey: url.searchParams.get("vkey")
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
