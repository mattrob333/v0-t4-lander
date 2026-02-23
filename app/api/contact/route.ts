import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const { name, email, company, phone, message } = body

    // Basic validation
    if (!name || !email || !company || !message) {
      return NextResponse.json(
        { error: "Name, email, company, and message are required." },
        { status: 400 }
      )
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      )
    }

    // In production, this would send to a CRM, email service, or database
    // For now, log the submission and return success
    console.log("Contact form submission:", { name, email, company, phone, message })

    return NextResponse.json(
      { success: true, message: "Thank you for reaching out. We'll be in touch within 24 hours." },
      { status: 200 }
    )
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    )
  }
}
