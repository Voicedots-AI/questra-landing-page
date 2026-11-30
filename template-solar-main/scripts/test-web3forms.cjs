const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const vm = require("node:vm")
const ts = require("typescript")
function load(file) {
  const filename = path.resolve(file)
  const module = { exports: {} }
  const source = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText
  vm.runInNewContext(source, {
    module,
    exports: module.exports,
    AbortSignal,
    require: (name) => load(path.resolve(path.dirname(filename), name + ".ts")),
  })
  return module.exports
}
const { submitEnquiry } = load("src/lib/web3forms.ts")
const { validateDemoEnquiry } = load("src/lib/demo-enquiry.ts")
const { enquiryConfig } = load("src/app/enquiry-config.ts")
const fields = {
  name: " Test User ",
  email: "test@example.com",
  mobile: "+91 9000000000",
  institution: "Test & Research College",
  institutionType: "University",
  scale: "1–5 departments",
  role: "Other",
  examFocus: "Academic analytics",
  preferredTime: "2026-12-01T10:00",
  message: "TEST ONLY — no follow-up required.\n& + # ?",
  consent: "yes",
}
let calls = 0
let response = { ok: true, status: 200, json: async () => ({ success: true }) }
async function fetcher(url, options) {
  calls++
  assert.equal(url, enquiryConfig.endpoint)
  assert.equal(options.method, "POST")
  assert.equal(options.headers["Content-Type"], "application/json")
  const body = JSON.parse(options.body)
  for (const [key, value] of Object.entries(fields))
    assert.equal(body[key], value.trim())
  assert.equal(body.access_key, enquiryConfig.accessKey)
  assert.equal(body.replyto, fields.email)
  assert.match(body.subject, /Questra.*demo enquiry/)
  assert.equal(body.botcheck, false)
  assert.ok(options.signal)
  if (response instanceof Error) throw response
  return response
}
async function main() {
  for (const [key, value] of [
    ["name", ""],
    ["email", "bad"],
    ["mobile", "bad"],
    ["institution", ""],
    ["role", ""],
    ["consent", ""],
    ["message", "x".repeat(1501)],
  ]) {
    const invalid = { ...fields, [key]: value }
    assert.ok(validateDemoEnquiry(invalid).errors.length)
    await assert.rejects(() => submitEnquiry(invalid, false, fetcher))
  }
  await assert.rejects(() => submitEnquiry(fields, true, fetcher), /could not/)
  assert.equal(calls, 0)
  await submitEnquiry(fields, false, fetcher)
  for (const [ok, success] of [
    [true, false],
    [false, true],
    [true, "true"],
  ]) {
    response = { ok, status: 400, json: async () => ({ success }) }
    await assert.rejects(
      () => submitEnquiry(fields, false, fetcher),
      /not accepted/,
    )
  }
  response = {
    ok: true,
    status: 200,
    json: async () => {
      throw new Error("Bad JSON")
    },
  }
  await assert.rejects(
    () => submitEnquiry(fields, false, fetcher),
    /not accepted/,
  )
  response = { ok: false, status: 429 }
  await assert.rejects(
    () => submitEnquiry(fields, false, fetcher),
    /wait a minute/,
  )
  for (const reason of ["Network failed", "TimeoutError"]) {
    response = new Error(reason)
    await assert.rejects(
      () => submitEnquiry(fields, false, fetcher),
      /could not confirm/,
    )
    assert.equal(fields.name, " Test User ")
  }
  response = { ok: true, status: 200, json: async () => ({ success: true }) }
  await submitEnquiry(fields, false, fetcher)
  console.log(
    "PASS: all fields, reply-to, branding, validation, honeypot, strict success, rejection, malformed JSON, rate limit, network/timeout and retry. No email sent.",
  )
}
main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
