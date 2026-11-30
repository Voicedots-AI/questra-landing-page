import { enquiryConfig } from "../app/enquiry-config"
import { validateDemoEnquiry, type EnquiryValues } from "./demo-enquiry"

export async function submitEnquiry(
  values: EnquiryValues,
  botcheck = false,
  fetcher: typeof fetch = fetch,
) {
  const checked = validateDemoEnquiry(values)
  if (checked.errors.length) throw new Error(checked.errors.join(" "))
  if (botcheck)
    throw new Error(
      "Your request could not be submitted. Please email our team directly.",
    )
  let response: Response
  try {
    response = await fetcher(enquiryConfig.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...checked.values,
        access_key: enquiryConfig.accessKey,
        subject: enquiryConfig.subject,
        from_name: enquiryConfig.fromName,
        replyto: checked.values.email,
        botcheck: false,
        website: "https://www.questra.si",
        form: "Demo enquiry",
      }),
      signal: AbortSignal.timeout(20000),
    })
  } catch {
    throw new Error(
      "We could not confirm submission. Your details are still here. Please check your connection and retry, or email our team directly.",
    )
  }
  if (response.status === 429) {
    throw new Error("Too many requests. Please wait a minute and try again.")
  }
  const data = await response.json().catch(() => null)
  if (!response.ok || data?.success !== true) {
    throw new Error(
      "Your enquiry was not accepted. Your details are still here. Please retry or email our team directly.",
    )
  }
}
