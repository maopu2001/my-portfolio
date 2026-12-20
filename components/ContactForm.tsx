"use client";

import { useState } from "react";
import * as z from "zod";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { MaskReveal } from "@/components/animations/MaskReveal";
import { BEAT, DURATION, EASE_EDITORIAL, EASE_OUT, revealTransform } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PhoneInput } from "@/components/ui/phone-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { isValidPhoneNumber } from "react-phone-number-input";

const formSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Full Name must be at least 2 characters"),
    email: z.string().trim().email("Please enter a valid email address"),
    phoneNumber: z.string().trim().default(""),
    organization: z.string().trim(),
    subject: z.string().min(1, "Please select an inquiry subject"),
    customSubject: z.string().trim(),
    message: z
      .string()
      .trim()
      .min(10, "Message must be at least 10 characters"),
  })
  .refine(
    (data) => {
      if (data.subject === "Other") {
        return data.customSubject.length >= 2;
      }
      return true;
    },
    {
      message: "Please specify your subject (at least 2 characters)",
      path: ["customSubject"],
    },
  )
  .refine(
    (data) => {
      if (data.phoneNumber && data.phoneNumber.length > 0) {
        return isValidPhoneNumber(data.phoneNumber);
      }
      return true;
    },
    {
      message: "Please enter a valid phone number",
      path: ["phoneNumber"],
    },
  );

type FormValues = z.infer<typeof formSchema>;

const subjects = [
  "University Lecturer / Academic Position",
  "Higher Studies / Scholarship Opportunity",
  "Research Collaboration",
  "Teaching / Curriculum Discussion",
  "Side Project / Technical Inquiry",
  "General Inquiry",
  "Other",
] as const;

const initialValues: FormValues = {
  fullName: "",
  email: "",
  phoneNumber: "",
  organization: "",
  subject: "",
  customSubject: "",
  message: "",
};

export function ContactForm() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormValues, string>>
  >({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const handleChange = (field: keyof FormValues, value: string) => {
    setSubmitError(null);
    setFormData((prev) => {
      const next: FormValues = {
        ...prev,
        [field]: value,
        ...(field === "subject" && value !== "Other"
          ? { customSubject: "" }
          : {}),
      };

      if (hasAttemptedSubmit) {
        const validation = formSchema.safeParse(next);
        if (validation.success) {
          setErrors({});
        } else {
          const mappedErrors: Partial<Record<keyof FormValues, string>> = {};
          for (const issue of validation.error.issues) {
            const key = issue.path[0] as keyof FormValues;
            if (!mappedErrors[key]) {
              mappedErrors[key] = issue.message;
            }
          }
          setErrors(mappedErrors);
        }
      }

      return next;
    });
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);

    const validation = formSchema.safeParse(formData);
    if (!validation.success) {
      const mappedErrors: Partial<Record<keyof FormValues, string>> = {};
      for (const issue of validation.error.issues) {
        const key = issue.path[0] as keyof FormValues;
        if (!mappedErrors[key]) {
          mappedErrors[key] = issue.message;
        }
      }
      setErrors(mappedErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validation.data),
      });

      const resData = await response.json();

      if (!response.ok) {
        throw new Error(
          resData?.error || "Failed to send message. Please try again later.",
        );
      }

      setSubmittedData(validation.data);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Failed to send message. Please check your network or try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(initialValues);
    setErrors({});
    setSubmitError(null);
    setHasAttemptedSubmit(false);
    setSubmittedData(null);
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {submittedData ? (
        <motion.div
          key="success"
          initial={{
            opacity: 0,
            transform: shouldReduceMotion
              ? revealTransform(0, 0)
              : `${revealTransform(0, 10)} scale(0.98)`,
          }}
          animate={{
            opacity: 1,
            transform: `${revealTransform(0, 0)} scale(1)`,
          }}
          exit={{
            opacity: 0,
            transition: { duration: DURATION.popover, ease: EASE_OUT },
          }}
          transition={{
            duration: shouldReduceMotion ? DURATION.popover : DURATION.modal,
            ease: EASE_OUT,
          }}
          className="space-y-3 rounded-2xl border border-border bg-card p-6 text-center shadow-sm sm:p-8"
        >
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-green-500/20 text-green-600 dark:text-green-400">
            <svg
              viewBox="0 0 32 32"
              className="size-8"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <motion.circle
                cx="16"
                cy="16"
                r="13"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: shouldReduceMotion ? BEAT.micro : BEAT.editorial,
                  ease: EASE_EDITORIAL,
                }}
              />
              <motion.path
                d="M10.5 16.5l3.7 3.7 7.3-7.9"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: shouldReduceMotion ? BEAT.micro : 0.42,
                  delay: shouldReduceMotion ? 0 : 0.18,
                  ease: EASE_EDITORIAL,
                }}
              />
            </svg>
          </div>
          <div className="space-y-1 sm:space-y-2">
            <h3 className="font-serif text-xl font-bold text-foreground sm:text-2xl">
              <MaskReveal trigger="mount" delay={0.1}>
                Thank you, {submittedData.fullName}!
              </MaskReveal>
            </h3>
            <p className="mx-auto max-w-2xl text-sm text-muted-foreground">
              Your message regarding{" "}
              <span className="font-semibold text-foreground">
                {submittedData.subject === "Other"
                  ? submittedData.customSubject
                  : submittedData.subject}
              </span>{" "}
              has been received.
            </p>
          </div>

          <div className="mx-auto max-w-md space-y-1.5 rounded-xl border border-border bg-muted/30 p-4 text-left font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">From:</span>
              <span className="font-medium text-foreground">
                {submittedData.email}
              </span>
            </div>
            {submittedData.phoneNumber && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phone:</span>
                <span className="text-foreground">
                  {submittedData.phoneNumber}
                </span>
              </div>
            )}
            {submittedData.organization && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Organization:</span>
                <span className="text-foreground">
                  {submittedData.organization}
                </span>
              </div>
            )}
          </div>

          <p className="mx-auto text-xs text-muted-foreground">
            I typically respond within 24–48 hours.
          </p>

          <div className="pt-2">
            <Button
              onClick={handleReset}
              variant="outline"
              className="cursor-pointer"
            >
              Send Another Message
            </Button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: DURATION.popover, ease: EASE_OUT },
          }}
          transition={{ duration: DURATION.popover, ease: EASE_OUT }}
          onSubmit={handleSubmit}
          noValidate
          className="space-y-3.5 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5 md:p-6"
        >
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label
            htmlFor="fullName"
            className="font-mono text-xs font-medium text-foreground"
          >
            Full Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="fullName"
            className="text-sm"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            aria-invalid={hasAttemptedSubmit ? !!errors.fullName : false}
            aria-describedby={
              hasAttemptedSubmit && errors.fullName
                ? "fullName-error"
                : undefined
            }
          />
          {hasAttemptedSubmit && errors.fullName && (
            <p
              id="fullName-error"
              className="fade-enter font-mono text-xs text-destructive"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="email"
            className="font-mono text-xs font-medium text-foreground"
          >
            Email Address <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            className="text-sm"
            type="email"
            placeholder="contact@example.com"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={hasAttemptedSubmit ? !!errors.email : false}
            aria-describedby={
              hasAttemptedSubmit && errors.email ? "email-error" : undefined
            }
          />
          {hasAttemptedSubmit && errors.email && (
            <p id="email-error" className="fade-enter font-mono text-xs text-destructive">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label
            htmlFor="phoneNumber"
            className="font-mono text-xs text-muted-foreground"
          >
            Contact Number{" "}
            <span className="font-normal text-muted-foreground">
              (Optional)
            </span>
          </Label>
          <PhoneInput
            id="phoneNumber"
            className="*:text-sm"
            placeholder="01XXXXXXXXX"
            value={formData.phoneNumber}
            defaultCountry="BD"
            onChange={(val) => handleChange("phoneNumber", val || "")}
          />
          {hasAttemptedSubmit && errors.phoneNumber && (
            <p className="fade-enter font-mono text-xs text-destructive">
              {errors.phoneNumber}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="organization"
            className="font-mono text-xs text-muted-foreground"
          >
            Organization{" "}
            <span className="font-normal text-muted-foreground">
              (Optional)
            </span>
          </Label>
          <Input
            id="organization"
            className="text-sm"
            placeholder="University or Company"
            value={formData.organization}
            onChange={(e) => handleChange("organization", e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="subject"
          className="font-mono text-xs font-medium text-foreground"
        >
          Subject <span className="text-destructive">*</span>
        </Label>
        <Select
          value={formData.subject}
          onValueChange={(val) => handleChange("subject", val || "")}
        >
          <SelectTrigger
            id="subject"
            className="w-full text-left"
            aria-invalid={hasAttemptedSubmit ? !!errors.subject : false}
          >
            <SelectValue placeholder="Select a topic of inquiry..." />
          </SelectTrigger>
          <SelectContent>
            {subjects.map((sub) => (
              <SelectItem key={sub} value={sub} className="text-sm">
                {sub}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {hasAttemptedSubmit && errors.subject && (
          <p id="subject-error" className="fade-enter font-mono text-xs text-destructive">
            {errors.subject}
          </p>
        )}
      </div>

      <AnimatePresence>
        {formData.subject === "Other" && (
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, height: 0 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, height: "auto" }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, height: 0 }
            }
            transition={{
              duration: shouldReduceMotion
                ? DURATION.popover
                : DURATION.dropdown,
              ease: EASE_OUT,
            }}
            className="space-y-1.5 overflow-hidden"
          >
            <Label
              htmlFor="customSubject"
              className="font-mono text-xs font-medium text-foreground"
            >
              Specify Subject <span className="text-destructive">*</span>
            </Label>
            <Input
              id="customSubject"
              className="text-sm"
              placeholder="What would you like to discuss?"
              value={formData.customSubject}
              onChange={(e) => handleChange("customSubject", e.target.value)}
              aria-invalid={hasAttemptedSubmit ? !!errors.customSubject : false}
              aria-describedby={
                hasAttemptedSubmit && errors.customSubject
                  ? "customSubject-error"
                  : undefined
              }
            />
            {hasAttemptedSubmit && errors.customSubject && (
              <p
                id="customSubject-error"
                className="fade-enter font-mono text-xs text-destructive"
              >
                {errors.customSubject}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-1.5">
        <Label
          htmlFor="message"
          className="font-mono text-xs font-medium text-foreground"
        >
          Message <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="message"
          className="text-sm"
          rows={3}
          placeholder="Share details about the academic/Lecturer position, research collaboration, or question..."
          value={formData.message}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-invalid={hasAttemptedSubmit ? !!errors.message : false}
          aria-describedby={
            hasAttemptedSubmit && errors.message ? "message-error" : undefined
          }
        />
        {hasAttemptedSubmit && errors.message && (
          <p id="message-error" className="fade-enter font-mono text-xs text-destructive">
            {errors.message}
          </p>
        )}
      </div>

      {submitError && (
        <div className="rounded-xl border border-destructive/30 bg-background/50 p-3 font-mono text-xs text-destructive">
          {submitError}
        </div>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="min-h-[44px] w-full min-w-36 cursor-pointer sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          "Send Message"
        )}
      </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
