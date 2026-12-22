"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/PageHeader";

interface Testimony {
  id: string;
  name: string;
  location: string;
  category: "Healing" | "Breakthrough" | "Fruitfulness" | "Deliverance";
  quote: string;
  photo: string;
}

const INITIAL_TESTIMONIES: Testimony[] = [
  {
    id: "t1",
    name: "Sister Grace O.",
    location: "Abuja, Nigeria",
    category: "Healing",
    quote: "After years of recurring pain, one word of prophecy during Kingdom Power & Glory restored my health completely. Every scan returned clear.",
    photo: "/media/cms-media/15ae3827-9d16-4546-8943-788313908cfc-480x480.webp",
  },
  {
    id: "t2",
    name: "Brother Daniel M.",
    location: "London, UK",
    category: "Breakthrough",
    quote: "Connecting online to Preservation & Power Services turned a season of delay into unprecedented career favor and doors across two continents.",
    photo: "/media/cms-media/1ebf6d35-864a-43e9-ae84-570078bbc981-480x480.webp",
  },
  {
    id: "t3",
    name: "Mrs. Chidinma A.",
    location: "Enugu, Nigeria",
    category: "Fruitfulness",
    quote: "We trusted God on this altar after 9 years of waiting, and today our home is filled with the laughter of healthy twins.",
    photo: "/media/cms-media/dc01c738-76ab-41e2-8466-a5da1f6527e2-480x480.webp",
  },
  {
    id: "t4",
    name: "Pastor Samuel T.",
    location: "Oradea, Romania",
    category: "Deliverance",
    quote: "Since encountering the ministry during the European crusade, our entire family found deliverance and burning passion to serve Christ.",
    photo: "/media/cms-media/f3713923-2668-4791-9517-b5e48890e1d2-480x480.webp",
  },
];

export default function TestimoniesPage() {
  const [items, setItems] = useState(INITIAL_TESTIMONIES);
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState<Testimony["category"]>("Healing");
  const [quote, setQuote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        !q ||
        i.name.toLowerCase().includes(q) ||
        i.location.toLowerCase().includes(q) ||
        i.quote.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;
    setItems((prev) => [
      {
        id: `t-${Date.now()}`,
        name: name.trim(),
        location: location.trim() || "Abuja, Nigeria",
        category,
        quote: quote.trim(),
        photo: "/media/cms-media/75421219-24fd-423f-a11b-5333f9cb0237-480x480.webp",
      },
      ...prev,
    ]);
    setName("");
    setLocation("");
    setQuote("");
    setSubmitted(true);
  };

  return (
    <div className="bg-[#080808] pb-24">
      <PageHeader
        eyebrow="Testimonies"
        title="Every Year Has a Testimony"
        subtitle="Documented acts of God across 30 years — healings, miracles, restoration, and transformed families."
      />

      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-white">Recent Testimonies</h2>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter testimonies..."
            className="w-full sm:w-64 rounded-xl border border-white/15 bg-[#121212] px-4 py-2 text-xs text-white placeholder:text-white/40 focus:border-[#e8ab36] focus:outline-none"
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111111] p-6"
            >
              <div>
                <span className="inline-block rounded-full bg-[#e8ab36]/15 px-3 py-1 text-[11px] font-semibold text-[#e8ab36]">
                  {item.category}
                </span>
                <p className="mt-4 text-sm leading-relaxed text-white/85">&ldquo;{item.quote}&rdquo;</p>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <img
                  src={item.photo}
                  alt={item.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-white/55">{item.location}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Share Testimony Form */}
        <form
          id="share"
          onSubmit={onSubmit}
          className="mx-auto mt-16 max-w-[680px] space-y-4 rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-9"
        >
          <h3 className="text-2xl font-semibold text-white">Share Your Testimony</h3>
          <p className="text-xs text-white/60">
            Tell us what God has done for you through this commission.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white focus:border-[#e8ab36] focus:outline-none"
            />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City / Country"
              className="rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white focus:border-[#e8ab36] focus:outline-none"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Testimony["category"])}
            className="w-full rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white focus:border-[#e8ab36] focus:outline-none"
          >
            <option value="Healing">Healing</option>
            <option value="Breakthrough">Breakthrough</option>
            <option value="Fruitfulness">Fruitfulness</option>
            <option value="Deliverance">Deliverance</option>
          </select>

          <textarea
            required
            rows={4}
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="Write your testimony..."
            className="w-full rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white focus:border-[#e8ab36] focus:outline-none"
          />

          <button
            type="submit"
            className="rounded-xl bg-[#e8ab36] px-6 py-3 text-sm font-semibold text-[#080808] hover:bg-[#f6c453] transition cursor-pointer"
          >
            Publish Testimony
          </button>

          {submitted && (
            <p className="text-xs text-[#e8ab36]">Your testimony has been added above.</p>
          )}
        </form>
      </div>
    </div>
  );
}
