"use client";

import { useState } from "react";
import { Heart, MessageCircle, Share2, Plus, X, Filter } from "lucide-react";
import Topbar from "@/components/Topbar";
import { useStore } from "@/lib/store";
import { getMBTIProfile, type MBTIType } from "@/lib/mbti-engine";

interface Post {
  id: string;
  author: string;
  authorType: MBTIType;
  time: string;
  title: string;
  body: string;
  likes: number;
  comments: number;
  liked: boolean;
}

const INITIAL_POSTS: Post[] = [
  { id: "p1", author: "Alex Chen", authorType: "INTJ", time: "2h ago", title: "How do you deal with overthinking?", body: "INTJs always thinking too much... I've been trying meditation but it makes me think more. Anyone else experience this? What actually works for you?", likes: 124, comments: 23, liked: false },
  { id: "p2", author: "Sam Rivera", authorType: "INFP", time: "5h ago", title: "Best productivity tips for deep feelers?", body: "As an INFP, I struggle to stay focused when things feel disconnected from my values. What routines actually work for you?", likes: 98, comments: 15, liked: false },
  { id: "p3", author: "Jordan Park", authorType: "ENFP", time: "8h ago", title: "MBTI in relationships — worth discussing?", body: "My partner is ISTJ and we're incredibly different. But honestly? It works better than I expected. The 'opposites attract' thing is real. Anyone else in a similar situation?", likes: 211, comments: 44, liked: false },
  { id: "p4", author: "Maya Torres", authorType: "ENTP", time: "1d ago", title: "Is MBTI actually scientifically valid?", body: "I know it's controversial, but setting aside the psychometrics debate — have you found it useful for understanding yourself? I have.", likes: 156, comments: 67, liked: false },
  { id: "p5", author: "Kai Yamamoto", authorType: "ISTJ", time: "1d ago", title: "Routines that actually stick for ISTJs", body: "I've tried 30+ productivity systems. The only one that works for me: write tomorrow's top 3 tasks the night before, every single night. Simple but powerful.", likes: 87, comments: 19, liked: false },
];

const ALL_TYPES: MBTIType[] = [
  "INTJ","INTP","ENTJ","ENTP",
  "INFJ","INFP","ENFJ","ENFP",
  "ISTJ","ISFJ","ESTJ","ESFJ",
  "ISTP","ISFP","ESTP","ESFP",
];

const TYPE_COLORS: Record<string, string> = {
  INTJ: "#7c5cf0", INTP: "#8b5cf6", ENTJ: "#ec4899", ENTP: "#f97316",
  INFJ: "#3b82f6", INFP: "#06b6d4", ENFJ: "#14b88a", ENFP: "#84cc16",
  ISTJ: "#6366f1", ISFJ: "#e879f9", ESTJ: "#f43f5e", ESFJ: "#f59e0b",
  ISTP: "#10b981", ISFP: "#8b5cf6", ESTP: "#ef4444", ESFP: "#f97316",
};

export default function CommunityPage() {
  const { mbtiScores, settings } = useStore();
  const userType = (mbtiScores?.mbti ?? "INTJ") as MBTIType;
  const userProfile = mbtiScores ? getMBTIProfile(userType) : null;

  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [typeFilter, setTypeFilter] = useState<MBTIType | "All">("All");
  const [filterOpen, setFilterOpen] = useState(false);
  const [showNewPost, setShowNewPost] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");

  const filtered = typeFilter === "All" ? posts : posts.filter((p) => p.authorType === typeFilter);

  function toggleLike(id: string) {
    setPosts((ps) =>
      ps.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  }

  function submitPost() {
    if (!newTitle.trim() || !newBody.trim()) return;
    const newPost: Post = {
      id: `p_${Date.now()}`,
      author: settings.name,
      authorType: userType,
      time: "Just now",
      title: newTitle.trim(),
      body: newBody.trim(),
      likes: 0,
      comments: 0,
      liked: false,
    };
    setPosts((ps) => [newPost, ...ps]);
    setNewTitle("");
    setNewBody("");
    setShowNewPost(false);
  }

  const MEMBER_COUNTS: Record<string, number> = {
    INTJ:1245,INTP:980,ENTJ:874,ENTP:1102,INFJ:1560,INFP:2140,ENFJ:1320,ENFP:1890,
    ISTJ:760,ISFJ:920,ESTJ:680,ESFJ:1050,ISTP:540,ISFP:710,ESTP:480,ESFP:620,
  };
  const communityName = typeFilter === "All" ? "All Communities" : `${typeFilter} Community`;
  const memberCount = typeFilter === "All" ? "18,450 members" : `${(MEMBER_COUNTS[typeFilter] ?? 800).toLocaleString()} members`;

  return (
    <>
      <Topbar title={communityName} subtitle={memberCount} />

      <div className="p-5 md:p-8 max-w-xl space-y-4">
        {/* Filter bar */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border text-sm text-text-muted hover:border-border-strong transition-colors text-left"
              style={{ background: "var(--surface-2)" }}
            >
              <Filter size={14} />
              {typeFilter === "All" ? "All Types" : typeFilter}
              <span className="ml-auto">{filterOpen ? "▲" : "▼"}</span>
            </button>
            {filterOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 p-2 rounded-xl border border-border shadow-2xl z-20 grid grid-cols-4 gap-1" style={{ background: "var(--surface)" }}>
                <button
                  onClick={() => { setTypeFilter("All"); setFilterOpen(false); }}
                  className={`col-span-4 py-1.5 rounded-lg text-xs font-medium transition-colors ${typeFilter === "All" ? "text-white" : "text-text-muted hover:text-text hover:bg-surface-2"}`}
                  style={typeFilter === "All" ? { background: "var(--brand-gradient)" } : undefined}
                >
                  All Types
                </button>
                {ALL_TYPES.map((t) => (
                  <button
                    key={t}
                    onClick={() => { setTypeFilter(t); setFilterOpen(false); }}
                    className={`py-1.5 rounded-lg text-xs font-medium transition-colors ${typeFilter === t ? "text-white" : "text-text-muted hover:text-text hover:bg-surface-2"}`}
                    style={typeFilter === t ? { background: TYPE_COLORS[t] } : undefined}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={() => setShowNewPost(true)}
            className="btn-primary flex items-center gap-1.5 text-sm px-4 py-2.5 shrink-0"
          >
            <Plus size={15} /> Post
          </button>
        </div>

        {/* New Post modal */}
        {showNewPost && (
          <div className="card p-5 border border-border-strong">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-semibold">New Post</div>
              <button onClick={() => setShowNewPost(false)}>
                <X size={16} className="text-text-muted hover:text-text" />
              </button>
            </div>
            <input
              autoFocus
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Post title..."
              className="w-full bg-surface-2 border border-border rounded-xl px-4 py-2.5 text-sm outline-none mb-3 focus:border-border-strong transition-colors"
            />
            <textarea
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              placeholder="Share your thoughts..."
              rows={4}
              className="w-full bg-surface-2 border border-border rounded-xl px-4 py-2.5 text-sm outline-none mb-3 focus:border-border-strong transition-colors resize-none"
            />
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-faint">
                Posting as {settings.name} · {userType} {userProfile?.label}
              </span>
              <div className="flex gap-2">
                <button onClick={() => setShowNewPost(false)} className="btn-secondary text-xs px-3 py-1.5">Cancel</button>
                <button
                  onClick={submitPost}
                  disabled={!newTitle.trim() || !newBody.trim()}
                  className="btn-primary text-xs px-4 py-1.5 disabled:opacity-40"
                >
                  Publish
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Posts */}
        {filtered.map((post) => (
          <div key={post.id} className="card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                style={{ background: TYPE_COLORS[post.authorType] ?? "var(--brand-gradient)" }}
              >
                {post.author.charAt(0)}
              </div>
              <div className="leading-tight flex-1 min-w-0">
                <div className="text-sm font-medium flex items-center gap-1.5">
                  {post.author}
                  <span
                    className="text-[10px] px-1.5 py-0.5 rounded font-bold"
                    style={{
                      background: `color-mix(in srgb, ${TYPE_COLORS[post.authorType]} 15%, transparent)`,
                      color: TYPE_COLORS[post.authorType],
                    }}
                  >
                    {post.authorType}
                  </span>
                </div>
                <div className="text-xs text-text-muted">{post.time}</div>
              </div>
            </div>
            <div className="font-medium text-sm mb-2">{post.title}</div>
            <p className="text-sm text-text-muted mb-4 leading-relaxed">{post.body}</p>
            <div className="flex items-center gap-5 text-xs text-text-muted">
              <button
                onClick={() => toggleLike(post.id)}
                className="flex items-center gap-1.5 transition-colors"
                style={{ color: post.liked ? "var(--brand-pink)" : undefined }}
              >
                <Heart size={14} fill={post.liked ? "var(--brand-pink)" : "none"} />
                {post.likes}
              </button>
              <button className="flex items-center gap-1.5 hover:text-text transition-colors">
                <MessageCircle size={14} /> {post.comments}
              </button>
              <button className="flex items-center gap-1.5 hover:text-text transition-colors">
                <Share2 size={14} />
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-8 text-text-faint text-sm">
            No posts in this filter. Be the first to post!
          </div>
        )}
      </div>
    </>
  );
}
