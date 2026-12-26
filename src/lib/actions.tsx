"use server";

import { currentUser } from "@clerk/nextjs/server";
import { checkBotId } from "botid/server";
import { updateTag } from "next/cache";
import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";
import { ContactEmail } from "./contact-email";
import { GUEST_BOOK_TAG } from "./guest-book";
import { prisma } from "./prisma";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  /** What was submitted, so a failed form can be filled in again. */
  values?: Record<string, string>;
};

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be at most 50 characters"),
  email: z
    .email("Please enter a valid email address")
    .max(100, "Email must be at most 100 characters"),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message")
    .max(1000, "Message must be at most 1000 characters"),
});

export async function sendMessage(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = Object.fromEntries(
    ["name", "email", "message"].map((name) => [
      name,
      String(formData.get(name) ?? ""),
    ]),
  );
  const { isBot } = await checkBotId();
  if (isBot) {
    return {
      status: "error",
      message: `Your message looked automated, so it was not sent. Please email ${site.email} instead.`,
      values,
    };
  }

  const result = contactSchema.safeParse(values);
  if (!result.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: z.flattenError(result.error).fieldErrors,
      values,
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  // Resend reports failures in `error` instead of throwing.
  const { error } = await resend.emails.send({
    from: "Portfolio Contact Form <onboarding@resend.dev>",
    to: site.email,
    subject: `${result.data.name} has reached out!`,
    replyTo: result.data.email,
    react: <ContactEmail {...result.data} />,
  });
  if (error) {
    console.error("Contact email failed", error);
    return {
      status: "error",
      message: "Your message was not sent. Please try again or email directly.",
      values,
    };
  }
  return {
    status: "success",
    message: "Message sent. Thanks for reaching out!",
  };
}

const guestBookSchema = z
  .string()
  .trim()
  .min(3, "Write at least 3 characters")
  .max(140, "Keep it to 140 characters");

export async function signGuestBook(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await currentUser();
  if (!user) return { status: "error", message: "Sign in to leave a message." };

  const result = guestBookSchema.safeParse(formData.get("message"));
  if (!result.success) {
    return { status: "error", message: result.error.issues[0].message };
  }

  const lastMinute = new Date(Date.now() - 60_000);
  const recentEntry = await prisma.guestBookEntry.findFirst({
    where: { userId: user.id, createdAt: { gt: lastMinute } },
  });
  if (recentEntry) {
    return {
      status: "error",
      message: "Please wait a minute between messages.",
    };
  }

  const profile = {
    name: user.username ?? user.firstName ?? "Anonymous",
    image: user.imageUrl,
  };
  await prisma.user.upsert({
    where: { id: user.id },
    create: { id: user.id, ...profile },
    update: profile,
  });
  await prisma.guestBookEntry.create({
    data: { message: result.data, userId: user.id },
  });

  updateTag(GUEST_BOOK_TAG);
  return { status: "success", message: "Thanks for signing!" };
}
