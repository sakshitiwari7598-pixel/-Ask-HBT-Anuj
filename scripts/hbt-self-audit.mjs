const checks = [];

async function check(name, fn) {
  try {
    const detail = await fn();
    checks.push({ name, ok: true, detail });
  } catch (error) {
    checks.push({ name, ok: false, detail: String(error?.message || error) });
  }
}

await check("GitHub Pages homepage", async () => {
  const response = await fetch("https://sakshitiwari7598-pixel.github.io/-Ask-HBT-Anuj/", {
    headers: { "User-Agent": "HBT-ANUJ-Self-Audit/1.0" }
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const html = await response.text();
  if (!html.includes("HBT Anuj")) throw new Error("Expected site title/brand was not found");
  if (!html.includes("crimson-bush-abe0.sakshitiwari7598.workers.dev")) {
    throw new Error("Expected configured AI Worker URL was not found in the page");
  }
  return `HTTP ${response.status}; HTML ${html.length} characters`;
});

await check("Cloudflare Worker CORS preflight", async () => {
  const response = await fetch("https://crimson-bush-abe0.sakshitiwari7598.workers.dev/", {
    method: "OPTIONS",
    headers: {
      "Origin": "https://sakshitiwari7598-pixel.github.io",
      "Access-Control-Request-Method": "POST",
      "Access-Control-Request-Headers": "content-type"
    }
  });
  if (response.status !== 204) throw new Error(`Expected HTTP 204, received ${response.status}`);
  return `HTTP ${response.status}`;
});

let failed = false;
for (const item of checks) {
  console.log(`${item.ok ? "PASS" : "FAIL"} — ${item.name}: ${item.detail}`);
  if (!item.ok) failed = true;
}
if (failed) process.exit(1);
console.log("HBT ANUJ scheduled smoke audit passed.");
