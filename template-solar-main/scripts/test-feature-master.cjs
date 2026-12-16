const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const vm = require("node:vm")
const ts = require("typescript")

function load(file) {
  const filename = path.resolve(file)
  if (filename.endsWith(".json"))
    return JSON.parse(fs.readFileSync(filename, "utf8"))
  const module = { exports: {} }
  const source = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  }).outputText
  vm.runInNewContext(source, {
    module,
    exports: module.exports,
    require: (name) =>
      load(
        path.resolve(
          path.dirname(filename),
          name.endsWith(".json") ? name : name + ".ts",
        ),
      ),
  })
  return module.exports
}
const { capabilityPages, portalPages, featureModules } = load(
  "src/components/marketing/feature-master.ts",
)
const normalize = (value) => JSON.parse(JSON.stringify(value))
assert.equal(featureModules.length, 50)
assert.deepEqual(
  normalize(featureModules.map((module) => module.id)),
  Array.from({ length: 50 }, (_, index) => index + 1),
)
assert.deepEqual(
  normalize(capabilityPages.flatMap((page) => page.ids)),
  featureModules.map((module) => module.id),
)
assert.equal(portalPages.length, 7)
assert.deepEqual(
  normalize(portalPages.map((page) => page.id)),
  [41, 42, 43, 44, 45, 46, 47],
)
for (const page of [...capabilityPages, ...portalPages]) {
  assert.ok(fs.existsSync(`src/app${page.path}/page.tsx`), page.path)
}
assert.equal(
  featureModules.reduce((count, module) => count + module.features.length, 0),
  479,
)
assert.ok(
  featureModules.every(
    (module) =>
      !/coming soon|proposed extension|latest addition/i.test(
        JSON.stringify(module),
      ),
  ),
)

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
}
if (process.argv.includes("--built")) {
  for (const page of [
    ...capabilityPages,
    ...portalPages.map((page) => ({ ...page, ids: [page.id] })),
  ]) {
    const html = fs.readFileSync(`.next/server/app${page.path}.html`, "utf8")
    for (const id of page.ids) {
      const module = featureModules.find((module) => module.id === id)
      const article = html.match(
        new RegExp(`<article[^>]*id="module-${id}"[\\s\\S]*?</article>`),
      )?.[0]
      assert.ok(article, `${page.path}: module ${id} is rendered`)
      for (const feature of module.features)
        assert.ok(
          article.includes(escapeHtml(feature)),
          `${page.path}: missing ${feature}`,
        )
    }
  }
  console.log(
    "PASS: all 50 modules and 479 feature lines appear in built capability pages; all seven portal pages render their documented features.",
  )
} else {
  console.log(
    "PASS: 50 modules, five complete non-overlapping groups, 479 feature lines and seven existing portal routes; no release-status placeholders.",
  )
}
