import assert from "node:assert/strict";
import test from "node:test";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;

async function loadWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker;
}

async function render(path = "/") {
  const worker = await loadWorker();
  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Category King home page", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Growth Labs/i);
  assert.match(html, /I will make you \$10,000 to your bottom line in 90 days/i);
  assert.match(html, /Or I will work for free until I do/);
  assert.match(html, /proof of concept/i);
  assert.match(html, /One specific buyer/);
  assert.match(html, /\$3,000/);
  assert.match(html, /Data and segment audit/);
  assert.match(html, /One angle and one offer/);
  assert.match(html, /Instagram profile funnel/);
  assert.match(html, /Step 04[^<]*Landing page/);
  assert.match(html, /30-day growth experiment/);
  assert.match(html, /Step 06[^<]*Traffic/);
  assert.match(html, /book anyway/i);
  assert.doesNotMatch(html, /\$5000/);
  assert.doesNotMatch(html, /\$300 p\/m/);
  assert.doesNotMatch(html, /What exactly do I pay/);
  assert.doesNotMatch(html, /href="\/growth-partnership"/);
  assert.match(html, /BOOK A STRATEGY SESSION/);
  assert.match(html, /Get a growth strategy/i);
  assert.match(html, /Join Category Kings|Or join Category Kings/);
  assert.match(
    html,
    /portal\.growthlabsconsulting\.xyz\/communities\/groups\/category-kings\/about/,
  );
  assert.match(html, /Category King System/);
  assert.match(
    html,
    /loom\.com\/embed\/1eeacffedf21496e94326b6becd645fc\?autoplay=1/,
  );
  assert.match(html, /MTP Health/);
  assert.match(html, /These exact numbers are not those of MTP Health/);
  assert.match(html, /illustrative purposes as an aggregate/);
  assert.match(html, /href="\/work\/mtp-health"/);
  assert.match(html, /aria-label="Footer navigation"/);
  assert.match(html, /href="\/work\/mtp-health"[^>]*>Case Studies</);
  assert.doesNotMatch(html, /href="\/work\/fortem"/);
  assert.doesNotMatch(html, /href="\/work"(?!\/)/);
  assert.match(html, /FLAGSHIP CASE/);
  assert.match(html, /MTP Health - From breaking even to multiple clinics/);
  assert.match(html, /Read the case study/);
  assert.doesNotMatch(html, />Partners</);
  assert.doesNotMatch(html, />Solutions</);
  assert.doesNotMatch(html, />About</);
  assert.doesNotMatch(html, /href="\/partners"/);
  assert.doesNotMatch(html, /href="\/solutions"/);
  assert.doesNotMatch(html, /href="\/about"/);
  assert.doesNotMatch(html, /href="\/audit"/);
  assert.doesNotMatch(html, /href="\/landing"/);
  assert.doesNotMatch(html, developmentPreviewMeta);
});

test("keeps the 30-day offer hidden at /growth-partnership", async () => {
  const response = await render("/growth-partnership");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Add \$10,000 to your bottom line/i);
  assert.match(html, /in 30 days/i);
  assert.match(html, /\$5000/);
  assert.match(html, /\$300 p\/m/);
  assert.match(html, /What it costs/);
  assert.match(html, /noindex/);
  assert.doesNotMatch(html, /I will make you \$10,000 to your bottom line in 90 days/);
});

test("keeps the revenue-atom homepage hidden at /system", async () => {
  const response = await render("/system");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /We engineer/i);
  assert.match(html, /revenue systems/i);
  assert.match(html, /atom-hero/);
  assert.match(html, /CLICK THE ATOM TO REVEAL BRANDS/);
  assert.match(html, /noindex/);
});

test("serves the studio gate without indexing it as marketing copy", async () => {
  const response = await render("/studio");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Opening the editable Aesop type preview/);
  assert.match(html, /noindex/);
});

test("server-renders the partners page with AI Powered", async () => {
  const response = await render("/partners");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Partner bench/i);
  assert.match(html, /AI Powered/);
  assert.match(html, /aipowered\.xyz/);
});

test("server-renders the MTP Health flagship case study", async () => {
  const response = await render("/work/mtp-health");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /The Knee Program/);
  assert.match(html, /Consistent monthly profits/);
  assert.match(html, /Consistent monthly revenue increase/);
  assert.match(html, /true moat in the industry/);
  assert.match(html, />Home</);
  assert.match(html, /href="\/"/);
  assert.doesNotMatch(html, /Add \$10,000 to your bottom line/);
  assert.doesNotMatch(html, />Work</);
  assert.doesNotMatch(html, />Partners</);
  assert.doesNotMatch(html, />Solutions</);
  assert.doesNotMatch(html, />About</);
  assert.doesNotMatch(html, /href="\/partners"/);
});

test("server-renders the case study index and the Fortem page", async () => {
  const index = await render("/work");
  assert.equal(index.status, 200);
  const indexHtml = await index.text();
  assert.match(indexHtml, /The same read/);
  assert.match(indexHtml, /href="\/work\/mtp-health"/);
  assert.match(indexHtml, /href="\/work\/fortem"/);
  assert.match(indexHtml, /href="\/work\/youfoodz"/);
  assert.match(indexHtml, /Unofficial Run Club|Build the room/);
  assert.match(indexHtml, /Or join Category Kings/);

  const fortem = await render("/work/fortem");
  assert.equal(fortem.status, 200);
  const html = await fortem.text();
  assert.match(html, /Unofficial Run Club/);
  assert.match(html, /\$1\.5M\+/);
  assert.match(html, /not getting seen/);
  assert.match(html, />Home</);
  assert.match(html, /href="\/work"/);
});

test("server-renders YouFoodz and the mock three-vertical home", async () => {
  const youfoodz = await render("/work/youfoodz");
  assert.equal(youfoodz.status, 200);
  const youHtml = await youfoodz.text();
  assert.match(youHtml, /Freedom/);
  assert.match(youHtml, /\$21M/);
  assert.match(youHtml, /monthly/i);
  assert.match(youHtml, /Launch-role|launch-role|launch team/i);
  assert.match(youHtml, /Or join Category Kings/);

  const mock = await render("/mock");
  assert.equal(mock.status, 200);
  const mockHtml = await mock.text();
  assert.match(mockHtml, /Local Business/);
  assert.match(mockHtml, /E-Commerce/);
  assert.match(mockHtml, /Launches/);
  assert.match(mockHtml, /YouFoodz/);
  assert.match(mockHtml, /MTP Health/);
  assert.match(mockHtml, /noindex/);
  assert.match(mockHtml, /Strategy &amp; plan|Strategy & plan/);
});

test("serves a first-principles 404 that returns to the offer", async () => {
  const response = await render("/this-page-does-not-exist");
  assert.equal(response.status, 404);
  const html = await response.text();
  assert.match(html, /This page is gone/);
  assert.match(html, /The first principles are not/);
  assert.match(html, /\$10,000 hits your bottom line/);
  assert.match(html, /valence-stage/);
  assert.match(html, /CLICK THE ATOM TO REVEAL BRANDS/);
  assert.match(
    html,
    /Discover the first principles of marketing &amp; never see business the same again/,
  );
  assert.match(html, /class="button missing-cta"[^>]*href="\/"/);
  assert.match(html, /noindex/);
});

test("keeps the original operator landing with the particle portrait", async () => {
  const response = await render("/landing");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Turn AI into a/);
  assert.match(html, /revenue system/);
  assert.match(html, /BEN_KILLEN\.POINT_CLOUD|Lock the system|ParticlePortrait|portrait-stage/);
});
