import React, { useState } from "react";
import { BirthDetails } from "../lib/gemini";
import { Calendar, Clock, MapPin, Sparkles } from "lucide-react";

interface BirthFormProps {
  onSubmit: (details: BirthDetails) => void;
}

export default function BirthForm({ onSubmit }: BirthFormProps) {
  const [details, setDetails] = useState<BirthDetails>({
    date: "",
    time: "",
    place: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (details.date && details.time && details.place) {
      onSubmit(details);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto bg-white rounded-[32px] p-8 shadow-xl border border-[#5A5A40]/10">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#5A5A40]/10 mb-4">
          <Sparkles className="w-8 h-8 text-[#5A5A40]" />
        </div>
        <h2 className="text-3xl font-serif text-[#1a1a1a] mb-2">Begin Your Journey</h2>
        <p className="text-[#5A5A40]/70 font-serif italic">Enter your birth details to consult the stars</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-[#5A5A40] flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Date of Birth
          </label>
          <input
            type="date"
            required
            className="w-full px-4 py-3 rounded-2xl border border-[#5A5A40]/20 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 bg-[#f5f5f0]/30"
            value={details.date}
            onChange={(e) => setDetails({ ...details, date: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-[#5A5A40] flex items-center gap-2">
            <Clock className="w-4 h-4" /> Time of Birth
          </label>
          <input
            type="time"
            required
            className="w-full px-4 py-3 rounded-2xl border border-[#5A5A40]/20 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 bg-[#f5f5f0]/30"
            value={details.time}
            onChange={(e) => setDetails({ ...details, time: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-[#5A5A40] flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Place of Birth
          </label>
          <input
            type="text"
            required
            placeholder="City, Country"
            className="w-full px-4 py-3 rounded-2xl border border-[#5A5A40]/20 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 bg-[#f5f5f0]/30"
            value={details.place}
            onChange={(e) => setDetails({ ...details, place: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-[#5A5A40] text-white rounded-full font-medium hover:bg-[#4A4A30] transition-colors shadow-lg shadow-[#5A5A40]/20"
        >
          Consult the Jyotish
        </button>
      </form>
    </div>
  );
}
