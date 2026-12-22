"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { MEDIA } from "@/lib/media";

export default function InternationalPage() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [arrival, setArrival] = useState("");
  const [needPickup, setNeedPickup] = useState(true);
  const [needHotel, setNeedHotel] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !country.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#080808] pb-24">
      <PageHeader
        eyebrow="International Guests"
        title="Coming From Outside Nigeria?"
        subtitle="Let our hospitality & protocol desk arrange your airport pickup at Nnamdi Azikiwe International Airport, Abuja and recommend nearby accommodation."
      />

      <div className="mx-auto grid max-w-[1040px] grid-cols-1 gap-8 px-4 sm:px-8 lg:grid-cols-12 items-center">
        <div className="rounded-3xl border border-white/10 bg-[#111111] p-8 lg:col-span-5 text-center">
          <img
            src={MEDIA.sprites.plane}
            alt="3D Plane"
            className="mx-auto h-40 w-40 object-contain"
          />
          <h2 className="mt-4 text-xl font-semibold text-white">Protocol &amp; Hospitality</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/65">
            The Glory Dome at Lord&apos;s Garden sits along Airport Road, Abuja — roughly 15
            minutes from Abuja International Airport.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-4 rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-8 lg:col-span-7"
        >
          <h3 className="text-xl font-semibold text-white">Delegate Arrival Form</h3>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name (as on passport)"
            className="w-full rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white focus:border-[#e8ab36] focus:outline-none"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="Country travelling from"
              className="rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white focus:border-[#e8ab36] focus:outline-none"
            />
            <input
              type="date"
              value={arrival}
              onChange={(e) => setArrival(e.target.value)}
              className="rounded-xl border border-white/15 bg-[#161619] px-4 py-3 text-sm text-white focus:border-[#e8ab36] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-6 pt-1 text-sm text-white/85">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={needPickup}
                onChange={(e) => setNeedPickup(e.target.checked)}
                className="accent-[#e8ab36]"
              />
              <span>Need Airport Pickup</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={needHotel}
                onChange={(e) => setNeedHotel(e.target.checked)}
                className="accent-[#e8ab36]"
              />
              <span>Need Accommodation Assistance</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#e8ab36] px-6 py-3 text-sm font-semibold text-[#080808] hover:bg-[#f6c453] transition cursor-pointer"
          >
            Submit Travel Request
          </button>

          {submitted && (
            <p className="text-xs text-[#e8ab36]">
              Thank you, {name}! Your international protocol request from {country} has been recorded.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
