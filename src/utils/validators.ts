import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export type LoginFormData = z.infer<typeof loginSchema>

export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export function validatePassword(password: string): boolean {
  return password.length >= 6
}

export function validatePhone(phone: string): boolean {
  return phone.length >= 10
}

export function validateRequired(value: string): boolean {
  return value.trim().length > 0
}

export function validateName(name: string): boolean {
  return name.trim().length >= 3
}

export function getErrorMessage(field: string, rule: string): string {
  const messages: Record<string, Record<string, string>> = {
    email: {
      required: 'Email harus diisi',
      invalid: 'Format email tidak valid'
    },
    password: {
      required: 'Password harus diisi',
      minLength: 'Password minimal 6 karakter'
    },
    name: {
      required: 'Nama harus diisi',
      minLength: 'Nama minimal 3 karakter'
    },
    phone: {
      required: 'Nomor telepon harus diisi',
      invalid: 'Nomor telepon minimal 10 digit'
    }
  }

  return messages[field]?.[rule] || 'Data tidak valid'
}
