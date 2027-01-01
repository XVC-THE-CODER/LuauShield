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

  const vm = body && body.vm;

  if (typeof vm !== "string" ||
      vm.length === 0 ||
      vm.length > 2000000) {
    return Response.json(
      { error: "vm ga valid" },
      { status: 400, headers: cors }
    );
  }

  const id = randomBytes(16).toString("hex");
  const pathname = "builds/" + id + ".txt";

  try {
    await put(pathname, vm, {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: "text/plain"
    });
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
    { id: id },
    { headers: cors }
  );
}
