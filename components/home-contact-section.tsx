"use client"

import { useState } from "react"
import { SectionWrapper } from "@/components/section-wrapper"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function HomeContactSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("loading")

    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error("Failed to submit")
      setStatus("success")
      form.reset()
    } catch {
      setStatus("error")
    }
  }

  return (
    <SectionWrapper variant="white">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Let&apos;s Talk About Your Portfolio
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Whether you&apos;re exploring AI for a single brand or planning a
            platform-wide rollout, we&apos;d like to hear about your goals.
          </p>
        </div>

        {status === "success" ? (
          <div className="mt-10 rounded-lg border border-teal-200 bg-teal-50 p-8 text-center dark:border-teal-800 dark:bg-teal-900/20">
            <h3 className="text-lg font-semibold text-teal-800 dark:text-teal-300">
              Thank you for reaching out.
            </h3>
            <p className="mt-2 text-sm text-teal-700 dark:text-teal-400">
              We&apos;ll review your message and get back to you within one
              business day.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Name</Label>
                <Input
                  id="contact-name"
                  name="name"
                  required
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-company">Company</Label>
                <Input
                  id="contact-company"
                  name="company"
                  required
                  placeholder="Company name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-phone">
                  Phone <span className="text-muted-foreground">(optional)</span>
                </Label>
                <Input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="(555) 555-5555"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Tell us about your portfolio and what you're looking to accomplish with AI."
              />
            </div>

            {status === "error" && (
              <p className="text-sm text-destructive">
                Something went wrong. Please try again or email us directly.
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={status === "loading"}
              className="w-full bg-teal-500 text-white hover:bg-teal-600 sm:w-auto"
            >
              {status === "loading" ? "Sending..." : "Send Message"}
            </Button>
          </form>
        )}
      </div>
    </SectionWrapper>
  )
}
