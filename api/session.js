import { del, get, put } from "@vercel/blob";
import { randomInt } from "node:crypto";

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

function encryptVM(bytes, key) {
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
      "Content-Type": "text/plain",
      "Cache-Control": "no-store"
    }
  });
}

export async function GET(request) {
  const url = new URL(request.url);
  const id = url.searchParams.get("id") || "";

  if (!/^[a-f0-9]{32}$/.test(id)) {
    return gone();
  }

  const claimPath = "claims/" + id + ".txt";
  const buildPath = "builds/" + id + ".txt";

  try {
    await put(claimPath, "1", {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: "text/plain"
    });
  } catch {
    return gone();
  }

  const result = await get(buildPath, {
    access: "private",
    useCache: false
  });

  if (!result || !result.stream) {
    return gone();
  }

  const vm = await new Response(result.stream).text();

  await del(buildPath);

  const seed = randomInt(0, 4294967296);
  const key = keyDariSeed(seed);
  const bytes = Buffer.from(vm, "utf8");
  const enc = encryptVM(bytes, key);
  const body = seed + "\n" + enc.join(",");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": "no-store"
    }
  });
}
