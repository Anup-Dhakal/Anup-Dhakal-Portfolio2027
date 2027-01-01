"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import ReCAPTCHA from "react-google-recaptcha";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() ?? "";
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() ?? "";
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() ?? "";
const captchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() ?? "";

const configured = Boolean(serviceId && templateId && publicKey);
const requiresCaptcha = Boolean(captchaSiteKey);
const enabled =
  configured && (process.env.NODE_ENV !== "production" || requiresCaptcha);
const defaultValues: ContactValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

type Feedback = { kind: "success" | "error"; text: string };

export function ContactForm() {
  const captchaRef = useRef<ReCAPTCHA>(null);
  const sendingRef = useRef(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues,
  });

  async function onSubmit(values: ContactValues) {
    if (!enabled || sendingRef.current) return;

    setFeedback(null);

    if (values.website) {
      setFeedback({
        kind: "error",
        text: "Unable to submit. Please use the direct email link.",
      });
      return;
    }

    if (requiresCaptcha && !captchaToken) {
      setFeedback({
        kind: "error",
        text: "Please complete the verification before sending.",
      });
      return;
    }

    sendingRef.current = true;

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
          ...(requiresCaptcha && captchaToken
            ? { "g-recaptcha-response": captchaToken }
            : {}),
        },
        {
          publicKey,
          blockHeadless: true,
          limitRate: {
            id: "anup-portfolio-contact",
            throttle: process.env.NODE_ENV === "development" ? 3000 : 15000,
          },
        },
      );
      reset();
      setFeedback({
        kind: "success",
        text: "Your message was sent successfully. Thank you for getting in touch!",
      });
    } catch (error: unknown) {
      if (process.env.NODE_ENV === "development") {
        console.error("EmailJS error:", error);
      }
      const rateLimited =
        typeof error === "object" &&
        error !== null &&
        "status" in error &&
        error.status === 429;

      setFeedback({
        kind: "error",
        text: rateLimited
          ? "Please wait a little before sending another message."
          : "Your message could not be sent. Please try again or contact me directly by email.",
      });
    } finally {
      sendingRef.current = false;
      setCaptchaToken(null);
      captchaRef.current?.reset();
    }
  }

  return (
    <form
      onSubmit={(event) => {
        void handleSubmit(onSubmit, () => setFeedback(null))(event);
      }}
      aria-busy={isSubmitting}
      noValidate
      className="min-w-0 border border-border bg-background p-5 sm:p-7"
      aria-label="Send a message"
    >
      <h3 className="text-lg font-semibold">Send a message</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        All fields are required.
      </p>

      {!enabled && (
        <p
          role="status"
          className="mt-4 border border-border bg-muted p-3 text-sm text-muted-foreground"
        >
          The contact form is currently unavailable. You can still reach me
          directly by email.
        </p>
      )}

      <fieldset
        disabled={!enabled || isSubmitting}
        className="mt-6 min-w-0 space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <Label htmlFor="contact-name">Name</Label>
            <Input
              id="contact-name"
              autoComplete="name"
              maxLength={100}
              placeholder="Your name"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              {...register("name")}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="text-sm text-destructive"
              >
                {errors.name.message}
              </p>
            )}
          </div>
          <div className="min-w-0 space-y-2">
            <Label htmlFor="contact-email">Email</Label>
            <Input
              id="contact-email"
              type="email"
              autoComplete="email"
              maxLength={254}
              placeholder="you@example.com"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              {...register("email")}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="text-sm text-destructive"
              >
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-subject">Subject</Label>
          <Input
            id="contact-subject"
            maxLength={150}
            placeholder="Project, opportunity or question"
            required
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={
              errors.subject ? "contact-subject-error" : undefined
            }
            {...register("subject")}
          />
          {errors.subject && (
            <p
              id="contact-subject-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {errors.subject.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-message">Message</Label>
          <Textarea
            id="contact-message"
            rows={6}
            maxLength={3000}
            placeholder="Tell me what you have in mind."
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            className="min-h-32 resize-y"
            {...register("message")}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {errors.message.message}
            </p>
          )}
        </div>

        <div hidden aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        {enabled && requiresCaptcha && (
          <div className="min-w-0 space-y-2">
            <ReCAPTCHA
              ref={captchaRef}
              sitekey={captchaSiteKey}
              size="compact"
              onChange={setCaptchaToken}
              onExpired={() => {
                setCaptchaToken(null);
                setFeedback({
                  kind: "error",
                  text: "Verification expired. Please complete it again.",
                });
              }}
              onErrored={() => {
                setCaptchaToken(null);
                setFeedback({
                  kind: "error",
                  text: "Verification is unavailable. Please use direct email or try again.",
                });
              }}
            />
            <p className="text-xs text-muted-foreground">
              The form uses Google reCAPTCHA for spam protection and EmailJS for
              email delivery.
            </p>
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={!enabled || isSubmitting}
          className="w-full rounded-none sm:w-auto"
        >
          {isSubmitting ? "Sending..." : "Send message"}
        </Button>
      </fieldset>

      <div role="status" aria-live="polite" aria-atomic="true">
        {feedback && (
          <p
            className={
              feedback.kind === "error"
                ? "mt-4 border border-destructive/40 p-3 text-sm text-destructive"
                : "mt-4 border border-primary/40 bg-accent p-3 text-sm text-accent-foreground"
            }
          >
            {feedback.text}
          </p>
        )}
      </div>
    </form>
  );
}
