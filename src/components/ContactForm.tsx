"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, Search, Loader2, AlertCircle } from "lucide-react";
import PhoneInput, { getCountries, getCountryCallingCode, isValidPhoneNumber, type Country } from "react-phone-number-input";
import en from "react-phone-number-input/locale/en.json";
import "react-phone-number-input/style.css";
import { cn } from "@/lib/utils";
import { serviceOptions } from "@/data/site";

const services = serviceOptions;

const currencies = [
  { code: "USD", symbol: "$", min: 1000, max: 150000, step: 1000, labelMin: "1k", labelMax: "150k+" },
  { code: "EUR", symbol: "€", min: 1000, max: 150000, step: 1000, labelMin: "1k", labelMax: "150k+" },
  { code: "GBP", symbol: "£", min: 1000, max: 150000, step: 1000, labelMin: "1k", labelMax: "150k+" },
  { code: "INR", symbol: "₹", min: 50000, max: 10000000, step: 10000, labelMin: "50k", labelMax: "1Cr+" },
];

const fieldBase =
  "h-[52px] w-full rounded-xl border bg-white px-4 text-[16px] text-ink placeholder:text-subtle outline-none transition-colors";
const fieldState = (hasError: boolean) =>
  hasError ? "border-red-500 focus:border-red-500" : "border-line-strong focus:border-ink";

function Label({ htmlFor, children, optional }: { htmlFor?: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2.5 flex items-center justify-between text-[14px] font-medium text-ink">
      {children}
      {optional && <span className="text-[13px] font-normal text-subtle">Optional</span>}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[13px] text-red-600">
      {message}
    </p>
  );
}

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    details: "",
    otherService: "",
    website_url: "", // honeypot: hidden from people, bots fill it in
  });

  const [currency, setCurrency] = useState(currencies[0]);
  const [budget, setBudget] = useState(currencies[0].min);
  const [phone, setPhone] = useState<string | undefined>();
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [country, setCountry] = useState<Country>("IN");
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCountryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCountries = getCountries().filter((c) => {
    const name = en[c as keyof typeof en]?.toLowerCase() || "";
    return name.includes(countrySearch.toLowerCase()) || getCountryCallingCode(c).includes(countrySearch);
  });

  const update = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const toggleService = (service: string) => {
    setSelectedServices((prev) => (prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]));
    if (errors.services) {
      setErrors((prev) => {
        const rest = { ...prev };
        delete rest.services;
        return rest;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Please tell us your name.";
    if (!formData.email.trim()) newErrors.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "That email doesn't look right.";
    if (phone && !isValidPhoneNumber(phone)) newErrors.phone = "That phone number doesn't look right.";
    if (selectedServices.length === 0) newErrors.services = "Select at least one service.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        phone,
        services: selectedServices.includes("Other")
          ? [...selectedServices.filter((s) => s !== "Other"), `Other: ${formData.otherService}`]
          : selectedServices,
        budget: `${currency.symbol}${budget.toLocaleString()} (${currency.code})`,
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to send your inquiry. Please try again later.");
      }

      setIsSubmitted(true);
      setFormData({ name: "", email: "", company: "", details: "", otherService: "", website_url: "" });
      setPhone(undefined);
      setSelectedServices([]);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="flex min-h-[520px] flex-col items-start justify-center rounded-[28px] bg-white p-10 ring-1 ring-line md:p-14"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white">
          <Check size={26} strokeWidth={2} aria-hidden="true" />
        </span>
        <h2 className="type-h3 mt-8 text-[32px]">Thanks, we&apos;ve got your message.</h2>
        <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted">
          Someone from our team will read it and get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setIsSubmitted(false)}
          className="mt-10 border-b border-line-strong pb-1 text-[15px] font-medium text-ink hover:border-ink"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <div className="rounded-[28px] bg-white p-6 ring-1 ring-line sm:p-10 md:p-12">
      <form onSubmit={handleSubmit} noValidate className="relative space-y-8">
        {/* Honeypot field: visually hidden, ignored by real users */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Leave this empty
            <input type="text" name="website_url" tabIndex={-1} autoComplete="off" value={formData.website_url} onChange={update("website_url")} />
          </label>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <Label htmlFor="contact-name">Full name</Label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              value={formData.name}
              onChange={update("name")}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={cn(fieldBase, fieldState(!!errors.name))}
            />
            <FieldError id="contact-name-error" message={errors.name} />
          </div>
          <div>
            <Label htmlFor="contact-email">Email</Label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              placeholder="jane@company.com"
              value={formData.email}
              onChange={update("email")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={cn(fieldBase, fieldState(!!errors.email))}
            />
            <FieldError id="contact-email-error" message={errors.email} />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <Label htmlFor="contact-company" optional>Company / website</Label>
            <input
              id="contact-company"
              type="text"
              autoComplete="organization"
              placeholder="company.com"
              value={formData.company}
              onChange={update("company")}
              className={cn(fieldBase, fieldState(false))}
            />
          </div>

          <div ref={dropdownRef} className="relative">
            <Label htmlFor="contact-phone" optional>Phone</Label>
            <div
              className={cn(
                "flex h-[52px] items-center rounded-xl border bg-white pl-1.5 transition-colors focus-within:border-ink",
                errors.phone ? "border-red-500" : "border-line-strong"
              )}
            >
              <button
                type="button"
                onClick={() => setIsCountryOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={isCountryOpen}
                aria-label={`Country code: ${en[country as keyof typeof en]} +${getCountryCallingCode(country)}`}
                className="flex h-10 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-[15px] text-ink hover:bg-paper"
              >
                +{getCountryCallingCode(country)}
                <ChevronDown size={14} className={cn("text-subtle transition-transform", isCountryOpen && "rotate-180")} aria-hidden="true" />
              </button>
              <span className="h-6 w-px bg-line-strong" aria-hidden="true" />
              <div className="flex-1">
                <PhoneInput
                  id="contact-phone"
                  defaultCountry={country}
                  country={country}
                  international={false}
                  value={phone}
                  onChange={setPhone}
                  placeholder="98765 43210"
                  className="custom-phone-input"
                  aria-invalid={!!errors.phone}
                />
              </div>
            </div>
            <FieldError id="contact-phone-error" message={errors.phone} />

            <AnimatePresence>
              {isCountryOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full z-30 mt-2 w-full min-w-[280px] overflow-hidden rounded-xl bg-white shadow-[0_20px_60px_-15px_rgba(11,13,18,0.3)] ring-1 ring-line"
                >
                  <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                    <Search size={15} className="text-subtle" aria-hidden="true" />
                    <input
                      autoFocus
                      type="text"
                      aria-label="Search countries"
                      placeholder="Search country"
                      value={countrySearch}
                      onChange={(e) => setCountrySearch(e.target.value)}
                      className="w-full bg-transparent text-[15px] outline-none placeholder:text-subtle"
                    />
                  </div>
                  <ul role="listbox" aria-label="Countries" className="scrollbar-thin max-h-64 overflow-y-auto py-1.5">
                    {filteredCountries.map((c) => (
                      <li key={c} role="option" aria-selected={country === c}>
                        <button
                          type="button"
                          onClick={() => {
                            setCountry(c);
                            setIsCountryOpen(false);
                            setCountrySearch("");
                          }}
                          className={cn(
                            "flex w-full items-center justify-between px-4 py-2.5 text-left text-[14px] hover:bg-paper",
                            country === c ? "text-ink font-medium" : "text-muted"
                          )}
                        >
                          <span>{en[c as keyof typeof en]}</span>
                          <span className="tabular-nums text-subtle">+{getCountryCallingCode(c)}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <fieldset>
          <legend className="mb-3 text-[14px] font-medium text-ink">What can we help with?</legend>
          <div className="flex flex-wrap gap-2" aria-describedby={errors.services ? "contact-services-error" : undefined}>
            {services.map((service) => {
              const selected = selectedServices.includes(service);
              return (
                <button
                  key={service}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleService(service)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-[14px] transition-colors",
                    selected ? "border-ink bg-ink text-white" : "border-line-strong text-ink hover:border-ink"
                  )}
                >
                  {service}
                </button>
              );
            })}
          </div>
          <FieldError id="contact-services-error" message={errors.services} />

          <AnimatePresence>
            {selectedServices.includes("Other") && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <label htmlFor="contact-other" className="sr-only">Describe your project type</label>
                <input
                  id="contact-other"
                  type="text"
                  placeholder="Tell us what you're building"
                  value={formData.otherService}
                  onChange={update("otherService")}
                  className={cn(fieldBase, fieldState(false), "mt-3")}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </fieldset>

        <fieldset>
          <div className="mb-4 flex items-center justify-between gap-4">
            <legend className="text-[14px] font-medium text-ink">Budget</legend>
            <div className="flex items-center gap-3">
              <label htmlFor="contact-currency" className="sr-only">Currency</label>
              <select
                id="contact-currency"
                value={currency.code}
                onChange={(e) => {
                  const next = currencies.find((c) => c.code === e.target.value) ?? currencies[0];
                  setCurrency(next);
                  setBudget(next.min);
                }}
                className="h-9 rounded-full border border-line-strong bg-white px-3 text-[14px] text-ink outline-none focus:border-ink"
              >
                {currencies.map((c) => (
                  <option key={c.code} value={c.code}>{c.code}</option>
                ))}
              </select>
              <p className="min-w-[110px] text-right text-[18px] font-medium tabular-nums text-ink" aria-live="polite">
                {currency.symbol}
                {budget >= currency.max ? currency.labelMax : budget.toLocaleString()}
              </p>
            </div>
          </div>
          <label htmlFor="contact-budget" className="sr-only">Budget amount</label>
          <input
            id="contact-budget"
            type="range"
            min={currency.min}
            max={currency.max}
            step={currency.step}
            value={budget}
            onChange={(e) => setBudget(parseInt(e.target.value, 10))}
            className="h-1 w-full cursor-pointer appearance-none rounded-full bg-line-strong accent-ink"
          />
          <div className="mt-3 flex justify-between text-[13px] text-subtle">
            <span>{currency.symbol}{currency.labelMin}</span>
            <span>{currency.symbol}{currency.labelMax}</span>
          </div>
        </fieldset>

        <div>
          <Label htmlFor="contact-details" optional>Project details</Label>
          <textarea
            id="contact-details"
            rows={5}
            placeholder="Goals, timeline, links, anything that helps us understand the project."
            value={formData.details}
            onChange={update("details")}
            className="w-full resize-none rounded-xl border border-line-strong bg-white px-4 py-3.5 text-[16px] text-ink placeholder:text-subtle outline-none transition-colors focus:border-ink"
          />
        </div>

        <div className="space-y-4 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="group flex h-14 w-full items-center justify-center gap-3 rounded-full bg-ink text-[16px] font-medium text-white transition-colors hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={20} className="animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                Send inquiry
                <ArrowUpRight size={18} strokeWidth={1.75} className="transition-transform group-hover:rotate-45" aria-hidden="true" />
              </>
            )}
          </button>

          <AnimatePresence>
            {submitError && (
              <motion.p
                role="alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-700"
              >
                <AlertCircle size={16} aria-hidden="true" />
                {submitError}
              </motion.p>
            )}
          </AnimatePresence>

          <p className="text-center text-[13px] text-subtle">
            We reply within 24 hours. We only use your details to get back to you.
          </p>
        </div>
      </form>
    </div>
  );
}
