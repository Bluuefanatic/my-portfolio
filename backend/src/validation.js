import validator from 'validator'

const contactSchema = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 100,
    // Letters and accents from any alphabet, plus common name punctuation.
    pattern: /^[\p{L}\p{M}\p{N} .,'’()-]+$/u,
    error: 'Please enter a name of 2-100 characters without symbols',
  },
  email: {
    required: true,
    maxLength: 255,
    isValid: (value) => validator.isEmail(value),
    error: 'Please provide a valid email address',
  },
  type: {
    required: true,
    enum: ['Job opportunity', 'Web application', 'Frontend development', 'Component library', 'Testing & QA', 'React/Next.js', 'QA & Testing'],
    error: 'Please choose an option from the list',
  },
  budget: {
    required: false,
    enum: ['Under $1k', '$1k-$5k', '$5k-$10k', '$10k-$25k', '$25k-$50k', '$50k-$100k', '$100k+'],
    error: 'Please choose a budget from the list',
  },
  message: {
    required: true,
    minLength: 10,
    maxLength: 5000,
    error: 'Message must be 10-5000 characters',
  },
}

const validateContactForm = (data) => {
  const errors = {}

  Object.keys(contactSchema).forEach((field) => {
    const rules = contactSchema[field]
    const rawValue = data[field]
    const value = typeof rawValue === 'string' ? rawValue.trim() : rawValue

    // Check required
    if (rules.required && !value) {
      errors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`
      return
    }

    // Skip other validations if field is empty and not required
    if (!value) return

    if (typeof value !== 'string') {
      errors[field] = rules.error
      return
    }

    // Check minLength
    if (rules.minLength && value.length < rules.minLength) {
      errors[field] = rules.error
      return
    }

    // Check maxLength
    if (rules.maxLength && value.length > rules.maxLength) {
      errors[field] = rules.error
      return
    }

    // Check pattern
    if (rules.pattern && !rules.pattern.test(value)) {
      errors[field] = rules.error
      return
    }

    if (rules.isValid && !rules.isValid(value)) {
      errors[field] = rules.error
      return
    }

    // Check enum
    if (rules.enum && !rules.enum.includes(value)) {
      errors[field] = rules.error
      return
    }
  })

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export { contactSchema, validateContactForm }
