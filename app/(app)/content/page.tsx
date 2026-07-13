"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink, Music, Film, Book, Star } from "lucide-react";
import Topbar from "@/components/Topbar";
import { useStore } from "@/lib/store";
import { getMBTIProfile } from "@/lib/mbti-engine";

const CONTENT_DATA: Record<string, {
  famous: { name: string; fact: string; emoji: string }[];
  movies: { title: string; desc: string; year: string }[];
  books: { title: string; author: string; why: string }[];
  playlists: { name: string; vibe: string; tracks: string }[];
}> = {
  INTJ: {
    famous: [
      { name: "Elon Musk", fact: "Serial entrepreneur with a long-term vision for humanity — Mars, clean energy, AI safety.", emoji: "🚀" },
      { name: "Christopher Nolan", fact: "Director of Inception, Interstellar, and Oppenheimer — known for intricate, mind-bending narratives.", emoji: "🎬" },
      { name: "Michelle Obama", fact: "Strategist, author, and advocate — combines precision with purpose across everything she does.", emoji: "✊" },
    ],
    movies: [
      { title: "Interstellar", desc: "A masterpiece of long-term thinking and human survival — appeals to the INTJ love of systems and vision.", year: "2014" },
      { title: "The Social Network", desc: "A story of ambition, strategy, and the cost of ruthless execution.", year: "2010" },
      { title: "Ex Machina", desc: "AI, consciousness, and manipulation — intellectually dense and visually haunting.", year: "2014" },
    ],
    books: [
      { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", why: "Unpacks how the mind works — essential reading for analytical types." },
      { title: "Sapiens", author: "Yuval Noah Harari", why: "A sweeping long-term perspective on human civilization — exactly how INTJs think." },
      { title: "Atomic Habits", author: "James Clear", why: "System-focused approach to change aligns with INTJ's love of optimization." },
    ],
    playlists: [
      { name: "Focus Flow", vibe: "Deep work instrumental — no lyrics to distract your train of thought.", tracks: "Hans Zimmer, Max Richter, Hammock" },
      { name: "Late Night Deep Work", vibe: "Lo-fi + ambient for late-night strategy sessions.", tracks: "Nujabes, Idealism, ChilledCow" },
      { name: "Ambient Strategy", vibe: "Expansive soundscapes for when you're building something big.", tracks: "Brian Eno, Stars of the Lid, Tim Hecker" },
    ],
  },
  INFP: {
    famous: [
      { name: "William Shakespeare", fact: "The greatest storyteller in human history — a master of emotional depth and poetic truth.", emoji: "📜" },
      { name: "Johnny Depp", fact: "Actor known for deeply immersive, unconventional roles — a true creative chameleon.", emoji: "🎭" },
      { name: "J.K. Rowling", fact: "Created a world where imagination and values collide — pure INFP magic.", emoji: "✨" },
    ],
    movies: [
      { title: "Amélie", desc: "A whimsical story about a dreamer quietly changing the world around her.", year: "2001" },
      { title: "Her", desc: "A meditation on connection, longing, and the nature of love — deeply felt.", year: "2013" },
      { title: "The Secret Life of Walter Mitty", desc: "Living in imagination vs. actually living — an INFP journey.", year: "2013" },
    ],
    books: [
      { title: "The Alchemist", author: "Paulo Coelho", why: "A deeply personal quest to follow your heart — the quintessential INFP novel." },
      { title: "Norwegian Wood", author: "Haruki Murakami", why: "Beautifully melancholic exploration of memory, love, and loss." },
      { title: "Man's Search for Meaning", author: "Viktor Frankl", why: "Finding purpose in suffering — speaks directly to INFP's search for meaning." },
    ],
    playlists: [
      { name: "Acoustic Dreams", vibe: "Soft guitars and honest lyrics for reflective evenings.", tracks: "Sufjan Stevens, Bon Iver, Iron & Wine" },
      { name: "Emotional Journey", vibe: "Music that makes you feel everything.", tracks: "Birdy, Daughter, The National" },
      { name: "Creative Flow", vibe: "Inspiring music for when your imagination is running.", tracks: "Explosions in the Sky, Mogwai, Olafur Arnalds" },
    ],
  },
  ENFP: {
    famous: [
      { name: "Robin Williams", fact: "Spontaneous, endlessly creative, deeply empathetic — the ENFP spirit incarnate.", emoji: "🌈" },
      { name: "Ellen DeGeneres", fact: "Built a career on warmth, humor, and connecting with absolutely everyone.", emoji: "😄" },
      { name: "Walt Disney", fact: "Dreamed the impossible and made it real — pure ENFP visionary.", emoji: "🏰" },
    ],
    movies: [
      { title: "Inside Out", desc: "A masterclass on emotions and identity — ENFPs will cry. Twice.", year: "2015" },
      { title: "Eternal Sunshine of the Spotless Mind", desc: "Love, memory, and authenticity — beautifully messy.", year: "2004" },
      { title: "The Truman Show", desc: "Breaking out of a false reality to find authentic life — very ENFP.", year: "1998" },
    ],
    books: [
      { title: "Big Magic", author: "Elizabeth Gilbert", why: "Permission to create and live boldly — an ENFP manifesto." },
      { title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams", why: "Absurd, witty, and full of wonder — ENFPs adore it." },
      { title: "Daring Greatly", author: "Brené Brown", why: "Vulnerability and wholehearted living — core ENFP values." },
    ],
    playlists: [
      { name: "Feel Good Friday", vibe: "High energy, feel-good anthems for your best day.", tracks: "Pharrell Williams, Dua Lipa, Harry Styles" },
      { name: "Creative Burst", vibe: "Indie and alternative for creative flow states.", tracks: "Tame Impala, MGMT, Vampire Weekend" },
      { name: "Road Trip Energy", vibe: "Windows down, voice up — pure ENFP freedom.", tracks: "Florence + The Machine, The 1975, Foster the People" },
    ],
  },
};

// Default content for types not individually specified
function getContent(mbtiType: string) {
  return CONTENT_DATA[mbtiType] ?? CONTENT_DATA["INTJ"];
}

export default function ContentPage() {
  const { mbtiScores } = useStore();
  const mbtiType = mbtiScores?.mbti ?? "INTJ";
  const profile = mbtiScores ? getMBTIProfile(mbtiType as any) : null;
  const content = getContent(mbtiType);

  const [expandedFamous, setExpandedFamous] = useState<string | null>(null);
  const [expandedMovie, setExpandedMovie] = useState<string | null>(null);
  const [expandedBook, setExpandedBook] = useState<string | null>(null);

  return (
    <>
      <Topbar title="Content & Fun" subtitle={`Curated for your ${mbtiType} personality`} />

      <div className="p-5 md:p-8 grid sm:grid-cols-2 gap-5 max-w-4xl">
        {/* Famous People */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Star size={16} style={{ color: "var(--cat-content)" }} />
            <div className="font-display font-semibold text-sm" style={{ color: "var(--cat-content)" }}>
              Famous {mbtiType}s
            </div>
          </div>
          <div className="space-y-2">
            {content.famous.map((p) => (
              <div key={p.name}>
                <button
                  onClick={() => setExpandedFamous(expandedFamous === p.name ? null : p.name)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-surface-2 transition-colors text-left"
                >
                  <span className="text-2xl">{p.emoji}</span>
                  <span className="text-sm font-medium flex-1">{p.name}</span>
                  {expandedFamous === p.name ? <ChevronUp size={14} className="text-text-faint" /> : <ChevronDown size={14} className="text-text-faint" />}
                </button>
                {expandedFamous === p.name && (
                  <p className="text-xs text-text-muted px-3 pb-3 leading-relaxed">{p.fact}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Movie / Anime Match */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Film size={16} style={{ color: "var(--cat-career)" }} />
            <div className="font-display font-semibold text-sm" style={{ color: "var(--cat-career)" }}>
              Movie Match
            </div>
          </div>
          <div className="space-y-2">
            {content.movies.map((m) => (
              <div key={m.title}>
                <button
                  onClick={() => setExpandedMovie(expandedMovie === m.title ? null : m.title)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-surface-2 transition-colors text-left"
                >
                  <span className="text-lg">🎬</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{m.title}</div>
                    <div className="text-[10px] text-text-faint">{m.year}</div>
                  </div>
                  {expandedMovie === m.title ? <ChevronUp size={14} className="text-text-faint" /> : <ChevronDown size={14} className="text-text-faint" />}
                </button>
                {expandedMovie === m.title && (
                  <div className="px-3 pb-3">
                    <p className="text-xs text-text-muted leading-relaxed mb-2">{m.desc}</p>
                    <button
                      onClick={() => window.open(`https://www.imdb.com/find?q=${encodeURIComponent(m.title)}`, "_blank")}
                      className="text-[11px] text-text-faint hover:text-text flex items-center gap-1 transition-colors"
                    >
                      <ExternalLink size={10} /> View on IMDB
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Book Recommendations */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Book size={16} style={{ color: "var(--cat-growth)" }} />
            <div className="font-display font-semibold text-sm" style={{ color: "var(--cat-growth)" }}>
              Book Recommendations
            </div>
          </div>
          <div className="space-y-2">
            {content.books.map((b) => (
              <div key={b.title}>
                <button
                  onClick={() => setExpandedBook(expandedBook === b.title ? null : b.title)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-surface-2 transition-colors text-left"
                >
                  <span className="text-xl">📖</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{b.title}</div>
                    <div className="text-[10px] text-text-faint">by {b.author}</div>
                  </div>
                  {expandedBook === b.title ? <ChevronUp size={14} className="text-text-faint" /> : <ChevronDown size={14} className="text-text-faint" />}
                </button>
                {expandedBook === b.title && (
                  <div className="px-3 pb-3">
                    <p className="text-xs text-text-muted leading-relaxed mb-2">{b.why}</p>
                    <button
                      onClick={() => window.open(`https://www.goodreads.com/search?q=${encodeURIComponent(b.title)}`, "_blank")}
                      className="text-[11px] text-text-faint hover:text-text flex items-center gap-1 transition-colors"
                    >
                      <ExternalLink size={10} /> View on Goodreads
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Playlists */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Music size={16} style={{ color: "var(--brand-pink)" }} />
            <div className="font-display font-semibold text-sm" style={{ color: "var(--brand-pink)" }}>
              Playlist Recommendations
            </div>
          </div>
          <div className="space-y-3">
            {content.playlists.map((pl, i) => (
              <div
                key={pl.name}
                className="p-4 rounded-xl transition-colors"
                style={{ background: "var(--surface-2)" }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                    style={{ background: ["#7c5cf0", "#ec4899", "#3b82f6"][i % 3] }}
                  >
                    🎵
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{pl.name}</div>
                    <div className="text-[10px] text-text-faint truncate">{pl.tracks}</div>
                  </div>
                  <button
                    onClick={() => window.open(`https://open.spotify.com/search/${encodeURIComponent(pl.name)}`, "_blank")}
                    className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:opacity-80"
                    style={{ background: "#1DB954" }}
                    title="Open on Spotify"
                  >
                    <span className="text-white text-xs">▶</span>
                  </button>
                </div>
                <p className="text-xs text-text-muted">{pl.vibe}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
