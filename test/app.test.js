import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

function listen(app) {
  return new Promise((resolve) => {
    const server = app.listen(0, () => {
      const { port } = server.address();
      resolve({ server, base: `http://127.0.0.1:${port}` });
    });
  });
}

test("GET / returns a greeting payload", async () => {
  const { server, base } = await listen(createApp());
  try {
    const res = await fetch(`${base}/`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.name, "chriss777-code");
    assert.match(body.message, /Hello/);
  } finally {
    server.close();
  }
});

test("GET /health reports ok", async () => {
  const { server, base } = await listen(createApp());
  try {
    const res = await fetch(`${base}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, "ok");
    assert.equal(typeof body.uptime, "number");
  } finally {
    server.close();
  }
});

test("POST /echo returns the request body", async () => {
  const { server, base } = await listen(createApp());
  try {
    const res = await fetch(`${base}/echo`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ping: "pong" }),
    });
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.deepEqual(body.youSent, { ping: "pong" });
  } finally {
    server.close();
  }
});
