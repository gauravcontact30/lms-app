import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";
import { env } from "./env";
import { emailOTP } from "better-auth/plugins";
import { resend } from "./resend";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "postgresql", ...etc
  }),
  socialProviders: {
    github: {
      clientId: env.AUTH_GITHUB_CLIENT_ID,
      clientSecret: env.AUTH_GITHUB_SECRET,
    },
  },

  plugins: [
    emailOTP({
      async sendVerificationOTP({ email, otp, type }) {
        //Implement sending the email's OTP here to the user
      await resend.emails.send({
          from: "LMS APP <onboarding@resend.dev>",
          to: [email],
          subject: "LMS APP - Verify your email",
          html: `Your one-time password (OTP) is: <strong>${otp}</strong>`,
        });
      },
    }),
  ],
});
