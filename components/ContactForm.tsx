"use client";

import { useState } from "react";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";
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
  "General Inquiry",
  "Career / Job Opportunity",
  "Academic / Higher Studies Opportunity",
  "Research Opportunity / Collaboration",
  "Freelance / Software Development",
  "Technical Discussion / Mentorship",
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

  if (submittedData) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-3 text-center shadow-sm">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-green-500/30 text-green-600">
          <CheckCircle2 className="size-8" />
        </div>
        <div className="space-y-1 sm:space-y-2">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
            Thank you, {submittedData.fullName}!
          </h3>
          <p className="text-sm text-muted-foreground mx-auto max-w-2xl">
            Your message regarding{" "}
            <span className="font-semibold text-foreground">
              {submittedData.subject === "Other"
                ? submittedData.customSubject
                : submittedData.subject}
            </span>{" "}
            has been received.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-muted/30 p-4 text-left font-mono text-xs space-y-1.5 max-w-md mx-auto">
          <div className="flex justify-between">
            <span className="text-muted-foreground">From:</span>
            <span className="text-foreground font-medium">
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

        <p className="text-xs text-muted-foreground mx-auto">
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
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-card p-4 sm:p-6 md:p-8 space-y-5 shadow-sm"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label
            htmlFor="fullName"
            className="text-xs font-mono text-foreground font-medium"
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
              className="text-xs text-destructive font-mono"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-xs font-mono text-foreground font-medium"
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
            <p id="email-error" className="text-xs text-destructive font-mono">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label
            htmlFor="phoneNumber"
            className="text-xs font-mono text-muted-foreground"
          >
            Contact Number{" "}
            <span className="text-muted-foreground font-normal">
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
            <p className="text-xs text-destructive font-mono">
              {errors.phoneNumber}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="organization"
            className="text-xs font-mono text-muted-foreground"
          >
            Organization{" "}
            <span className="text-muted-foreground font-normal">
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

      <div className="space-y-2">
        <Label
          htmlFor="subject"
          className="text-xs font-mono text-foreground font-medium"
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
          <p id="subject-error" className="text-xs text-destructive font-mono">
            {errors.subject}
          </p>
        )}
      </div>

      <AnimatePresence>
        {formData.subject === "Other" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-2 overflow-hidden"
          >
            <Label
              htmlFor="customSubject"
              className="text-xs font-mono text-foreground font-medium"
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
                className="text-xs text-destructive font-mono"
              >
                {errors.customSubject}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-2">
        <Label
          htmlFor="message"
          className="text-xs font-mono text-foreground font-medium"
        >
          Message <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="message"
          className="text-sm"
          rows={5}
          placeholder="Tell me about your project, idea, or questions..."
          value={formData.message}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-invalid={hasAttemptedSubmit ? !!errors.message : false}
          aria-describedby={
            hasAttemptedSubmit && errors.message ? "message-error" : undefined
          }
        />
        {hasAttemptedSubmit && errors.message && (
          <p id="message-error" className="text-xs text-destructive font-mono">
            {errors.message}
          </p>
        )}
      </div>

      {submitError && (
        <div className="rounded-xl border border-destructive/30 bg-background/50 p-3 text-xs text-destructive font-mono">
          {submitError}
        </div>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto min-w-36 min-h-[44px] cursor-pointer"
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
    </form>
  );
}
