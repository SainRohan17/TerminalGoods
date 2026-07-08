"use client";

import { useState } from "react";
import {
    MessageCircle,
    Mail,
    Phone,
    Clock,
    Send,
    ChevronDown,
    ArrowLeft,
    CheckCircle2,
} from "lucide-react";
import { shopConfig } from "@/config/shop";
import { Reveal } from "@/components/layout/Reveal";
import { formatPrice } from "@/lib/pricing";

const faqs = [
    {
        q: "How does the WhatsApp checkout work?",
        a: "Add items to your checkout sheet, then generate a pre-filled WhatsApp message containing your full order summary. Send it to our fulfillment line and we'll confirm availability and payment details.",
    },
    {
        q: "How long until my order ships?",
        a: "In-stock items ship within 24–48 hours of order confirmation. You'll receive a tracking reference over WhatsApp once dispatched.",
    },
    {
        q: "What is your shipping policy?",
        a: `Standard shipping is a flat ${formatPrice(shopConfig.shippingCharge)} fee. Orders above ${formatPrice(shopConfig.freeShippingThreshold)} ship free of charge.`,
    },
    {
        q: "Are the products covered by warranty?",
        a: "Yes — every hardware unit is backed by a custom local warranty. Specific terms vary per product and will be shared during order confirmation.",
    },
    {
        q: "Can I modify or cancel an order?",
        a: "Orders can be edited or cancelled any time before dispatch. Once shipped, changes aren't possible, but returns are handled case-by-case via the help desk.",
    },
    {
        q: "Do you ship internationally?",
        a: "We currently fulfill domestic US orders. International shipping is available on request — reach out via the help desk for a custom quote.",
    },
];

const contactChannels = [
    {
        icon: MessageCircle,
        label: "WhatsApp",
        value: shopConfig.displayPhone,
        href: `https://wa.me/${shopConfig.phone.replace(/[^0-9]/g, "")}`,
        note: "Fastest response · 9am–9pm EST",
    },
    {
        icon: Mail,
        label: "Email",
        value: "fulfillment@terminalgoods.dev",
        href: "mailto:fulfillment@terminalgoods.dev",
        note: "Replies within 24 hours",
    },
    {
        icon: Phone,
        label: "Phone",
        value: shopConfig.displayPhone,
        href: `tel:${shopConfig.phone.replace(/[^0-9]/g, "")}`,
        note: "Mon–Sat · 10am–6pm EST",
    },
];

export default function SupportPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [form, setForm] = useState({
        name: "",
        contact: "",
        topic: "Order status",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleFaqToggle = (idx: number) => {
        setOpenFaq((prev) => (prev === idx ? null : idx));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const text = `Hello ${shopConfig.name} Help Desk!\n\nName: ${form.name}\nContact: ${form.contact}\nTopic: ${form.topic}\n\nMessage: ${form.message}`;
        const url = `https://wa.me/${shopConfig.phone.replace(
            /[^0-9]/g,
            ""
        )}?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank", "noopener,noreferrer");
        setSubmitted(true);
    };

    return (
        <div className="mx-auto w-full max-w-[1280px] pt-4 sm:pt-6 space-y-16">
            <Reveal className="relative overflow-hidden rounded-[32px] bg-[var(--color-coal)] text-white p-8 sm:p-12 lg:p-16">
                <div className="absolute -top-24 -right-24 w-[50%] h-[50%] bg-[radial-gradient(rgba(255,255,255,0.06)_0%,_transparent_70%)] pointer-events-none"></div>

                <div className="relative max-w-2xl">
                    <a
                        href="/"
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-white/50 hover:text-white transition-colors mb-8"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Back to Catalog
                    </a>

                    <span className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.25em] text-white/40 uppercase mb-5">
                        <span className="w-6 h-px bg-white/30"></span>
                        <span className="w-6 h-px bg-white/30"></span>
                        Help Desk
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-semibold leading-[1.05] tracking-[-0.03em]">
                        <span className="text-white/55">Direct help,</span>
                        <br />
                        <span className="text-white">no ticket queues.</span>
                    </h1>
                    <p className="mt-5 max-w-[48ch] text-sm sm:text-base text-white/70 leading-relaxed">
                        Reach our fulfillment team directly over WhatsApp, email, or phone.
                        Real humans, real answers — usually within minutes.
                    </p>
                </div>
            </Reveal>

            <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-4" delay={1}>
                {contactChannels.map((channel) => (
                    <a
                        key={channel.label}
                        href={channel.href}
                        target={channel.href.startsWith("http") ? "_blank" : undefined}
                        rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="group rounded-[24px] border border-[var(--color-line)] bg-white hover:border-neutral-300 hover:shadow-[0_12px_36px_rgba(0,0,0,0.03)] transition-all duration-300 p-6 cursor-pointer"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-paper-dim)]">
                                <channel.icon className="w-4 h-4 text-[var(--color-ink)]" />
                            </div>
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-ink-faint)]">
                                {channel.label}
                            </span>
                        </div>
                        <div className="mt-5 text-sm font-bold text-[var(--color-ink)] break-words">
                            {channel.value}
                        </div>
                        <div className="mt-1 text-[11px] text-[var(--color-ink-muted)]">
                            {channel.note}
                        </div>
                    </a>
                ))}
            </Reveal>

            <Reveal className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8" delay={2}>
                <div className="rounded-[28px] border border-[var(--color-line)] bg-white p-8">
                    <h2 className="text-lg font-bold tracking-tight text-[var(--color-ink)]">
                        Send a Message
                    </h2>
                    <p className="text-xs text-[var(--color-ink-muted)] mb-6">
                        Fill this out and we'll route it straight to WhatsApp.
                    </p>

                    {submitted ? (
                        <div className="flex flex-col items-center justify-center text-center py-12">
                            <CheckCircle2 className="w-10 h-10 text-green-500 mb-4" />
                            <h3 className="text-sm font-bold text-[var(--color-ink)] mb-2">
                                Message Ready
                            </h3>
                            <p className="text-xs text-[var(--color-ink-muted)] max-w-xs leading-relaxed">
                                Your message has been prepared in WhatsApp. Hit send there to
                                reach our fulfillment team.
                            </p>
                            <button
                                onClick={() => setSubmitted(false)}
                                className="mt-6 btn-capsule btn-outline-dark text-xs font-semibold py-2 px-5 cursor-pointer"
                            >
                                Send Another
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-[10px] font-bold uppercase tracking-widest text-[var(--color-ink-faint)] mb-1.5"
                                >
                                    Your Name
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    required
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    placeholder="e.g. Ethan Walker"
                                    className="w-full h-11 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-4 text-xs text-[var(--color-ink)] placeholder:text-neutral-400 outline-none focus:border-[var(--color-ink)] transition-colors"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="contact"
                                    className="block text-[10px] font-bold uppercase tracking-widest text-[var(--color-ink-faint)] mb-1.5"
                                >
                                    Contact Number
                                </label>
                                <input
                                    id="contact"
                                    type="tel"
                                    required
                                    value={form.contact}
                                    onChange={(e) =>
                                        setForm({ ...form, contact: e.target.value })
                                    }
                                    placeholder="e.g. +1 (555) 010-0000"
                                    className="w-full h-11 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-4 text-xs text-[var(--color-ink)] placeholder:text-neutral-400 outline-none focus:border-[var(--color-ink)] transition-colors"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="topic"
                                    className="block text-[10px] font-bold uppercase tracking-widest text-[var(--color-ink-faint)] mb-1.5"
                                >
                                    Topic
                                </label>
                                <select
                                    id="topic"
                                    value={form.topic}
                                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                                    className="w-full h-11 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-4 text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-ink)] transition-colors cursor-pointer"
                                >
                                    <option>Order status</option>
                                    <option>Product question</option>
                                    <option>Shipping & returns</option>
                                    <option>Warranty claim</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-[10px] font-bold uppercase tracking-widest text-[var(--color-ink-faint)] mb-1.5"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    required
                                    rows={4}
                                    value={form.message}
                                    onChange={(e) =>
                                        setForm({ ...form, message: e.target.value })
                                    }
                                    placeholder="Tell us how we can help..."
                                    className="w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-4 text-xs text-[var(--color-ink)] placeholder:text-neutral-400 outline-none focus:border-[var(--color-ink)] transition-colors resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full btn-capsule btn-ink py-3 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Send via WhatsApp
                            </button>
                        </form>
                    )}
                </div>

                <div>
                    <h2 className="text-lg font-bold tracking-tight text-[var(--color-ink)]">
                        Common Questions
                    </h2>
                    <p className="text-xs text-[var(--color-ink-muted)] mb-6">
                        Quick answers before you reach out.
                    </p>

                    <div className="space-y-3">
                        {faqs.map((faq, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <div
                                    key={idx}
                                    className={`rounded-2xl border bg-white transition-all ${isOpen
                                        ? "border-neutral-300 shadow-[0_8px_24px_rgba(0,0,0,0.02)]"
                                        : "border-[var(--color-line)]"
                                        }`}
                                >
                                    <button
                                        onClick={() => handleFaqToggle(idx)}
                                        className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                                        aria-expanded={isOpen}
                                    >
                                        <span className="text-sm font-semibold text-[var(--color-ink)]">
                                            {faq.q}
                                        </span>
                                        <ChevronDown
                                            className={`w-4 h-4 text-[var(--color-ink-faint)] shrink-0 transition-transform ${isOpen ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>
                                    {isOpen && (
                                        <div className="px-5 pb-5 -mt-1">
                                            <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
                                                {faq.a}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Reveal>
        </div>
    );
}
