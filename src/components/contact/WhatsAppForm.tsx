"use client";

import { useId, useState, type FormEvent } from "react";
import { Send } from "lucide-react";

export interface WhatsAppFormLabels {
  title: string;
  subtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  typeLabel: string;
  typePlaceholder: string;
  websiteLabel: string;
  websitePlaceholder: string;
  budgetLabel: string;
  budgetPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  optional: string;
  submit: string;
  note: string;
  privacyLink: string;
  msgGreeting: string;
  msgType: string;
  msgWebsite: string;
  msgBudget: string;
  msgDetails: string;
}

interface WhatsAppFormProps {
  /** Número en formato internacional, solo dígitos. */
  whatsappNumber: string;
  labels: WhatsAppFormLabels;
  types: ReadonlyArray<{ value: string; label: string }>;
  budgets: ReadonlyArray<{ value: string; label: string }>;
  privacyHref: string;
}

function fill(template: string, key: string, value: string): string {
  return template.replace(`{${key}}`, value);
}

const fieldClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-ink/70 px-4 py-3 text-base text-ice placeholder:text-muted/60 transition-colors hover:border-white/20 focus:border-accent/60 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Formulario que NO envía datos a ningún servidor: arma un mensaje con lo que escribe
 * la persona y abre WhatsApp para que ella lo envíe desde su propia cuenta.
 */
export function WhatsAppForm({ whatsappNumber, labels, types, budgets, privacyHref }: WhatsAppFormProps) {
  const uid = useId();
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [website, setWebsite] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const typeLabel = types.find((item) => item.value === type)?.label ?? type;
    const budgetLabel = budgets.find((item) => item.value === budget)?.label ?? "";

    const lines = [fill(labels.msgGreeting, "name", name.trim()), fill(labels.msgType, "type", typeLabel)];
    if (website.trim()) lines.push(fill(labels.msgWebsite, "website", website.trim()));
    if (budgetLabel) lines.push(fill(labels.msgBudget, "budget", budgetLabel));
    if (message.trim()) lines.push(fill(labels.msgDetails, "message", message.trim()));

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const id = (field: string) => `${uid}-${field}`;

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" aria-labelledby={id("title")}>
      <div>
        <h3 id={id("title")} className="text-xl font-bold text-ice">
          {labels.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed">{labels.subtitle}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label htmlFor={id("name")} className="text-sm font-medium text-ice/90">
          {labels.nameLabel}
          <input
            id={id("name")}
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={80}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={labels.namePlaceholder}
            className={fieldClass}
          />
        </label>

        <label htmlFor={id("type")} className="text-sm font-medium text-ice/90">
          {labels.typeLabel}
          <select
            id={id("type")}
            name="type"
            required
            value={type}
            onChange={(event) => setType(event.target.value)}
            className={fieldClass}
          >
            <option value="" disabled>
              {labels.typePlaceholder}
            </option>
            {types.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label htmlFor={id("website")} className="text-sm font-medium text-ice/90">
          {labels.websiteLabel} <span className="font-normal text-muted">({labels.optional})</span>
          <input
            id={id("website")}
            name="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            maxLength={120}
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            placeholder={labels.websitePlaceholder}
            className={fieldClass}
          />
        </label>

        <label htmlFor={id("budget")} className="text-sm font-medium text-ice/90">
          {labels.budgetLabel} <span className="font-normal text-muted">({labels.optional})</span>
          <select
            id={id("budget")}
            name="budget"
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            className={fieldClass}
          >
            <option value="">{labels.budgetPlaceholder}</option>
            {budgets.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label htmlFor={id("message")} className="text-sm font-medium text-ice/90">
        {labels.messageLabel} <span className="font-normal text-muted">({labels.optional})</span>
        <textarea
          id={id("message")}
          name="message"
          rows={4}
          maxLength={600}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={labels.messagePlaceholder}
          className={`${fieldClass} resize-y`}
        />
      </label>

      <div className="flex flex-col gap-4">
        <button
          type="submit"
          className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 font-semibold whitespace-nowrap text-ink transition-[background-color,transform] hover:bg-[#ff3345] active:scale-[0.98] active:bg-[#b70a18]"
        >
          <Send size={18} aria-hidden="true" />
          {labels.submit}
        </button>
        <p className="text-xs leading-relaxed">
          {labels.note}{" "}
          <a href={privacyHref} className="text-accent underline-offset-2 hover:underline">
            {labels.privacyLink}
          </a>
        </p>
      </div>
    </form>
  );
}
