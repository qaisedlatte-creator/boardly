import { z } from "zod";

export const waitlistSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  whatsapp: z
    .string()
    .regex(
      /^[6-9]\d{9}$/,
      "Enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9)"
    ),
  grade: z.enum(["8", "9", "10", "11", "12", "parent"] as const),
  source: z.string().optional(),
});

export type WaitlistFormData = z.infer<typeof waitlistSchema>;
