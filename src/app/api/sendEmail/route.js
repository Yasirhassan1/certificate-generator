import { Resend } from 'resend'

export async function POST(req) {
  // Initialize Resend client inside the handler to avoid build-time errors
  const resend = new Resend(process.env.RESEND_API_KEY)
  const formData = await req.formData()

  // ✅ Extract fields properly
  const recieverEmail = formData.get('recieverEmail')       // recipient's email
  const recieverName = formData.get('recieverName') || "User"
  const institude = formData.get("institude") || "Your Organization"
  const subject = formData.get("subject")
  const description = formData.get("description")
  const file = formData.get('pdf') // PDF blob/file

  // ✅ Fallback values
  const finalSubject = subject || `${institude} has sent you a certificate`
  const finalDescription = description || `Dear ${recieverName},<br><br>Congratulations! Please find your certificate attached.`

  // ✅ Error checking
  if (!recieverEmail || !file) {
    return Response.json({ success: false, error: "Missing email or PDF file" }, { status: 400 })
  }

  try {
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const data = await resend.emails.send({
      from: `${institude} <onboarding@resend.dev>`, // Make sure this domain is verified in Resend
      to: [recieverEmail],
      subject: finalSubject,
      html: `
        <p>Dear ${recieverName},</p>
        <p>${finalDescription}</p>
        <p>Best regards,<br>${institude}</p>
      `,
      attachments: [
        {
          filename: 'certificate.pdf',
          content: buffer.toString('base64'),
          type: 'application/pdf',
        },
      ],
    })

    return Response.json({ success: true, data })
  } catch (error) {
    console.error("❌ Resend Email Error:", error)
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}
