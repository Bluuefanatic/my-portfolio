import nodemailer from 'nodemailer'
import validator from 'validator'

// Initialize email transporter
let transporter = null

// Any Vercel deployment counts, so a wrong NODE_ENV cannot switch on test mode there
const isProduction = () => process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL)

const maskEmail = (email) => {
  if (!email || !email.includes('@')) {
    return 'unset'
  }

  const [localPart, domain] = email.split('@')
  const visibleLocal = localPart.length > 2 ? `${localPart.slice(0, 2)}***` : '***'
  return `${visibleLocal}@${domain}`
}

const initializeEmailTransporter = () => {
  const emailService = process.env.EMAIL_SERVICE || 'gmail'
  const emailUser = process.env.EMAIL_USER
  const emailPass = process.env.EMAIL_PASS

  // In development, use test account
  if (!isProduction() && !emailUser) {
    return null // Will use test mode
  }

  if (emailUser && emailPass) {
    transporter = nodemailer.createTransport({
      service: emailService,
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    })
    console.log(`📧 Email transporter initialized for ${emailService} (${maskEmail(emailUser)})`)
  }

  return transporter
}

const sendContactEmail = async (contactData) => {
  // Initialize transporter if not already done
  if (!transporter && isProduction()) {
    initializeEmailTransporter()
  }

  const { name, email, type, budget, message } = contactData

  // Never report success in production when nothing can be sent
  if (!transporter && isProduction()) {
    throw new Error('Email is not configured: set EMAIL_USER and EMAIL_PASS')
  }

  // Test mode: log and return success
  if (!isProduction()) {
    console.log('📧 [TEST MODE] Contact form email:', {
      to: process.env.CONTACT_EMAIL || 'izirenjoel@gmail.com',
      from: email,
      subject: `New Project Inquiry from ${name}`,
      data: { name, email, type, budget, message },
    })
    return { success: true, mode: 'test' }
  }

  try {
    // Email to portfolio owner
    const recipient = process.env.CONTACT_EMAIL || 'izirenjoel@gmail.com'
    const result = await transporter.sendMail({
      from: `Portfolio Contact <${process.env.EMAIL_USER}>`,
      to: recipient,
      replyTo: email,
      // Subjects are plain text, so undo the HTML escaping
      subject: `New portfolio enquiry from ${validator.unescape(name)}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>From:</strong> ${name} (${email})</p>
        <p><strong>Project Type:</strong> ${type}</p>
        <p><strong>Budget:</strong> ${budget || 'Not given'}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    })

    console.log(`📧 Contact email accepted for ${maskEmail(recipient)}: ${result.response}`)

    // Auto-reply to user (optional)
    if (process.env.SEND_AUTO_REPLY === 'true') {
      await transporter.sendMail({
        from: `${process.env.OWNER_NAME || 'Joel'} <${process.env.EMAIL_USER}>`,
        to: email,
        subject: 'Thank you for your inquiry',
        html: `
          <p>Hi ${name},</p>
          <p>Thank you for reaching out! I've received your message and will get back to you within 48 hours.</p>
          <p>In the meantime, feel free to connect with me on <a href="https://www.linkedin.com/in/joel-iziren">LinkedIn</a>.</p>
          <p>Best regards,<br>${process.env.OWNER_NAME || 'Joel'}</p>
        `,
      })
    }

    return { success: true }
  } catch (error) {
    console.error('Email send error:', error)
    throw new Error('Failed to send email')
  }
}

const verifyEmailConfiguration = async () => {
  if (!transporter) {
    console.warn('⚠️  Email transporter not configured. Contact form messages will fail to send.')
    return false
  }

  try {
    await transporter.verify()
    console.log(`✓ Email transporter verified successfully for ${process.env.EMAIL_SERVICE || 'gmail'} (${maskEmail(process.env.EMAIL_USER)})`)
    return true
  } catch (error) {
    console.error(`✗ Email transporter verification failed for ${process.env.EMAIL_SERVICE || 'gmail'} (${maskEmail(process.env.EMAIL_USER)}):`, error)
    return false
  }
}

export { isProduction, sendContactEmail, initializeEmailTransporter, verifyEmailConfiguration }
