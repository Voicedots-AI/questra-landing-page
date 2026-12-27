"use client"

import { useRef, useState } from "react"
import { RiArrowRightUpLine, RiCheckLine, RiMailLine } from "@remixicon/react"
import { siteConfig } from "@/app/siteConfig"
import { validateDemoEnquiry } from "@/lib/demo-enquiry"
import { submitEnquiry } from "@/lib/web3forms"
import { demoInterests } from "@/lib/demo-interest"
import { enquiryConfig } from "@/app/enquiry-config"
import styles from "./Marketing.module.css"
import { BorderBeam } from "@/registry/magicui/border-beam"

export default function DemoContact({
  standalone = false,
  initialFocus = "",
}: {
  standalone?: boolean
  initialFocus?: string
}) {
  const [errors, setErrors] = useState<string[]>([])
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const submissionInFlight = useRef(false)
  async function sendEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submissionInFlight.current) return
    const form = event.currentTarget
    const values = new FormData(form)
    setSubmitted(false)
    const result = validateDemoEnquiry({
      name: String(values.get("name") || ""),
      email: String(values.get("email") || ""),
      mobile: String(values.get("mobile") || ""),
      institution: String(values.get("institution") || ""),
      institutionType: String(values.get("institutionType") || ""),
      scale: String(values.get("scale") || ""),
      role: String(values.get("role") || ""),
      examFocus: String(values.get("examFocus") || ""),
      preferredTime: String(values.get("preferredTime") || ""),
      message: String(values.get("message") || ""),
      consent: String(values.get("consent") || ""),
    })
    setErrors(result.errors)
    if (result.errors.length) {
      return
    }
    submissionInFlight.current = true
    setSending(true)
    try {
      await submitEnquiry(result.values, values.get("botcheck") === "on")
      form.reset()
      setSubmitted(true)
    } catch (error) {
      setErrors([
        error instanceof Error &&
        error.name !== "TypeError" &&
        error.name !== "TimeoutError"
          ? error.message
          : "We could not confirm submission. Your details are still here. Please try again or email us directly.",
      ])
    } finally {
      submissionInFlight.current = false
      setSending(false)
    }
  }
  return (
    <section
      id="demo"
      className={styles.demoSection}
      aria-labelledby="demo-heading"
    >
      <div className={styles.demoInner}>
        <div className={styles.demoCopy}>
          <span className={styles.kicker}>LET’S BRING IT TO YOUR CAMPUS</span>
          {standalone ? (
            <h1 id="demo-heading">See Questra in action.</h1>
          ) : (
            <h2 id="demo-heading">
              Better examinations
              <br />
              start with
              <br />
              <span>a conversation.</span>
            </h2>
          )}
          <p>
            See how Questra’s connected workflow fits your curriculum, your
            faculty, and your examination process.
          </p>
          <div className={styles.demoPromises}>
            <span>
              <RiCheckLine size={16} aria-hidden="true" /> A focused, 30-minute
              walkthrough
            </span>
            <span>
              <RiCheckLine size={16} aria-hidden="true" /> Your institution’s
              questions, answered
            </span>
            <span>
              <RiCheckLine size={16} aria-hidden="true" /> Examination workflow
              overview
            </span>
          </div>
          <a
            className={styles.contactEmail}
            href={`mailto:${siteConfig.contactEmail}`}
          >
            <RiMailLine size={19} aria-hidden="true" />
            <span>
              <small>Prefer to write to us?</small>
              {siteConfig.contactEmail}
            </span>
            <RiArrowRightUpLine size={17} aria-hidden="true" />
          </a>
        </div>
        <div className={styles.demoFormWrap}>
          <BorderBeam />
          <h3>Let’s find the right fit.</h3>
          <p>Tell us a little about your academic team.</p>
          <form
            aria-busy={sending}
            className={styles.demoForm}
            onSubmit={sendEnquiry}
            onChange={() => {
              setSubmitted(false)
              setErrors([])
            }}
          >
            <fieldset disabled={sending} style={{ display: "contents" }}>
              <input
                type="checkbox"
                name="botcheck"
                style={{ display: "none" }}
                aria-hidden="true"
                tabIndex={-1}
                autoComplete="off"
              />
              <div className={styles.formRow}>
                <label>
                  Your name
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    placeholder="Full name"
                    maxLength={100}
                  />
                </label>
                <label>
                  Work email
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@institution.edu"
                    maxLength={160}
                  />
                </label>
              </div>
              <label>
                Institution
                <input
                  required
                  name="institution"
                  autoComplete="organization"
                  placeholder="University or college name"
                  maxLength={160}
                />
              </label>
              <label>
                Mobile number <span>(optional)</span>
                <input
                  name="mobile"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Include your country code"
                  maxLength={24}
                />
              </label>
              <div className={styles.formRow}>
                <label>
                  Institution type <span>(optional)</span>
                  <select name="institutionType" defaultValue="">
                    <option value="">Choose a type</option>
                    <option>University</option>
                    <option>Autonomous college</option>
                    <option>Affiliated college</option>
                    <option>Other institution</option>
                  </select>
                </label>
                <label>
                  Approximate scale <span>(optional)</span>
                  <select name="scale" defaultValue="">
                    <option value="">Choose a range</option>
                    <option>1–5 departments</option>
                    <option>6–15 departments</option>
                    <option>16+ departments</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
              </div>
              <label>
                Your role
                <select required name="role" defaultValue="">
                  <option value="" disabled>
                    Select your role
                  </option>
                  <option>Examination controller</option>
                  <option>Faculty / Question setter</option>
                  <option>Head of Department</option>
                  <option>Principal / Management</option>
                  <option>IQAC / OBE team</option>
                  <option>IT / Administration</option>
                  <option>Other</option>
                </select>
              </label>
              <div className={styles.formRow}>
                <label>
                  Examination focus <span>(optional)</span>
                  <select name="examFocus" defaultValue={initialFocus}>
                    <option value="">Choose an area</option>
                    {Object.entries(demoInterests).map(([key, label]) => (
                      <option key={key} value={label}>{label}</option>
                    ))}
                    <option>Question bank and AI drafting</option>
                    <option>Mid-term papers</option>
                    <option>End-semester papers</option>
                    <option>Review and approval workflows</option>
                    <option>Academic analytics</option>
                  </select>
                </label>
                <label>
                  Preferred date and time <span>(optional)</span>
                  <input name="preferredTime" type="datetime-local" />
                </label>
              </div>
              <label>
                What would you like to explore? <span>(optional)</span>
                <textarea
                  name="message"
                  placeholder="Tell us about your examination workflow or student learning needs…"
                  rows={3}
                  maxLength={1500}
                />
              </label>
              <label className={styles.consentLabel}>
                <input required type="checkbox" name="consent" value="yes" />
                <span>
                  I agree Questra may use these details to respond to my demo
                  enquiry.
                </span>
              </label>
            </fieldset>
            <button type="submit" className={styles.button} disabled={sending}>
              {sending ? "Sending…" : "Send demo enquiry"}{" "}
              <RiArrowRightUpLine size={17} aria-hidden="true" />
            </button>
            <p className={styles.formNote}>
              Your details are processed by Web3Forms and sent to{" "}
              {enquiryConfig.recipient} so we can respond to your enquiry.
            </p>
            {submitted && (
              <div className={styles.formStatus} role="status">
                <RiCheckLine size={17} aria-hidden="true" />
                <p>
                  Thank you. Your enquiry has been submitted. Our team will
                  contact you to arrange your demo.
                </p>
              </div>
            )}
            {errors.length > 0 && (
              <div className={styles.formStatus} role="alert">
                <p>{errors.join(" ")}</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
