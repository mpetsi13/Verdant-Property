"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useFormat, useLanguage } from "@/context/LocaleContext";
import { useShortlist } from "@/context/ShortlistContext";
import { getLocalizedProperty, getPropertyImageUrl, properties } from "@/lib/properties";

interface Message {
  sender: "user" | "charles";
  text: string;
}

interface DirectorySidebarProps {
  isRent?: boolean;
}

export default function DirectorySidebar({ isRent = false }: DirectorySidebarProps) {
  const { shortlist, recentlyViewed } = useShortlist();
  const { language } = useLanguage();
  const { formatPrice } = useFormat();
  
  // Look up full details for shortlisted properties
  const savedListings = properties.filter((prop) => shortlist.has(prop.id));

  // Look up full details for recently viewed properties, maintaining historical order
  const viewedListings = recentlyViewed
    .map((id) => properties.find((prop) => prop.id === id))
    .filter((prop): prop is typeof properties[number] => !!prop)
    .slice(0, 3);

  // Discovery alerts states
  const [discoveryMessage, setDiscoveryMessage] = useState<string | null>(null);

  // Charles AI States
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    setMessages([
      {
        sender: "charles",
        text: isRent
          ? "Hi, I'm Charles. Tell me what kind of place you're looking to rent, and I'll explain monthly costs, move-in dates, and neighborhoods in plain, simple terms. What's on your mind?"
          : "Hi, I'm Charles. Tell me what kind of place you're looking to buy, and I'll explain asset yields, values, and locations in plain, simple terms. What's on your mind?",
      },
    ]);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [isRent]);

  const [inputValue, setInputValue] = useState("");
  const [isListening, setIsListening] = useState(false);

  // Helper to handle alert notification clear
  useEffect(() => {
    if (discoveryMessage) {
      const timer = setTimeout(() => setDiscoveryMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [discoveryMessage]);

  // Handle Voice simulation
  useEffect(() => {
    if (isListening) {
      const timer = setTimeout(() => {
        setIsListening(false);
        handleSend("I dislike the current location and need a high yield asset in London.");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isListening]);

  function handleSend(text: string) {
    if (!text.trim()) return;
    
    // User message
    const userMsg: Message = { sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");

    // Simulate Charles replying
    setTimeout(() => {
      let responseText = "Hello! I am Charles. I help you find beautiful homes. Tell me what you are looking for, and I will explain it in simple words.";
      const query = text.toLowerCase();

      if (
        query.includes("dislike") ||
        query.includes("hate") ||
        query.includes("bad location") ||
        query.includes("too small") ||
        query.includes("ugly") ||
        query.includes("don't like") ||
        query.includes("dont like")
      ) {
        responseText = "I completely understand that this home doesn't match your high standards. You deserve the absolute best. Let me show you a much better and bigger home: the Contemporary Penthouse in Mayfair (VP-003). It is very special and has the most amazing view of London. Shall we look at that one instead?";
      } else if (
        query.includes("yield") || 
        query.includes("investment") || 
        query.includes("return") || 
        query.includes("money")
      ) {
        responseText = "Yield is like pocket money you get back after buying a toy. If you buy a house, you let someone live in it, and they pay you money every month. This home in Kensington makes very good pocket money for you every single year.";
      } else if (
        query.includes("kensington") || 
        query.includes("london") || 
        query.includes("location")
      ) {
        responseText = "Kensington is a very pretty, safe town in London. There are beautiful green parks, tall trees, and excellent schools nearby. People love living here because it feels like a quiet castle in the city.";
      } else if (
        query.includes("price") || 
        query.includes("cost") || 
        query.includes("how much")
      ) {
        responseText = "This is a very special home, so it costs a lot of gold coins. It is built for people who want the best rooms and finest gardens. It is like buying a rare and beautiful painting that gets more valuable over time.";
      }

      setMessages((prev) => [...prev, { sender: "charles", text: responseText }]);
    }, 1000);
  }

  return (
    <div className="flex flex-col gap-6 w-full max-w-sm lg:max-w-none">
      
      {/* Module 1: Discovery & History Desk */}
      <div className="bg-[#EAE7E2]/50 border border-[#0f1115]/10 p-5 rounded-md flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setDiscoveryMessage(isRent ? "Rental Alert created successfully." : "Buying Alert created successfully.")}
            className="w-full text-center border border-[#0f1115] bg-transparent text-[#0f1115] hover:bg-[#0f1115] hover:text-[#F4F2EE] transition-all duration-300 py-2.5 text-[9px] tracking-widest uppercase font-semibold cursor-pointer"
          >
            {isRent ? "CREATE RENTAL ALERT" : "CREATE BUYING ALERT"}
          </button>
          <button
            type="button"
            onClick={() => setDiscoveryMessage("Active search criteria saved.")}
            className="w-full text-center bg-[#0f1115] border border-[#0f1115] text-white hover:bg-[#9C8466] hover:border-[#9C8466] hover:text-[#0f1115] transition-all duration-300 py-2.5 text-[9px] tracking-widest uppercase font-semibold cursor-pointer"
          >
            SAVE SEARCH
          </button>
        </div>

        {discoveryMessage && (
          <p className="text-[9px] text-[#9C8466] tracking-wider uppercase font-semibold leading-normal animate-fade-in">
            {discoveryMessage}
          </p>
        )}

        {/* Recently Viewed Section */}
        <div className="border-t border-[#0f1115]/10 pt-4 mt-2">
          <h4 className="text-[9px] uppercase tracking-widest text-[#0f1115]/40 font-semibold mb-3">
            Recently Viewed
          </h4>
          {viewedListings.length === 0 ? (
            <p className="text-[10px] text-[#0f1115]/50 font-light italic">
              No browsing history this session.
            </p>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {viewedListings.map((prop) => {
                const localized = getLocalizedProperty(prop, language);
                const priceDisplay =
                  prop.listingMode === "rent"
                    ? formatPrice(prop.rentMonthly)
                    : formatPrice(prop.price);

                return (
                <Link
                  key={prop.id}
                  href={`/properties/${prop.id}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE7E2] border border-[#0f1115]/5">
                    <Image
                      src={getPropertyImageUrl(prop)}
                      alt={localized.title}
                      fill
                      sizes="100px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-1 text-[8px] tracking-wide text-[#0f1115]/60 truncate uppercase font-semibold">
                    {prop.location.split(",")[0]}
                  </p>
                  <p className="text-[8px] text-[#0f1115] font-serif font-medium truncate">
                    {priceDisplay}
                  </p>
                </Link>
              )})}
            </div>
          )}
        </div>
      </div>

      {/* Module 2: Charles, Private Desk */}
      <div className="bg-[#EAE7E2]/50 border border-[#0f1115]/10 p-5 rounded-md flex flex-col gap-4">
        <div className="flex items-center gap-3 border-b border-[#0f1115]/10 pb-3">
          <div className="w-9 h-9 bg-[#0f1115] text-[#F4F2EE] flex items-center justify-center rounded-full font-serif text-sm font-light">
            CS
          </div>
          <div>
            <h4 className="font-serif text-sm text-[#0f1115] font-semibold">Charles, Private Desk</h4>
            <p className="text-[8px] uppercase tracking-widest text-[#9C8466] font-semibold mt-0.5">
              Personalized AI Assistant
            </p>
          </div>
        </div>

        {/* Chat message logs */}
        <div className="flex flex-col gap-3 max-h-[160px] overflow-y-auto scrollbar-none pr-1">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex flex-col gap-1 max-w-[85%] ${
                msg.sender === "user" ? "self-end items-end" : "self-start items-start"
              }`}
            >
              <span className="text-[8px] uppercase tracking-wider text-[#0f1115]/40 font-semibold">
                {msg.sender === "user" ? "Client" : "Charles"}
              </span>
              <p
                className={`text-[10px] leading-relaxed p-2.5 rounded-sm font-light ${
                  msg.sender === "user"
                    ? "bg-[#0f1115] text-[#F4F2EE]"
                    : "bg-[#EAE7E2] text-[#0f1115] border border-[#0f1115]/5"
                }`}
              >
                {msg.text}
              </p>
            </div>
          ))}
        </div>

        {/* Voice and input controls */}
        <div className="border-t border-[#0f1115]/10 pt-3 flex flex-col gap-2">
          {isListening ? (
            <div className="flex flex-col items-center justify-center bg-[#EAE7E2] border border-[#0f1115]/10 rounded px-3 py-2">
              <div className="flex items-center gap-1.5 py-2">
                <div className="w-1.5 h-6 bg-[#0f1115] rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                <div className="w-1.5 h-10 bg-[#0f1115] rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                <div className="w-1.5 h-8 bg-[#9C8466] rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} />
                <div className="w-1.5 h-12 bg-[#0f1115] rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
                <div className="w-1.5 h-6 bg-[#9C8466] rounded-full animate-bounce" style={{ animationDelay: "0.5s" }} />
              </div>
              <p className="text-[9px] uppercase tracking-wider text-[#0f1115] font-semibold mt-1">
                Processing speech input...
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputValue);
              }}
              className="relative flex items-center border border-[#0f1115]/10 rounded bg-[#F4F2EE] focus-within:border-[#0f1115] transition-colors"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Message Charles..."
                className="w-full bg-transparent px-3 py-2 text-xs text-[#0f1115] placeholder:text-[#0f1115]/30 focus:outline-none pr-10"
              />
              <button
                type="button"
                onClick={() => setIsListening(true)}
                className="absolute right-2.5 text-[#0f1115]/40 hover:text-[#0f1115] transition-colors cursor-pointer"
                aria-label="Voice input"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                  <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
                  <line x1="12" x2="12" y1="19" y2="22" />
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Module 3: Your Saved Homes */}
      <div className="bg-[#EAE7E2]/50 border border-[#0f1115]/10 p-5 rounded-md flex flex-col gap-4">
        <div>
          <h4 className="font-serif text-sm text-[#0f1115] font-semibold">Your Saved Homes</h4>
          <p className="text-[8px] uppercase tracking-widest text-[#0f1115]/40 font-semibold mt-0.5">
            Saved Homes ({savedListings.length})
          </p>
        </div>

        {savedListings.length === 0 ? (
          <p className="text-[10px] text-[#0f1115]/50 font-light italic py-2">
            {isRent
              ? "No homes saved for rental yet. Click the heart on any property to add it here."
              : "No homes saved for purchase yet. Click the heart on any property to add it here."}
          </p>
        ) : (
          <div className="flex flex-col gap-2 max-h-[140px] overflow-y-auto scrollbar-none pr-1">
            {savedListings.map((item) => {
              const localized = getLocalizedProperty(item, language);
              return (
              <Link
                key={item.id}
                href={`/properties/${item.id}`}
                className="flex items-center gap-3 group border-b border-[#0f1115]/5 pb-2 last:border-b-0 last:pb-0"
              >
                <div className="relative w-10 h-10 overflow-hidden bg-[#EAE7E2] shrink-0 border border-[#0f1115]/5">
                  <Image
                    src={getPropertyImageUrl(item)}
                    alt={localized.title}
                    fill
                    sizes="40px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <h5 className="font-serif text-[11px] text-[#0f1115] font-medium truncate group-hover:text-[#9C8466] transition-colors leading-tight">
                    {localized.title}
                  </h5>
                  <p className="text-[8px] uppercase tracking-wider text-[#0f1115]/40 font-semibold mt-0.5">
                    {item.location}
                  </p>
                </div>
              </Link>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
