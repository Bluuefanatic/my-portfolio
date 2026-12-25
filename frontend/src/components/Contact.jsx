import { useRef, useState } from 'react'
import { contactInfo } from '../data/contact'
import styles from './Contact.module.css'

const EMPTY_FORM = { name: '', email: '', type: '', budget: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validateForm = (data) => {
    const errors = {}
    if (data.name.trim().length < 2) errors.name = 'Please enter your name.'
    if (!EMAIL_PATTERN.test(data.email.trim())) errors.email = 'Please enter a valid email.'
    if (!data.type) errors.type = 'Please choose what this is about.'
    if (data.message.trim().length < 10) errors.message = 'Please write at least 10 characters.'
    return errors
}

const Field = ({ id, label, error, children }) => (
    <div className={`${styles.field} ${error ? styles.fieldInvalid : ''}`}>
        <label htmlFor={id}>{label}</label>
        {children}
        {error && <span className={styles.errorMsg} id={`${id}-error`}>{error}</span>}
    </div>
)

const Contact = ({ profile }) => {
    const [formData, setFormData] = useState(EMPTY_FORM)
    const [errors, setErrors] = useState({})
    const [statusMessage, setStatusMessage] = useState('')
    const [isSending, setIsSending] = useState(false)
    const isSendingRef = useRef(false)
    const formRef = useRef(null)

    const showErrors = (nextErrors) => {
        setErrors(nextErrors)
        setStatusMessage('Please fix the errors above.')
        const firstInvalid = Object.keys(EMPTY_FORM).find((name) => nextErrors[name])
        if (firstInvalid) formRef.current.elements[firstInvalid].focus()
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        // The ref blocks repeat clicks that land before React re-renders
        if (isSendingRef.current) return

        const formErrors = validateForm(formData)
        if (Object.keys(formErrors).length > 0) {
            showErrors(formErrors)
            return
        }

        isSendingRef.current = true
        setIsSending(true)
        setErrors({})
        setStatusMessage('Sending...')

        try {
            const API_BASE = import.meta.env.VITE_API_URL || ''
            const response = await fetch(`${API_BASE}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })
            const data = await response.json()

            if (response.ok) {
                setStatusMessage('Thanks! Your message has been sent. I will follow up soon.')
                setFormData(EMPTY_FORM)
            } else if (response.status === 400 && data.details) {
                showErrors(data.details)
            } else if (response.status === 429) {
                setStatusMessage(data.message)
            } else {
                setStatusMessage('Sorry, your message was not sent. Please email me directly.')
            }
        } catch (err) {
            console.error('Contact form error:', err)
            setStatusMessage('Sorry, your message was not sent. Please email me directly.')
        } finally {
            isSendingRef.current = false
            setIsSending(false)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    }

    const control = (name) => ({
        id: name,
        name,
        value: formData[name],
        onChange: handleChange,
        'aria-invalid': errors[name] ? true : undefined,
        'aria-describedby': errors[name] ? `${name}-error` : undefined,
    })

    const options = (list) => list.map((option) => (
        <option key={option.value} value={option.value}>{option.label}</option>
    ))

    return (
        <section className={styles.contact} id="contact" aria-labelledby="contact-title">
            <div>
                <h2 id="contact-title">{contactInfo.title}</h2>
                <p>{contactInfo.description}</p>
                <div className="actions">
                    <a className="btn btnSolid" href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
            </div>
            <form className={styles.contactForm} ref={formRef} onSubmit={handleSubmit} noValidate>
                <Field id="name" label="Full name" error={errors.name}>
                    <input className={styles.input} type="text" autoComplete="name" maxLength={100} required {...control('name')} />
                </Field>
                <Field id="email" label="Email address" error={errors.email}>
                    <input className={styles.input} type="email" autoComplete="email" maxLength={255} required {...control('email')} />
                </Field>
                <Field id="type" label="What is this about?" error={errors.type}>
                    <select className={styles.select} required {...control('type')}>{options(contactInfo.projectTypes)}</select>
                </Field>
                <Field id="budget" label="Budget (optional)" error={errors.budget}>
                    <select className={styles.select} {...control('budget')}>{options(contactInfo.budgetRanges)}</select>
                </Field>
                <Field id="message" label="Message" error={errors.message}>
                    <textarea
                        className={styles.textarea}
                        maxLength={5000}
                        placeholder="Tell me about the role or project, and your timeline."
                        required
                        {...control('message')}
                    />
                </Field>
                <button className="btn btnSolid" type="submit" aria-disabled={isSending}>
                    {isSending ? 'Sending...' : 'Send message'}
                </button>
                <div className={styles.formSuccess} role="status">{statusMessage}</div>
            </form>
        </section>
    )
}

export default Contact
