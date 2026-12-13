import { spawnSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import {
	copyFileSync,
	mkdirSync,
	mkdtempSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

// The gate guards every deploy, so prove it fails when it should: build a
// small valid dist/ (with the pages vercel.json redirects to), break one
// thing per test, and run the real script against it.
const site = "https://gmartins.dev";
const legacyAnchors = [
	"sharespot",
	"bemyguess",
	"online-bank",
	"flappybird",
	"netflix-clone",
	"payments-api-node",
];
const neutralPaths = ["/", "/about", "/projects"];
const localized = (locale: "en" | "pt-BR", path: string) =>
	locale === "en" ? path : `/pt-br${path === "/" ? "" : path}`;

function page(locale: "en" | "pt-BR", path: string) {
	const self = localized(locale, path);
	const anchors =
		path === "/projects"
			? legacyAnchors.map((id) => `<p id="${id}"></p>`).join("")
			: "";
	return `<!doctype html><html><head>
<link rel="canonical" href="${site}${self}"/>
<link rel="alternate" hrefLang="en" href="${site}${localized("en", path)}"/>
<link rel="alternate" hrefLang="pt-BR" href="${site}${localized("pt-BR", path)}"/>
<link rel="alternate" hrefLang="x-default" href="${site}${localized("en", path)}"/>
<script type="module" src="/assets/entry.js"></script>
</head><body><a href="/about">About</a>${anchors}<p id="contact"></p></body></html>`;
}

let dist: string;
const write = (path: string, body: string) => {
	mkdirSync(dirname(join(dist, path)), { recursive: true });
	writeFileSync(join(dist, path), body);
};
const fileFor = (url: string) => (url === "/" ? "index.html" : `${url}.html`);
const run = () =>
	spawnSync(process.execPath, ["scripts/check-dist.mjs", dist], {
		encoding: "utf8",
	});

beforeEach(() => {
	dist = mkdtempSync(join(tmpdir(), "check-dist-"));
	const urls: string[] = [];
	for (const locale of ["en", "pt-BR"] as const) {
		for (const path of neutralPaths) {
			const url = localized(locale, path);
			urls.push(url);
			write(fileFor(url), page(locale, path));
		}
	}
	write("404.html", "<!doctype html><html><head></head><body></body></html>");
	write(
		"sitemap.xml",
		urls.map((url) => `<url><loc>${site}${url}</loc></url>`).join("\n"),
	);
	write("llms.txt", `- [About](${site}/about)\n`);
	write("llms-full.txt", `- URL: ${site}/about\n`);
	write("assets/entry.js", "console.log(1)");
});

afterEach(() => rmSync(dist, { recursive: true, force: true }));

describe("scripts/check-dist.mjs", () => {
	it("passes a consistent dist/", () => {
		const result = run();
		expect(result.stderr).toBe("");
		expect(result.status).toBe(0);
	});

	it("fails on a broken internal link", () => {
		write("about.html", page("en", "/about").replace('"/about"', '"/missing"'));
		const result = run();
		expect(result.status).toBe(1);
		expect(result.stderr).toContain("broken internal reference /missing");
	});

	it("fails when an hreflang alternate does not link back", () => {
		write(
			"pt-br/about.html",
			page("pt-BR", "/about").replace(
				`hrefLang="en" href="${site}/about"`,
				`hrefLang="en" href="${site}/"`,
			),
		);
		const result = run();
		expect(result.status).toBe(1);
		// /pt-br/about now names / as its English version, which does not
		// name /pt-br/about back.
		expect(result.stderr).toContain(
			"/pt-br/about: / does not link back with hreflang",
		);
	});

	it("reports an alternate without href instead of crashing", () => {
		write(
			"about.html",
			page("en", "/about").replace(
				`hrefLang="x-default" href="${site}/about"`,
				'hrefLang="x-default"',
			),
		);
		const result = run();
		expect(result.status).toBe(1);
		expect(result.stderr).toContain("/about: hreflang x-default has no href");
	});

	it("fails when the sitemap misses a page", () => {
		write("sitemap.xml", `<url><loc>${site}/</loc></url>`);
		const result = run();
		expect(result.status).toBe(1);
		expect(result.stderr).toContain("sitemap.xml: missing /about");
	});

	it.each([
		['<source srcSet="/small.webp 1x, /large.webp 2x">', "/large.webp"],
		['<img srcset="/missing.webp 400w">', "/missing.webp"],
		['<link imageSrcSet="/preload.webp 1x">', "/preload.webp"],
		['<a href="/assets">', "/assets"],
		['<a href="#gone">', "#gone"],
		['<a href="/projects#gone">', "/projects#gone"],
	])("rejects a broken reference in %s", (tag, ref) => {
		write("about.html", page("en", "/about") + tag);
		const result = run();
		expect(result.status).toBe(1);
		expect(result.stderr).toContain(ref);
	});

	it("checks bundled copy without disclosing a denied word", () => {
		const word = "syntheticfixture";
		write("assets/entry.js", JSON.stringify(word));
		write(
			"scripts/denylist.json",
			JSON.stringify({
				sha256: [createHash("sha256").update(word).digest("hex")],
			}),
		);
		for (const path of [
			"scripts/check-dist.mjs",
			"scripts/denylist.mjs",
			"vercel.json",
		])
			copyFileSync(path, join(dist, path));
		const result = spawnSync(
			process.execPath,
			[join(dist, "scripts/check-dist.mjs"), dist],
			{ encoding: "utf8" },
		);
		expect(result.status).toBe(1);
		expect(result.stderr).toContain("JavaScript contains a denied term");
		expect(result.stderr).not.toContain(word);
	});

	it("counts each script once per page including module preloads", () => {
		const html =
			page("en", "/about") +
			'<link rel="modulepreload" href="/assets/entry.js">';
		write("assets/entry.js", randomBytes(90 * 1024).toString("base64"));
		write("about.html", html);
		expect(run().status).toBe(0);
		write("assets/extra.js", randomBytes(90 * 1024).toString("base64"));
		write(
			"about.html",
			`${html}<link rel="modulepreload" href="/assets/extra.js">`,
		);
		expect(run().stderr).toMatch(/about: .* gzipped JavaScript, budget 150 kB/);
	});

	it("fails when a script exceeds the JavaScript budget", () => {
		write("assets/entry.js", randomBytes(160 * 1024).toString("base64"));
		const result = run();
		expect(result.status).toBe(1);
		expect(result.stderr).toMatch(/assets\/entry\.js: .* budget 150 kB/);
	});
});
