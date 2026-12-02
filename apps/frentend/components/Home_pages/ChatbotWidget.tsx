"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  MessageCircle,
  PhoneCall,
  Send,
  X,
} from "lucide-react";
import { submitLead } from "@/lib/leadsApi";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  link?: { label: string; href: string };
}

const QUICK_TOPICS = [
  { id: "cost", label: "Treatment Cost" },
  { id: "procedures", label: "Procedures" },
  { id: "location", label: "Clinic & Hours" },
  { id: "callback", label: "Request Callback" },
] as const;

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome",
    sender: "bot",
    text: "Hello! Welcome to Realdense Hair Restoration Clinic. Choose a topic below or type your question.",
  },
];

function buildBotReply(query: string): Omit<ChatMessage, "id" | "sender"> {
  const normalized = query.toLowerCase();

  if (
    normalized.includes("cost") ||
    normalized.includes("price") ||
    normalized.includes("fee") ||
    normalized.includes("graft")
  ) {
    return {
      text: "Treatment cost depends on the required graft count and selected technique. You can review package details on our Treatment Cost page or leave your phone number for a personalized estimate.",
      link: { label: "View Treatment Cost", href: "/treatment-cost" },
    };
  }

  if (
    normalized.includes("procedure") ||
    normalized.includes("fue") ||
    normalized.includes("fut") ||
    normalized.includes("service") ||
    normalized.includes("ultra") ||
    normalized.includes("repair") ||
    normalized.includes("female") ||
    normalized.includes("crown")
  ) {
    return {
      text: "Realdense offers FUE, FUT, Ultra-Dense, Custom Hairline, Crown Restoration, Hair Repair, No-Shave, Men's, and Female hair transplant procedures.",
      link: { label: "Explore All Services", href: "/services" },
    };
  }

  if (
    normalized.includes("address") ||
    normalized.includes("location") ||
    normalized.includes("where") ||
    normalized.includes("hour") ||
    normalized.includes("time") ||
    normalized.includes("phone") ||
    normalized.includes("contact")
  ) {
    return {
      text: "Clinic address: 123 Wellness Street, Bandra West, Mumbai - 400050. Hours: Mon - Sat, 9:00 AM - 7:00 PM. Phone: +91 98765 43210.",
    };
  }

  if (
    normalized.includes("pain") ||
    normalized.includes("recovery") ||
    normalized.includes("heal") ||
    normalized.includes("permanent")
  ) {
    return {
      text: "Procedures are performed under local anesthesia so discomfort is minimal, and transplanted donor follicles grow naturally for the long term. Share your details in the Inquiry Form for doctor guidance.",
      link: { label: "Jump to Inquiry Form", href: "#inquiry" },
    };
  }

  return {
    text: "Our medical coordinators can answer your specific question directly. Tap 'Request Callback' above or use the Inquiry Form on this page.",
    link: { label: "Open Inquiry Form", href: "#inquiry" },
  };
}

/**
 * Floating responsive clinic assistant widget on the bottom-right edge.
 * Supports quick FAQ replies, text queries, jumping to #inquiry, and inline lead capture.
 */
export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");
  const [showCallbackForm, setShowCallbackForm] = useState(false);

  const [cbName, setCbName] = useState("");
  const [cbPhone, setCbPhone] = useState("");
  const [cbMessage, setCbMessage] = useState("");
  const [cbLoading, setCbLoading] = useState(false);
  const [cbError, setCbError] = useState<string | null>(null);
  const [cbSent, setCbSent] = useState(false);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (!isOpen) return;
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen, showCallbackForm, cbSent]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const appendConversation = (userText: string) => {
    const reply = buildBotReply(userText);
    const userId = `u-${nextIdRef.current}`;
    nextIdRef.current += 1;
    const botId = `b-${nextIdRef.current}`;
    nextIdRef.current += 1;
    setMessages((prev) => [
      ...prev,
      { id: userId, sender: "user", text: userText },
      { id: botId, sender: "bot", ...reply },
    ]);
  };

  const handleTopicClick = (topicId: (typeof QUICK_TOPICS)[number]["id"]) => {
    if (topicId === "callback") {
      setShowCallbackForm(true);
      setCbSent(false);
      setCbError(null);
      return;
    }

    setShowCallbackForm(false);
    const topicLabel =
      QUICK_TOPICS.find((t) => t.id === topicId)?.label ?? "Information";
    appendConversation(topicLabel);
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    setDraft("");
    setShowCallbackForm(false);
    appendConversation(trimmed);
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCbError(null);

    if (cbName.trim().length < 2) {
      setCbError("Please enter your name (at least 2 characters).");
      return;
    }
    if (cbPhone.trim().length < 6) {
      setCbError("Please enter a valid phone number.");
      return;
    }

    setCbLoading(true);
    try {
      await submitLead({
        fullName: cbName,
        phone: cbPhone,
        message: cbMessage,
        sourcePage: "/ (Chatbot)",
      });
      setCbSent(true);
      const cbMsgId = `b-cb-${nextIdRef.current}`;
      nextIdRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: cbMsgId,
          sender: "bot",
          text: `Thanks ${cbName.trim()}, our team received your callback request for ${cbPhone.trim()}.`,
        },
      ]);
    } catch (err) {
      setCbError(
        err instanceof Error
          ? err.message
          : "Unable to submit right now. Please try the Inquiry Form below."
      );
    } finally {
      setCbLoading(false);
    }
  };

  return (
    <>
      {isOpen && (
        <div
          id="realdense-chatbot-panel"
          ref={panelRef}
          role="dialog"
          aria-label="Realdense Clinic Assistant"
          className="fixed bottom-20 left-4 right-4 z-50 flex max-h-[min(540px,calc(100dvh-6.75rem))] flex-col overflow-hidden rounded-[22px] border border-[#cceafe] bg-white shadow-[0_20px_50px_rgba(0,30,86,0.22)] sm:bottom-24 sm:left-auto sm:right-6 sm:w-[380px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-[#001e56] px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0cb0f2]/50 bg-[#0c246c]">
                <MessageCircle
                  className="h-5 w-5 text-[#0cb0f2]"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[14.5px] font-bold leading-tight">
                  Realdense Assistant
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-sky-100">
                  <span
                    className="inline-block h-2 w-2 rounded-full bg-[#0cb0f2]"
                    aria-hidden="true"
                  />
                  <span>Clinic help &amp; quick inquiry</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat assistant"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Quick Topics */}
          <div className="flex flex-wrap gap-2 border-b border-[#e2effa] bg-[#f8fbff] px-3.5 py-2.5">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleTopicClick(topic.id)}
                className="min-h-[36px] cursor-pointer rounded-full border border-[#cceafe] bg-white px-3 py-1 text-[12px] font-semibold text-[#001e56] transition-colors hover:border-[#0196e3] hover:bg-[#e9f4fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]"
              >
                {topic.label}
              </button>
            ))}
          </div>

          {/* Chat Body or Callback Form */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-white p-4">
            {showCallbackForm ? (
              <div className="rounded-2xl border border-[#cceafe] bg-[#f8fbff] p-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[#001e56]">
                    <PhoneCall
                      className="h-4 w-4 text-[#0369a1]"
                      aria-hidden="true"
                    />
                    <h3 className="text-[14px] font-bold">
                      Request a Quick Callback
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCallbackForm(false)}
                    className="cursor-pointer text-[12px] font-semibold text-[#0369a1] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]"
                  >
                    Back to chat
                  </button>
                </div>

                {cbSent ? (
                  <div className="py-4 text-center">
                    <CheckCircle2
                      className="mx-auto h-9 w-9 text-emerald-600"
                      aria-hidden="true"
                    />
                    <p className="mt-2 text-[14px] font-bold text-[#001e56]">
                      Callback Requested
                    </p>
                    <p className="mt-1 text-[12.5px] text-slate-600">
                      We will call you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCbSent(false);
                        setCbName("");
                        setCbPhone("");
                        setCbMessage("");
                      }}
                      className="mt-3 min-h-[38px] cursor-pointer text-[12.5px] font-semibold text-[#0369a1] hover:underline"
                    >
                      Send another request
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleCallbackSubmit}
                    noValidate
                    className="space-y-2.5"
                  >
                    <div>
                      <label
                        htmlFor="chatbot-name"
                        className="mb-1 block text-[12px] font-semibold text-[#001e56]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="chatbot-name"
                        type="text"
                        required
                        value={cbName}
                        onChange={(e) => setCbName(e.target.value)}
                        placeholder="Full name"
                        className="min-h-[44px] w-full rounded-xl border border-[#c7d9ec] bg-white px-3 text-[13.5px] text-[#001e56] placeholder:text-slate-400 focus:border-[#0196e3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]/40"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="chatbot-phone"
                        className="mb-1 block text-[12px] font-semibold text-[#001e56]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="chatbot-phone"
                        type="tel"
                        inputMode="tel"
                        required
                        value={cbPhone}
                        onChange={(e) => setCbPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="min-h-[44px] w-full rounded-xl border border-[#c7d9ec] bg-white px-3 text-[13.5px] text-[#001e56] placeholder:text-slate-400 focus:border-[#0196e3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]/40"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="chatbot-message"
                        className="mb-1 block text-[12px] font-semibold text-[#001e56]"
                      >
                        Question (Optional)
                      </label>
                      <textarea
                        id="chatbot-message"
                        rows={2}
                        value={cbMessage}
                        onChange={(e) => setCbMessage(e.target.value)}
                        placeholder="Hairline, cost, or appointment timing..."
                        className="w-full resize-none rounded-xl border border-[#c7d9ec] bg-white p-2.5 text-[13.5px] text-[#001e56] placeholder:text-slate-400 focus:border-[#0196e3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]/40"
                      />
                    </div>

                    {cbError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[12px] font-medium text-red-800"
                      >
                        <AlertCircle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600"
                          aria-hidden="true"
                        />
                        <span>{cbError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={cbLoading}
                      className="min-h-[44px] w-full cursor-pointer rounded-xl bg-[#001e56] px-4 py-2 text-[13.5px] font-bold text-white transition-colors hover:bg-[#0c246c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {cbLoading ? "Sending..." : "Send Callback Request"}
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <>
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                        msg.sender === "user"
                          ? "rounded-br-xs bg-[#001e56] text-white"
                          : "rounded-bl-xs border border-[#d6ecfb] bg-[#e9f4fd] text-[#001e56]"
                      }`}
                    >
                      <p>{msg.text}</p>
                      {msg.link && (
                        <Link
                          href={msg.link.href}
                          onClick={() => setIsOpen(false)}
                          className="mt-2 inline-block text-[12.5px] font-bold text-[#0369a1] underline underline-offset-2 hover:text-[#001e56]"
                        >
                          {msg.link.label}
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </>
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Message Input Bar */}
          <form
            onSubmit={handleSendText}
            className="flex items-center gap-2 border-t border-[#e2effa] bg-[#f8fbff] p-3"
          >
            <input
              type="text"
              aria-label="Ask a question about Realdense treatments"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type your question..."
              className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#c7d9ec] bg-white px-3.5 text-[13.5px] text-[#001e56] placeholder:text-slate-400 focus:border-[#0196e3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]/40"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#001e56] text-white transition-colors hover:bg-[#0c246c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Side Chatbot Launcher Icon */}
      <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="realdense-chatbot-panel"
          aria-label={
            isOpen ? "Close clinic chat assistant" : "Open clinic chat assistant"
          }
          className="group relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-[#0cb0f2] bg-[#001e56] text-white shadow-[0_10px_28px_rgba(0,30,86,0.28)] transition-all duration-200 hover:bg-[#0c246c] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0cb0f2] focus-visible:ring-offset-2 sm:h-[60px] sm:w-[60px]"
        >
          {isOpen ? (
            <X className="h-6 w-6 text-white" aria-hidden="true" />
          ) : (
            <MessageCircle className="h-6 w-6 text-white" aria-hidden="true" />
          )}

          {!isOpen && (
            <span
              className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#0cb0f2]"
              aria-hidden="true"
            />
          )}
        </button>
      </div>
    </>
  );
}
