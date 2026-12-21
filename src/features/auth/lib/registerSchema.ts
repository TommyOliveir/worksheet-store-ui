import { z } from "zod";
import { PASSWORD_MIN_LENGTH } from "@/features/auth/constants/password";

// The fields of a new account: the sign-up form and the school sign-up form
// both collect them.
export const registerSchema = z.object({
  fullName: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email"),
  password: z
    .string()
    .min(
      PASSWORD_MIN_LENGTH,
      `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
    ),
});
