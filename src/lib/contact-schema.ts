import { z } from "zod"

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Use at most 100 characters."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email address is too long."),
  subject: z.string().trim().min(3, "Enter a subject.").max(150, "Use at most 150 characters."),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(3000, "Use at most 3,000 characters."),
  website: z.string().max(255),
})

export type ContactValues = z.infer<typeof contactSchema>
