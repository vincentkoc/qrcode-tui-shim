import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

function runCli(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ["dist/cli.js", ...args], {
      cwd: process.cwd(),
      stdio: ["ignore", "pipe", "pipe"],
    });

    let stdout = "";
    let stderr = "";

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString("utf8");
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString("utf8");
    });
    child.on("error", reject);
    child.on("exit", (code) => {
      resolve({ code, stdout, stderr });
    });
  });
}

test("cli forwards to the canonical package", async () => {
  const result = await runCli(["https://openclaw.ai", "--svg"]);
  assert.equal(result.code, 0, result.stderr);
  assert.match(result.stdout, /<svg/i);
});

test("cli forwards literal option-like payloads", async () => {
  const result = await runCli(["--svg", "--", "--help"]);
  assert.equal(result.code, 0, result.stderr);
  assert.match(result.stdout, /<svg/i);
});

test("cli preserves canonical validation failures", async () => {
  const result = await runCli(["payload", "--width", "0"]);
  assert.equal(result.code, 1);
  assert.match(result.stderr, /width/i);
  assert.equal(result.stdout, "");
});
