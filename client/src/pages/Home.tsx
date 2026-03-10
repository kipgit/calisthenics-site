/*
 * Cali-sthenics Character Universe — v3.0
 * Design: Neural Canvas — Bioluminescent Dark Gallery
 * Card-flip mechanic, 75+ characters, CA lifestyle activities
 * Tattoo rule: "Cali" only | Anatomy rule: 2 legs, 2 arms unless adaptive
 * © 2026 Moveseum — moveseum.com
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  characters,
  sceneCards,
  skinTones,
  brandColors,
  activities,
  type Character,
} from "@/lib/characters";
import {
  trainingCrews,
  mentorships,
  getCrewsForCharacter,
  getMentorshipsForCharacter,
  type TrainingCrew,
  type Mentorship,
  type FoodItem,
} from "@/lib/connections";
import { downloadCharacterZip } from "@/lib/zip-download";
import {
  Copy,
  Check,
  X,
  Download,
  ChevronDown,
  Zap,
  Eye,
  Palette,
  Users,
  FileText,
  Search,
  RotateCcw,
  MapPin,
  Dumbbell,
  Heart,
  UtensilsCrossed,
  ArrowRight,
  Network,
  Package,
  Loader2,
} from "lucide-react";

function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text);
}

/* ─── Navigation ─── */
function NavBar({ activeSection }: { activeSection: string }) {
  const sections = [
    { id: "hero", label: "Home", icon: Zap },
    { id: "roster", label: "Roster", icon: Users },
    { id: "scenes", label: "Scenes", icon: MapPin },
    { id: "palette", label: "Palette", icon: Palette },
    { id: "style", label: "Style Guide", icon: Eye },
    { id: "connections", label: "Crews", icon: Network },
    { id: "downloads", label: "Downloads", icon: Package },
    { id: "prompts", label: "Prompts", icon: FileText },
    { id: "mission", label: "Mission", icon: Heart },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#5ECFFF] to-[#A87FE8] flex items-center justify-center">
            <Zap className="w-4 h-4 text-black" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">CALI-STHENICS</span>
          <span className="text-xs font-mono text-muted-foreground ml-1 hidden sm:inline">CHARACTER UNIVERSE</span>
        </div>
        <div className="hidden md:flex items-center gap-1">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                activeSection === s.id
                  ? "text-foreground bg-white/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              {s.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <span className="font-mono text-xs text-[#5ECFFF]">{characters.length} chars</span>
        </div>
      </div>
    </nav>
  );
}

/* ─── Hero Section ─── */
function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden pt-16">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#5ECFFF] opacity-[0.04] blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#A87FE8] opacity-[0.05] blur-[100px]" />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#5ECFFF] mb-4">
                You Already Know What It Feels Like
              </p>
              <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
                <span className="text-gradient-neural">Your Body</span>
                <br />
                <span className="text-foreground">Remembers</span>
                <br />
                <span className="text-muted-foreground">Something</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg text-muted-foreground max-w-md leading-relaxed"
            >
              That moment when the bar stops being heavy. When the ground pushes back. When your skin lights up and you can't explain why. These are the stories of people who found it — on Venice bars, Watts towers, Santa Monica sand. They're not superheroes. They're you, on your best day.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-6"
            >
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-3xl text-foreground">{characters.length}</span>
                <span className="text-sm text-muted-foreground">Characters</span>
              </div>
              <div className="w-px h-8 bg-border" />
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-3xl text-foreground">{characters.length * 2 + characters.filter(c => c.flip2Url).length}</span>
                <span className="text-sm text-muted-foreground">Cards</span>
              </div>
              <div className="w-px h-8 bg-border" />
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-3xl text-foreground">{sceneCards.length}</span>
                <span className="text-sm text-muted-foreground">Scenes</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-3 pt-2"
            >
              <a
                href="#roster"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-gradient-to-r from-[#5ECFFF] to-[#A87FE8] text-black font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                Meet the Crew
                <ChevronDown className="w-4 h-4" />
              </a>
              <a
                href="#mission"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border text-foreground font-semibold text-sm hover:bg-white/5 transition-colors"
              >
                The Story
              </a>
            </motion.div>
          </div>

          {/* Right: Character Preview Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="grid grid-cols-3 gap-3">
              {["w1-01-parkour-girl", "blade-runner-sprinter", "og-elder", "w3-21-wushu", "wheelchair-basketball", "w1-05-flowrope"].map((id) => characters.find(c => c.id === id)!).filter(Boolean).map((char, i) => (
                <motion.div
                  key={char.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className={`relative rounded-lg overflow-hidden aspect-[3/4] group ${
                    i === 1 ? "mt-8" : i === 2 ? "mt-4" : ""
                  }`}
                >
                  <img
                    src={char.imageUrl}
                    alt={char.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="font-mono text-[10px] text-[#5ECFFF]">{char.skinTone}</p>
                    <p className="text-xs font-semibold text-white truncate">{char.name}</p>
                  </div>
                  <div className="absolute -inset-1 rounded-lg bg-gradient-to-br from-[#5ECFFF]/0 to-[#A87FE8]/0 group-hover:from-[#5ECFFF]/20 group-hover:to-[#A87FE8]/20 transition-all duration-500 -z-10 blur-xl" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── Flip Card Component ─── */
function FlipCard({ character, onClick }: { character: Character; onClick: () => void }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [flipIndex, setFlipIndex] = useState(0); // 0 = flip1, 1 = flip2
  const hasFlip2 = !!character.flip2Url;
  const currentFlipUrl = flipIndex === 1 && hasFlip2 ? character.flip2Url! : character.flipUrl;
  const currentFlipLabel = flipIndex === 1 && hasFlip2 ? character.flip2Label! : character.flipLabel;
  const currentFlipSetting = flipIndex === 1 && hasFlip2 ? (character.flip2Setting || character.setting) : character.setting;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group relative cursor-pointer"
      style={{ perspective: "1000px" }}
    >
      <div
        className={`relative w-full transition-transform duration-700 ease-in-out`}
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* FRONT — Base Character Card */}
        <div
          className="relative rounded-lg overflow-hidden bg-card border border-border hover:border-[#5ECFFF]/30 transition-all duration-300"
          style={{ backfaceVisibility: "hidden" }}
          onClick={onClick}
        >
          <div className="relative aspect-[3/5] overflow-hidden bg-[#0E0E10]">
            <img
              src={character.imageUrl}
              alt={character.name}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {/* Category badge */}
            <div className="absolute top-2 right-2">
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                character.category === "reference"
                  ? "text-[#A87FE8] bg-[#A87FE8]/10 border-[#A87FE8]/30"
                  : character.category === "adaptive"
                  ? "text-amber-400 bg-amber-400/10 border-amber-400/30"
                  : character.category === "iconic"
                  ? "text-rose-400 bg-rose-400/10 border-rose-400/30"
                  : "text-[#5ECFFF] bg-[#5ECFFF]/10 border-[#5ECFFF]/30"
              }`}>
                {character.category === "reference" ? "OG" : character.category === "adaptive" ? "ADAPTIVE" : character.category === "iconic" ? "ICONIC" : character.category.toUpperCase()}
              </span>
            </div>
            {/* Flip button */}
            <button
              onClick={(e) => { e.stopPropagation(); setIsFlipped(true); }}
              className="absolute top-2 left-2 w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/60 hover:text-[#5ECFFF] hover:bg-black/70 transition-all opacity-0 group-hover:opacity-100"
              title="Flip card"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            {/* Skin tone chip */}
            <div className="absolute bottom-2 left-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div
                className="w-3 h-3 rounded-full border border-white/30"
                style={{ backgroundColor: character.skinToneHex }}
              />
              <span className="font-mono text-[10px] text-white/80">{character.skinTone}</span>
            </div>
          </div>
          <div className="p-3 space-y-1">
            <h3 className="font-display font-bold text-sm text-foreground truncate">{character.name}</h3>
            <p className="font-mono text-[10px] text-[#5ECFFF] uppercase tracking-wider">{character.activity}</p>
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <span>{character.age}yo</span>
              <span className="text-border">·</span>
              <span>{character.genderExpression}</span>
              <span className="text-border">·</span>
              <span>{character.build.split(",")[0]}</span>
            </div>
          </div>
        </div>

        {/* BACK — Flip Card (Action/Scene) */}
        <div
          className="absolute inset-0 rounded-lg overflow-hidden bg-card border border-[#A87FE8]/30 transition-all duration-300"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          onClick={(e) => { e.stopPropagation(); setIsFlipped(false); }}
        >
          <div className="relative aspect-[3/5] overflow-hidden bg-[#0E0E10]">
            <img
              src={currentFlipUrl}
              alt={`${character.name} — ${currentFlipLabel}`}
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            {/* Flip back button */}
            <button
              onClick={(e) => { e.stopPropagation(); setIsFlipped(false); }}
              className="absolute top-2 left-2 w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-[#A87FE8] hover:text-white hover:bg-black/70 transition-all"
              title="Flip back"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            {/* Flip label badge + cycle button */}
            <div className="absolute top-2 right-2 flex items-center gap-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-[#A87FE8]/20 text-[#A87FE8] border border-[#A87FE8]/30">
                {hasFlip2 ? `FLIP ${flipIndex + 1}/2` : "FLIP"}
              </span>
              {hasFlip2 && (
                <button
                  onClick={(e) => { e.stopPropagation(); setFlipIndex(prev => prev === 0 ? 1 : 0); }}
                  className="w-6 h-6 rounded-full bg-[#A87FE8]/20 backdrop-blur-sm flex items-center justify-center text-[#A87FE8] hover:bg-[#A87FE8]/40 transition-all border border-[#A87FE8]/30"
                  title="Next flip"
                >
                  <ChevronDown className="w-3 h-3 -rotate-90" />
                </button>
              )}
            </div>
            {/* Setting tag */}
            <div className="absolute bottom-2 left-2 flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-[#A87FE8]" />
              <span className="font-mono text-[10px] text-white/80">{currentFlipSetting}</span>
            </div>
          </div>
          <div className="p-3 space-y-1">
            <h3 className="font-display font-bold text-sm text-foreground truncate">{currentFlipLabel}</h3>
            <p className="font-mono text-[10px] text-[#A87FE8] uppercase tracking-wider">{character.name}</p>
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <Dumbbell className="w-3 h-3" />
              <span>{character.movement}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Character Detail Modal ─── */
function CharacterDetail({ character, onClose }: { character: Character; onClose: () => void }) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [viewIndex, setViewIndex] = useState(0); // 0=base, 1=flip1, 2=flip2
  const hasFlip2 = !!character.flip2Url;
  const viewUrls = [character.imageUrl, character.flipUrl, ...(hasFlip2 ? [character.flip2Url!] : [])];
  const viewLabels = ["Base", character.flipLabel, ...(hasFlip2 ? [character.flip2Label!] : [])];

  const handleCopy = (text: string, field: string) => {
    copyToClipboard(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-card border border-border shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid md:grid-cols-2 gap-0">
          {/* Image with flip toggle */}
          <div className="relative bg-[#0A0A0C] flex items-center justify-center p-8">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#5ECFFF] opacity-[0.06] blur-[80px]" />
              <div className="absolute bottom-0 right-0 w-[200px] h-[200px] rounded-full bg-[#A87FE8] opacity-[0.06] blur-[60px]" />
            </div>
            <img
              src={viewUrls[viewIndex]}
              alt={character.name}
              className="relative z-10 max-h-[70vh] object-contain transition-all duration-500"
            />
            {/* Toggle base/flip1/flip2 */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 p-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/10">
              {viewLabels.map((label, i) => (
                <button
                  key={i}
                  onClick={() => setViewIndex(i)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    viewIndex === i
                      ? i === 0 ? "bg-[#5ECFFF]/20 text-[#5ECFFF]" : "bg-[#A87FE8]/20 text-[#A87FE8]"
                      : "text-white/50 hover:text-white/80"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="p-6 space-y-5 overflow-y-auto">
            <div>
              <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-medium mb-2 ${
                character.category === "reference"
                  ? "bg-[#A87FE8]/20 text-[#A87FE8]"
                  : character.category === "adaptive"
                  ? "bg-[#FFB347]/20 text-[#FFB347]"
                  : "bg-[#5ECFFF]/20 text-[#5ECFFF]"
              }`}>
                {character.category === "reference" ? "OG CHARACTER" : character.category === "adaptive" ? "ADAPTIVE ATHLETICS" : character.category.toUpperCase()}
              </span>
              <h2 className="font-display font-extrabold text-2xl text-foreground">{character.name}</h2>
              <p className="font-mono text-xs text-[#5ECFFF] uppercase tracking-wider mt-1">{character.archetype}</p>
            </div>

            {/* Specs table */}
            <div className="space-y-2">
              {[
                ["Age", `${character.age} years old`],
                ["Build", character.build],
                ["Gender", character.genderExpression],
                ["Skin Tone", character.skinTone],
                ["Activity", character.activity],
                ["Movement", character.movement],
                ["Setting", character.setting],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start gap-3 py-1.5 border-b border-border/50">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground w-20 shrink-0 pt-0.5">{label}</span>
                  <span className="text-sm text-foreground">{value}</span>
                </div>
              ))}
            </div>

            {/* Skin tone swatch */}
            <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
              <div
                className="w-10 h-10 rounded-md border border-white/10"
                style={{ backgroundColor: character.skinToneHex }}
              />
              <div>
                <p className="text-sm font-semibold text-foreground">{character.skinTone} Tone</p>
                <button
                  onClick={() => handleCopy(character.skinToneHex, "hex")}
                  className="flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-[#5ECFFF] transition-colors"
                >
                  {character.skinToneHex}
                  {copiedField === "hex" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {character.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 text-muted-foreground border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Downloads */}
            <div className="flex flex-wrap gap-2">
              <a
                href={character.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/10 text-foreground text-sm font-medium hover:bg-white/15 transition-colors"
              >
                <Download className="w-4 h-4" />
                Base Card
              </a>
              <a
                href={character.flipUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#A87FE8]/10 text-[#A87FE8] text-sm font-medium hover:bg-[#A87FE8]/20 transition-colors"
              >
                <Download className="w-4 h-4" />
                Flip 1
              </a>
              {hasFlip2 && (
                <a
                  href={character.flip2Url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#FFB347]/10 text-[#FFB347] text-sm font-medium hover:bg-[#FFB347]/20 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Flip 2
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Character Roster Section ─── */
function RosterSection() {
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);
  const [activityFilter, setActivityFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllActivities, setShowAllActivities] = useState(false);

  const topActivities = ["All", "Adaptive Athletics", "Calisthenics", "Parkour", "Climbing", "Flow Arts", "Hiking", "Yoga", "Running", "Breakdancing"];
  const displayActivities = showAllActivities ? activities : topActivities;

  const filteredCharacters = characters.filter((c) => {
    const matchesActivity = activityFilter === "All" || c.activity === activityFilter || (activityFilter === "Adaptive Athletics" && c.category === "adaptive");
    const matchesSearch =
      !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.activity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.archetype.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tags.some((t) => t.includes(searchQuery.toLowerCase()));
    return matchesActivity && matchesSearch;
  });

  return (
    <section id="roster" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#5ECFFF]/20 to-transparent" />
      </div>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#5ECFFF] mb-3">Character Roster</p>
          <h2 className="font-display font-extrabold text-4xl text-foreground mb-4">
            The Full Lineup — {characters.length} Characters
          </h2>
          <p className="text-muted-foreground max-w-lg">
            Every body type, every expression, every movement discipline. Click any card to see full specs.
            Hover and hit the flip icon to reveal their action shot.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search characters, activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-md bg-white/5 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#5ECFFF]/40 transition-colors"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {displayActivities.map((act) => (
              <button
                key={act}
                onClick={() => setActivityFilter(act)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                  activityFilter === act
                    ? "bg-[#5ECFFF]/15 text-[#5ECFFF] border border-[#5ECFFF]/30"
                    : "bg-white/5 text-muted-foreground border border-border hover:text-foreground hover:bg-white/10"
                }`}
              >
                {act}
              </button>
            ))}
            {!showAllActivities && (
              <button
                onClick={() => setShowAllActivities(true)}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-white/5 text-[#A87FE8] border border-[#A87FE8]/20 hover:bg-[#A87FE8]/10 transition-all"
              >
                +{activities.length - topActivities.length} more
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredCharacters.map((char) => (
              <FlipCard
                key={char.id}
                character={char}
                onClick={() => setSelectedChar(char)}
              />
            ))}
          </AnimatePresence>
        </div>

        {filteredCharacters.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No characters match your filter.</p>
          </div>
        )}

        <div className="mt-8 text-center">
          <p className="font-mono text-xs text-muted-foreground">
            Showing {filteredCharacters.length} of {characters.length} characters
            {activityFilter !== "All" && ` · Filtered by ${activityFilter}`}
          </p>
        </div>
      </div>

      <AnimatePresence>
        {selectedChar && (
          <CharacterDetail character={selectedChar} onClose={() => setSelectedChar(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─── California Scenes Section ─── */
function ScenesSection() {
  return (
    <section id="scenes" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#A87FE8]/20 to-transparent" />
      </div>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#A87FE8] mb-3">California Scenes</p>
          <h2 className="font-display font-extrabold text-4xl text-foreground mb-4">
            You Live Super
          </h2>
          <p className="text-muted-foreground max-w-lg">
            From Venice Beach rings to Half Moon Bay handstands, Mammoth snowboarding to Laguna yoga —
            the superhero level of life we can all live. California athletics and fitness lifestyles.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {sceneCards.map((scene, i) => (
            <motion.div
              key={scene.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="group relative rounded-lg overflow-hidden aspect-[3/4] cursor-pointer"
            >
              <img
                src={scene.url}
                alt={scene.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="font-display font-bold text-sm text-white">{scene.label}</p>
                <p className="font-mono text-[10px] text-[#A87FE8] uppercase tracking-wider">{scene.activity}</p>
              </div>
              {/* Glow on hover */}
              <div className="absolute -inset-1 rounded-lg bg-gradient-to-br from-[#A87FE8]/0 to-[#5ECFFF]/0 group-hover:from-[#A87FE8]/20 group-hover:to-[#5ECFFF]/20 transition-all duration-500 -z-10 blur-xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Color Palette Section ─── */
function PaletteSection() {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    copyToClipboard(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <section id="palette" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#A87FE8]/20 to-transparent" />
      </div>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#A87FE8] mb-3">Color System</p>
          <h2 className="font-display font-extrabold text-4xl text-foreground mb-4">
            Palette & Skin Tones
          </h2>
          <p className="text-muted-foreground max-w-lg">
            Desaturated, cool-shifted tones — characters have gray-blue skin rather than naturalistic tones,
            giving a "living statue" museum-exhibit feel.
          </p>
        </motion.div>

        {/* Skin Tones */}
        <div className="mb-16">
          <h3 className="font-display font-bold text-xl text-foreground mb-6">Skin Tone System</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {skinTones.map((tone, i) => (
              <motion.div
                key={tone.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group"
              >
                <button onClick={() => handleCopy(tone.hex)} className="w-full text-left">
                  <div
                    className="aspect-square rounded-lg mb-3 border border-white/10 group-hover:border-[#5ECFFF]/30 transition-all duration-300 relative overflow-hidden"
                    style={{ backgroundColor: tone.hex }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                      {copiedColor === tone.hex ? (
                        <Check className="w-5 h-5 text-white" />
                      ) : (
                        <Copy className="w-5 h-5 text-white" />
                      )}
                    </div>
                  </div>
                  <p className="font-display font-bold text-sm text-foreground">{tone.name}</p>
                  <p className="font-mono text-[10px] text-muted-foreground">{tone.hex}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">{tone.description}</p>
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Brand Colors */}
        <div>
          <h3 className="font-display font-bold text-xl text-foreground mb-6">Brand Colors</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {brandColors.map((color, i) => (
              <motion.button
                key={color.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                onClick={() => handleCopy(color.hex)}
                className="flex items-center gap-4 p-3 rounded-lg bg-white/[0.03] border border-border hover:border-[#5ECFFF]/20 transition-all duration-200 text-left group"
              >
                <div
                  className="w-12 h-12 rounded-md shrink-0 border border-white/10"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">{color.name}</p>
                  <p className="font-mono text-[10px] text-muted-foreground">{color.hex}</p>
                  <p className="text-[11px] text-muted-foreground">{color.role}</p>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  {copiedColor === color.hex ? (
                    <Check className="w-4 h-4 text-[#5ECFFF]" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Neural Energy Colors */}
        <div className="mt-16">
          <h3 className="font-display font-bold text-xl text-foreground mb-6">Neural Energy Glow</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="relative p-6 rounded-xl border border-[#5ECFFF]/20 bg-[#5ECFFF]/[0.03] overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#5ECFFF] opacity-[0.08] blur-[60px]" />
              <div className="relative">
                <div className="w-16 h-16 rounded-lg mb-4" style={{ backgroundColor: "#5ECFFF", boxShadow: "0 0 30px rgba(94,207,255,0.4)" }} />
                <h4 className="font-display font-bold text-lg text-foreground">Neural Cyan</h4>
                <p className="font-mono text-xs text-[#5ECFFF] mb-2">#5ECFFF</p>
                <p className="text-sm text-muted-foreground">Primary energy accent. Kinetic power and connectivity.</p>
              </div>
            </div>
            <div className="relative p-6 rounded-xl border border-[#A87FE8]/20 bg-[#A87FE8]/[0.03] overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#A87FE8] opacity-[0.08] blur-[60px]" />
              <div className="relative">
                <div className="w-16 h-16 rounded-lg mb-4" style={{ backgroundColor: "#A87FE8", boxShadow: "0 0 30px rgba(168,127,232,0.4)" }} />
                <h4 className="font-display font-bold text-lg text-foreground">Neural Purple</h4>
                <p className="font-mono text-xs text-[#A87FE8] mb-2">#A87FE8</p>
                <p className="text-sm text-muted-foreground">Secondary energy accent. Inner potential and depth.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Style Guide Section ─── */
function StyleGuideSection() {
  return (
    <section id="style" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#5ECFFF]/20 to-transparent" />
      </div>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#5ECFFF] mb-3">Visual Standards</p>
          <h2 className="font-display font-extrabold text-4xl text-foreground mb-4">
            Style Guide
          </h2>
          <p className="text-muted-foreground max-w-lg">
            The definitive reference for maintaining visual consistency across all Cali-sthenics character illustrations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {[
            {
              title: "Rendering Technique",
              color: "#5ECFFF",
              items: [
                "Cel-shaded digital illustration with clean, defined outlines",
                "Bold black line work with consistent stroke weight",
                "Flat color fills with minimal gradient shading (shadow planes only)",
                "Comic-book / graphic-novel influenced proportions",
                "Neutral gallery gray background (#C8C8C8) for base cards",
              ],
            },
            {
              title: "Neural Energy Lines",
              color: "#A87FE8",
              items: [
                "Subtle glowing blue (#5ECFFF) and purple (#A87FE8) lines beneath skin surface",
                "Concentrated at joints: neck, shoulders, forearms, knees",
                "Suggest inner kinetic power and neural connectivity",
                "Soft white glow halo around the brightest nodes",
                "The brand's signature sci-fi element — never omit",
              ],
            },
            {
              title: "Clothing & Styling",
              color: "#5ECFFF",
              items: [
                "Urban streetwear meets athletic wear aesthetic",
                "Tank tops, joggers, cargo shorts, sports bras, leggings",
                "Sneaker culture: Jordans, runners, combat boots",
                "Accessories: snapback caps, ski masks, gold hoops, glasses",
                'Tattoo rule: any text reads "Cali" (cali-sthenics)',
              ],
            },
            {
              title: "Body & Anatomy Rules",
              color: "#A87FE8",
              items: [
                "Range: slim/lanky, average, muscular, plus-size, petite, curvy, pregnant",
                "Ages: 12 through 68+ represented",
                "Gender: masculine, feminine, androgynous, non-binary",
                "Anatomy: 2 legs, 2 arms, correct digits — unless adaptive character",
                "Every body is an athlete — no hierarchy of fitness",
              ],
            },
            {
              title: "Movement Disciplines",
              color: "#5ECFFF",
              items: [
                "Street workout, parkour, climbing, hiking, longboarding",
                "Flow arts, flowrope, poi, bo staff, capoeira",
                "Weighted calisthenics over weightlifting (less than 15% kettlebell)",
                "Breakdancing, modern dance, tricking, slacklining",
                "Swimming, mountain biking, trail running, snowboarding, paddleboarding",
              ],
            },
            {
              title: "California Settings",
              color: "#A87FE8",
              items: [
                "West coast golden hour lighting in action shots",
                "Venice Beach, Laguna Beach, Half Moon Bay, Santa Monica",
                "Indoor rock walls, breakdance studios, park bars",
                "Coastal trails, mountain ridges, urban rooftops",
                "Making life superhuman — showing cool stuff within reach",
              ],
            },
          ].map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="p-6 rounded-xl bg-white/[0.02] border border-border"
            >
              <h3 className="font-display font-bold text-lg text-foreground mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: section.color }} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Prompt Architecture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 p-6 rounded-xl bg-white/[0.02] border border-border"
        >
          <h3 className="font-display font-bold text-lg text-foreground mb-4">Prompt Architecture</h3>
          <p className="text-sm text-muted-foreground mb-4">Every character generation prompt follows this 12-part structure:</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {[
              { num: "01", label: "Format", desc: '"Full body character design of..."' },
              { num: "02", label: "Body Type", desc: "Build + physical descriptor" },
              { num: "03", label: "Skin Tone", desc: "Named palette (e.g., Dusk-toned)" },
              { num: "04", label: "Demographics", desc: "Age + gender expression" },
              { num: "05", label: "Neural Lines", desc: "Blue/purple beneath skin" },
              { num: "06", label: "Outfit", desc: "Streetwear + athletic details" },
              { num: "07", label: "Hair / Accessories", desc: "Distinctive features" },
              { num: "08", label: "Pose", desc: "Action or stance description" },
              { num: "09", label: "Style Tag", desc: "Cel-shaded urban aesthetic" },
              { num: "10", label: "Background", desc: "Neutral gallery gray" },
              { num: "11", label: "Constraint", desc: "NO TEXT anywhere" },
              { num: "12", label: "Parameters", desc: "--ar 16:9 --style raw" },
            ].map((step) => (
              <div key={step.num} className="flex items-start gap-3 p-2.5 rounded-lg bg-white/[0.02]">
                <span className="font-mono text-[10px] text-[#5ECFFF] font-bold mt-0.5">{step.num}</span>
                <div>
                  <p className="text-xs font-semibold text-foreground">{step.label}</p>
                  <p className="text-[11px] text-muted-foreground">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Prompt Library Section ─── */
function PromptLibrarySection() {
  const [copiedPrompt, setCopiedPrompt] = useState<number | null>(null);
  const [expandedPrompt, setExpandedPrompt] = useState<number | null>(null);

  const prompts = [
    { id: 1, title: "The Curvy/Athletic Femme", archetype: "Flow & Core", prompt: `Full body character design of a curvy athletic calisthenics athlete with warm taupe-gray Dusk-toned skin. 30 years old, feminine build, strong legs, pear-shaped with a soft but highly capable core. Subtle glowing blue and purple neural energy lines visible beneath her skin surface at her neck, shoulders, and forearms. Wearing high-waisted olive green leggings and a cropped black sports bra. Thick natural afro hair, small gold hoop earrings. Standing in a confident relaxed athletic stance, one hand on hip. Crisp digital illustration with cel-shaded urban aesthetic, clean lines, inspiring inclusive fitness vibe. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw` },
    { id: 2, title: "The Plus-Size Powerhouse", archetype: "Raw Strength", prompt: `Full body character design of a fuller-figure, heavy-build calisthenics athlete with deep charcoal Shadow-toned skin. 35 years old, masculine build, broad, solid, and plus-size with immense absolute strength. Subtle glowing blue and purple neural energy lines pulse powerfully beneath his skin surface at his thick forearms and neck. Wearing an oversized vintage graphic cutoff tee and baggy black sweatpants. Clean shaved head with a neat beard. He is adjusting a wrist wrap, looking determined. Crisp digital illustration with cel-shaded urban aesthetic, clean lines, inspiring inclusive fitness vibe. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw` },
    { id: 3, title: "The Slim/Lanky Androgynous Youth", archetype: "Speed & Agility", prompt: `Full body character design of a very tall, slim, and lanky calisthenics athlete with pale blue-gray Mist-toned skin. 22 years old, androgynous build, long wiry limbs. Subtle glowing blue and purple neural energy lines are visible beneath the skin, intertwined with intricate minimalist line-art tattoos on their arms. Wearing baggy sweat shorts and an oversized breathable tank top. Short curly fade haircut, multiple ear piercings. Standing in a dynamic, ready-to-jump stance. Crisp digital illustration with cel-shaded urban aesthetic, clean lines. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw` },
    { id: 4, title: "The Mature Fuller Femme", archetype: "Wisdom & Balance", prompt: `Full body character design of a mature, fuller-figure calisthenics athlete with soft lavender-gray Dawn-toned skin. 62 years old, feminine build, carrying natural weight with dignified strength. Silver-white hair pulled into a high bun. Subtle glowing blue and purple neural energy lines pulse gently beneath her skin. Wearing a bright yellow athletic headwrap, a loose long-sleeve athletic top, and comfortable joggers. Smiling warmly, holding a wooden balance pole. Crisp digital illustration with cel-shaded urban aesthetic. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw` },
    { id: 5, title: "The Lean Athletic Amputee", archetype: "Adaptive Power", prompt: `Full body character design of a lean, compact athletic calisthenics athlete with soft terracotta Ember-toned skin. 28 years old, masculine build. His left arm from the elbow down is a sleek, high-tech carbon-fiber athletic prosthetic. Subtle glowing blue and purple neural energy lines flow beneath his skin and connect to the socket of his prosthetic arm. Wearing dark athletic shorts and no shirt. Hair in short neat twists. Standing confidently, chalking his remaining hand. Crisp digital illustration with cel-shaded urban aesthetic. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw` },
    { id: 6, title: "The Non-Binary Athlete", archetype: "Foundation", prompt: `Full body character design of an average, proportional build calisthenics athlete with medium-dark Slate gray skin. 32 years old, non-binary expression. Subtle glowing blue and purple neural energy lines visible beneath their skin. Striking vitiligo patterns as lighter gray patches. Wearing a neutral earth-toned matching sweat set. Buzzcut hair, stylish reading glasses. Standing in a grounded, balanced A-pose. Crisp digital illustration with cel-shaded urban aesthetic. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw` },
    { id: 7, title: "The Modest/Covered Athlete", archetype: "Inclusivity", prompt: `Full body character design of an average build calisthenics athlete with warm taupe-gray Dusk-toned skin. 26 years old, feminine expression. Wearing a sleek athletic sports hijab in black, long-sleeve moisture-wicking top, and loose training pants. Neural energy lines glow faintly through fabric. Standing in a strong warrior stance. Crisp digital illustration with cel-shaded urban aesthetic. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw` },
    { id: 8, title: "The Petite Mature Athlete", archetype: "Mobility", prompt: `Full body character design of a petite, wiry mature calisthenics athlete with pale blue-gray Mist-toned skin. 58 years old, masculine build. Short stature but incredibly toned, silver hair neatly combed back. Neural energy lines illuminate his joints. Wearing vintage short running shorts and a tight white tank top. Mid-stretch, demonstrating perfect flexibility. Crisp digital illustration with cel-shaded urban aesthetic. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw` },
    { id: 9, title: "The Muscular Stocky Street Athlete", archetype: "Heavy Metal Vibe", prompt: `Full body character design of a broad-shouldered, thick-torso calisthenics athlete with deep charcoal Shadow-toned skin. 30 years old, masculine build. Neural energy lines pulse vividly. Long straight black hair past shoulders, studded wrist cuffs, heavy black combat boots. Wearing dark cargo shorts and no shirt. Powerful wide-legged stance. Crisp digital illustration with cel-shaded urban aesthetic. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw` },
    { id: 10, title: "The Pregnant/Postpartum Athlete", archetype: "Body Journey", prompt: `Full body character design of a pregnant calisthenics athlete with soft terracotta Ember-toned skin. 33 years old, feminine build, third-trimester athletic belly. Neural energy lines wrap protectively around her core and shoulders. Wearing supportive maternity athletic leggings and a fitted sports tank. Hair in a messy topknot. Standing with hands on hips, radiating strength and life. Crisp digital illustration with cel-shaded urban aesthetic. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw` },
  ];

  const handleCopy = (prompt: string, id: number) => {
    copyToClipboard(prompt);
    setCopiedPrompt(id);
    setTimeout(() => setCopiedPrompt(null), 2000);
  };

  return (
    <section id="prompts" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#A87FE8]/20 to-transparent" />
      </div>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#A87FE8] mb-3">Generation Prompts</p>
          <h2 className="font-display font-extrabold text-4xl text-foreground mb-4">
            Prompt Library
          </h2>
          <p className="text-muted-foreground max-w-lg">
            10 ready-to-paste prompts for AI image generation. Each produces a unique, diverse character within the Cali-sthenics visual system.
          </p>
        </motion.div>

        <div className="space-y-3">
          {prompts.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="rounded-lg border border-border bg-white/[0.02] overflow-hidden"
            >
              <button
                onClick={() => setExpandedPrompt(expandedPrompt === p.id ? null : p.id)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-[#5ECFFF] font-bold w-6">
                    {String(p.id).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-display font-bold text-sm text-foreground">{p.title}</h4>
                    <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">{p.archetype}</p>
                  </div>
                </div>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${expandedPrompt === p.id ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {expandedPrompt === p.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4">
                      <div className="p-4 rounded-lg bg-black/30 border border-border relative group">
                        <p className="font-mono text-[11px] text-muted-foreground leading-relaxed pr-8">
                          {p.prompt}
                        </p>
                        <button
                          onClick={() => handleCopy(p.prompt, p.id)}
                          className="absolute top-3 right-3 p-1.5 rounded-md bg-white/10 hover:bg-white/20 transition-colors"
                          title="Copy prompt"
                        >
                          {copiedPrompt === p.id ? (
                            <Check className="w-3.5 h-3.5 text-[#5ECFFF]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Connections Section — Training Crews, Mentorships & Food Culture ─── */
function ConnectionsSection() {
  const [activeCrew, setActiveCrew] = useState<string>(trainingCrews[0].id);
  const [showMentorships, setShowMentorships] = useState(false);
  const [expandedFood, setExpandedFood] = useState<string | null>(null);

  const crew = trainingCrews.find(c => c.id === activeCrew)!;
  const crewMembers = crew.members.map(id => characters.find(c => c.id === id)).filter(Boolean) as Character[];

  return (
    <section id="connections" className="py-24 relative">
      <div className="container">
        {/* Section Header */}
        <div className="mb-16">
          <span className="font-mono text-xs text-[#5ECFFF] tracking-[0.3em] uppercase">Training Crews & Bonds</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mt-3 mb-4">
            Who Trains <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5ECFFF] to-[#A87FE8]">Together</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Movement is communal. These crews train together, eat together, and push each other.
            Every character belongs to a crew. Every crew has a table.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex gap-3 mb-10">
          <button
            onClick={() => setShowMentorships(false)}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              !showMentorships
                ? "bg-gradient-to-r from-[#5ECFFF]/20 to-[#A87FE8]/20 text-foreground border border-[#5ECFFF]/30"
                : "text-muted-foreground hover:text-foreground border border-border hover:border-[#5ECFFF]/20"
            }`}
          >
            <Network className="w-4 h-4 inline mr-2" />Training Crews ({trainingCrews.length})
          </button>
          <button
            onClick={() => setShowMentorships(true)}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              showMentorships
                ? "bg-gradient-to-r from-[#5ECFFF]/20 to-[#A87FE8]/20 text-foreground border border-[#5ECFFF]/30"
                : "text-muted-foreground hover:text-foreground border border-border hover:border-[#5ECFFF]/20"
            }`}
          >
            <Heart className="w-4 h-4 inline mr-2" />Mentorships ({mentorships.length})
          </button>
        </div>

        {/* Training Crews View */}
        {!showMentorships && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Crew Selector Sidebar */}
            <div className="lg:col-span-3 space-y-2">
              {trainingCrews.map((c) => (
                <button
                  key={c.id}
                  onClick={() => { setActiveCrew(c.id); setExpandedFood(null); }}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 group ${
                    activeCrew === c.id
                      ? "bg-gradient-to-r from-[#5ECFFF]/15 to-[#A87FE8]/10 border border-[#5ECFFF]/30 shadow-lg shadow-[#5ECFFF]/5"
                      : "border border-transparent hover:border-border hover:bg-white/5"
                  }`}
                >
                  <div className="font-display font-bold text-sm">{c.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{c.discipline}</div>
                  <div className="text-xs text-muted-foreground/60 mt-0.5">{c.members.length} members</div>
                </button>
              ))}
            </div>

            {/* Crew Detail Panel */}
            <div className="lg:col-span-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={crew.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Crew Header */}
                  <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-6 mb-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display font-bold text-2xl">{crew.name}</h3>
                        <p className="text-[#5ECFFF] font-mono text-sm mt-1">"{crew.motto}"</p>
                        <div className="flex flex-wrap gap-3 mt-3">
                          <span className="text-xs bg-white/5 border border-border rounded-full px-3 py-1">
                            <MapPin className="w-3 h-3 inline mr-1" />{crew.location}
                          </span>
                          <span className="text-xs bg-white/5 border border-border rounded-full px-3 py-1">
                            <Dumbbell className="w-3 h-3 inline mr-1" />{crew.discipline}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm mt-4 leading-relaxed">{crew.vibe}</p>
                  </div>

                  {/* Crew Members Grid */}
                  <div className="mb-6">
                    <h4 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">
                      <Users className="w-4 h-4 inline mr-2" />The Crew
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {crewMembers.map((char) => (
                        <div
                          key={char.id}
                          className="group rounded-xl border border-border bg-card/30 overflow-hidden hover:border-[#5ECFFF]/30 transition-all duration-300 hover:shadow-lg hover:shadow-[#5ECFFF]/5"
                        >
                          <div className="aspect-[3/4] overflow-hidden">
                            <img
                              src={char.imageUrl}
                              alt={char.name}
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                              loading="lazy"
                            />
                          </div>
                          <div className="p-3">
                            <div className="font-display font-bold text-xs truncate">{char.name}</div>
                            <div className="text-[10px] text-muted-foreground mt-0.5">{char.activity}</div>
                            <div className="flex items-center gap-1.5 mt-1.5">
                              <div
                                className="w-3 h-3 rounded-full border border-white/20"
                                style={{ backgroundColor: char.skinToneHex }}
                              />
                              <span className="text-[10px] text-muted-foreground">{char.skinTone}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Food Culture Panel */}
                  <div className="rounded-2xl border border-border bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm p-6">
                    <h4 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground mb-1">
                      <UtensilsCrossed className="w-4 h-4 inline mr-2" />What They Eat
                    </h4>
                    <p className="text-xs text-muted-foreground/60 mb-5">Movement is free. Food should be accessible.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {crew.food.map((item, i) => (
                        <button
                          key={i}
                          onClick={() => setExpandedFood(expandedFood === `${crew.id}-${i}` ? null : `${crew.id}-${i}`)}
                          className="text-left rounded-xl border border-border bg-white/[0.02] hover:bg-white/[0.05] p-4 transition-all duration-300 hover:border-[#5ECFFF]/20"
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="font-display font-bold text-sm">{item.name}</div>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-[10px] bg-[#5ECFFF]/10 text-[#5ECFFF] rounded-full px-2 py-0.5">{item.origin}</span>
                                {item.price && (
                                  <span className="text-[10px] bg-green-500/10 text-green-400 rounded-full px-2 py-0.5">{item.price}</span>
                                )}
                              </div>
                            </div>
                            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${
                              expandedFood === `${crew.id}-${i}` ? "rotate-180" : ""
                            }`} />
                          </div>
                          <AnimatePresence>
                            {expandedFood === `${crew.id}-${i}` && (
                              <motion.p
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="text-xs text-muted-foreground mt-3 leading-relaxed"
                              >
                                {item.note}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Mentorships View */}
        {showMentorships && (
          <div className="space-y-4">
            <p className="text-muted-foreground text-sm mb-8 max-w-2xl">
              Every great athlete had someone who believed in them first. These bonds shape the Cali-sthenics universe — 
              wisdom passed down, skills shared, and the quiet understanding that we grow faster together.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mentorships.map((m, i) => {
                const mentor = characters.find(c => c.id === m.mentorId);
                const mentee = characters.find(c => c.id === m.menteeId);
                if (!mentor || !mentee) return null;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-2xl border border-border bg-card/30 backdrop-blur-sm p-5 hover:border-[#A87FE8]/30 transition-all duration-300 hover:shadow-lg hover:shadow-[#A87FE8]/5"
                  >
                    {/* Mentor → Mentee Visual */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#5ECFFF]/40">
                          <img src={mentor.imageUrl} alt={mentor.name} className="w-full h-full object-cover object-top" />
                        </div>
                        <div>
                          <div className="font-display font-bold text-xs">{mentor.name}</div>
                          <div className="text-[10px] text-[#5ECFFF]">Mentor</div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#A87FE8] shrink-0" />
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#A87FE8]/40">
                          <img src={mentee.imageUrl} alt={mentee.name} className="w-full h-full object-cover object-top" />
                        </div>
                        <div>
                          <div className="font-display font-bold text-xs">{mentee.name}</div>
                          <div className="text-[10px] text-[#A87FE8]">Mentee</div>
                        </div>
                      </div>
                    </div>
                    {/* Story */}
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{m.story}</p>
                    {/* Lesson */}
                    <div className="rounded-lg bg-gradient-to-r from-[#5ECFFF]/5 to-[#A87FE8]/5 border border-[#5ECFFF]/10 px-4 py-3">
                      <div className="text-[10px] uppercase tracking-wider text-[#5ECFFF] mb-1 font-mono">The Lesson</div>
                      <p className="text-xs text-foreground/80 italic leading-relaxed">"{m.lesson}"</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Food Philosophy Footer */}
        <div className="mt-16 rounded-2xl border border-border bg-gradient-to-r from-[#5ECFFF]/5 via-transparent to-[#A87FE8]/5 p-8">
          <h4 className="font-display font-bold text-lg mb-3">Food Philosophy</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
            <div className="flex gap-3">
              <span className="text-[#5ECFFF] text-lg">01</span>
              <p><strong className="text-foreground">Movement is free.</strong> Food should be accessible. Rice and beans is a complete protein. Fruit from the tree is free.</p>
            </div>
            <div className="flex gap-3">
              <span className="text-[#5ECFFF] text-lg">02</span>
              <p><strong className="text-foreground">Cultural pride.</strong> Abuela's recipes, mom's meal prep, the neighborhood spot. You eat where you're from.</p>
            </div>
            <div className="flex gap-3">
              <span className="text-[#5ECFFF] text-lg">03</span>
              <p><strong className="text-foreground">Treat days are real.</strong> Pan dulce, paletas, chin chin — joy is part of health. You bring enough for the crew.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Downloads Section — ZIP Asset Packs ─── */
function DownloadsSection() {
  const [downloading, setDownloading] = useState<string | null>(null);
  const [progress, setProgress] = useState({ current: 0, total: 0, label: "" });

  const packs = [
    {
      id: "all",
      title: "Complete Library",
      description: "Every character, every card, every scene. The full Cali-sthenics universe.",
      filter: () => characters,
      count: characters.length,
      accent: "#5ECFFF",
    },
    {
      id: "reference",
      title: "OG Reference",
      description: "The original 6 characters that started it all.",
      filter: () => characters.filter(c => c.category === "reference"),
      count: characters.filter(c => c.category === "reference").length,
      accent: "#A87FE8",
    },
    {
      id: "wave1",
      title: "Wave 1 — Street",
      description: "Parkour, longboarding, flowrope, weighted calisthenics.",
      filter: () => characters.filter(c => c.category === "wave1"),
      count: characters.filter(c => c.category === "wave1").length,
      accent: "#5ECFFF",
    },
    {
      id: "wave2",
      title: "Wave 2 — Flow",
      description: "Handbalancing, rings, bo staff, slacklining, ground flow.",
      filter: () => characters.filter(c => c.category === "wave2"),
      count: characters.filter(c => c.category === "wave2").length,
      accent: "#A87FE8",
    },
    {
      id: "wave3",
      title: "Wave 3 — Expand",
      description: "Rope climbing, acro yoga, dance fitness, tai chi, tricking, and Cali tattooed characters.",
      filter: () => characters.filter(c => c.category === "wave3"),
      count: characters.filter(c => c.category === "wave3").length,
      accent: "#5ECFFF",
    },
    {
      id: "adaptive",
      title: "Adaptive Athletics",
      description: "Wheelchair basketball, blade running, seated archery, adaptive climbing.",
      filter: () => characters.filter(c => c.category === "adaptive"),
      count: characters.filter(c => c.category === "adaptive").length,
      accent: "#F59E0B",
    },
    {
      id: "iconic",
      title: "Iconic — Larger Than Life",
      description: "The newest wave. Twin Latina ballers, Caltech DJ, postal runner, surfskater, tennis phenom — each HUGE against real CA landmarks.",
      filter: () => characters.filter(c => c.category === "iconic"),
      count: characters.filter(c => c.category === "iconic").length,
      accent: "#F43F5E",
    },
  ];

  const handleDownload = async (pack: typeof packs[0]) => {
    setDownloading(pack.id);
    try {
      await downloadCharacterZip(
        pack.filter(),
        `moveseum_${pack.id}_pack`,
        (p) => setProgress(p)
      );
    } catch (e) {
      console.error("Download failed:", e);
    } finally {
      setDownloading(null);
      setProgress({ current: 0, total: 0, label: "" });
    }
  };

  return (
    <section id="downloads" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#5ECFFF]/20 to-transparent" />
      </div>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#5ECFFF] mb-3">Asset Packs</p>
          <h2 className="font-display font-extrabold text-4xl text-foreground mb-4">
            Download Library
          </h2>
          <p className="text-muted-foreground max-w-lg">
            Grab character packs as ZIP files. Each includes base cards, flip cards, California lifestyle scenes, and metadata JSON for every character.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {packs.map((pack, i) => (
            <motion.div
              key={pack.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative rounded-xl border border-border bg-white/[0.02] p-6 hover:border-white/20 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: pack.accent + "15" }}
                >
                  <Package className="w-5 h-5" style={{ color: pack.accent }} />
                </div>
                <span className="font-mono text-xs px-2 py-1 rounded-full border border-border text-muted-foreground">
                  {pack.count} characters
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-foreground mb-2">{pack.title}</h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{pack.description}</p>

              <button
                onClick={() => handleDownload(pack)}
                disabled={downloading !== null}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 disabled:opacity-50"
                style={{
                  backgroundColor: downloading === pack.id ? pack.accent + "30" : pack.accent + "15",
                  color: pack.accent,
                  border: `1px solid ${pack.accent}30`,
                }}
              >
                {downloading === pack.id ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{progress.total > 0 ? `${Math.round((progress.current / progress.total) * 100)}%` : "Preparing..."}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download ZIP</span>
                  </>
                )}
              </button>

              {downloading === pack.id && progress.label && (
                <div className="mt-3">
                  <div className="w-full h-1 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${progress.total > 0 ? (progress.current / progress.total) * 100 : 0}%`,
                        backgroundColor: pack.accent,
                      }}
                    />
                  </div>
                  <p className="font-mono text-[10px] text-muted-foreground mt-1.5 truncate">{progress.label}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 p-4 rounded-lg border border-border bg-white/[0.01] flex items-start gap-3"
        >
          <FileText className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            Each ZIP includes a <span className="text-foreground font-medium">README.md</span> with style rules (gray skin palette, "Cali" tattoo convention, neural glow specs) and per-character <span className="text-foreground font-medium">metadata.json</span> files for integration into your pipeline.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Mission Section — calisthenics.org ─── */
function MissionSection() {
  const glowStates = [
    { name: "Flow Stasis", desc: "Glow is dim. Lines barely visible. Going through the motions.", color: "#5ECFFF", opacity: 0.2 },
    { name: "Flickering", desc: "Glow pulses unevenly. Searching for connection. The effort is real.", color: "#5ECFFF", opacity: 0.4 },
    { name: "Building", desc: "Momentum found. Entering flow. Lines brighten at the joints.", color: "#5ECFFF", opacity: 0.65 },
    { name: "Full Sthenics", desc: "Complete luminosity. Fully present, fully capable, fully themselves.", color: "#A87FE8", opacity: 1 },
    { name: "Sthenics Lost", desc: "Post-injury, post-doubt. Glow almost gone. The return arc begins.", color: "#A87FE8", opacity: 0.15 },
  ];

  return (
    <section id="mission" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#5ECFFF]/20 to-transparent" />
        <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] rounded-full bg-[#5ECFFF] opacity-[0.03] blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[#A87FE8] opacity-[0.04] blur-[120px]" />
      </div>

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#5ECFFF] mb-3">The Mission</p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground mb-6">
            Find the Champion Inside
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Cali-Sthenics is a fitness graphic novel universe set in California where movement mastery is a visible superpower, and every character's story leads to a training truth. The closest reference points: Marvel (world-building architecture) + Gorillaz (fiction as delivery mechanism) + Dragon Ball Z (power levels as visible, trainable, loseable).
          </p>
        </motion.div>

        {/* What is Sthenics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-[#5ECFFF]/20 bg-gradient-to-br from-[#5ECFFF]/5 to-transparent p-8 md:p-12 mb-12"
        >
          <div className="max-w-3xl">
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-foreground mb-4">
              Sthenics — Flow State Made Visible
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              From Greek <em>sthenos</em> — strength, force, vitality. Already embedded inside the word 'calisthenics.' We excavated what was always there and made it stand alone. When a character is fully present in movement, their skin becomes luminous. The Neural Cyan and Neural Purple glow lines beneath the skin activate, intensify, and radiate. The glow is never decorative. It is always emotionally honest.
            </p>
            <div className="grid sm:grid-cols-5 gap-3">
              {glowStates.map((state, i) => (
                <motion.div
                  key={state.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-lg border border-border bg-black/20 p-4 text-center"
                >
                  <div
                    className="w-8 h-8 rounded-full mx-auto mb-3 border"
                    style={{
                      backgroundColor: state.color,
                      opacity: state.opacity,
                      borderColor: state.color,
                      boxShadow: `0 0 ${state.opacity * 20}px ${state.color}${Math.round(state.opacity * 80).toString(16).padStart(2, '0')}`,
                    }}
                  />
                  <p className="font-display font-bold text-xs text-foreground mb-1">{state.name}</p>
                  <p className="text-[11px] text-muted-foreground leading-snug">{state.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Three Pillars */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
            className="rounded-xl border border-border bg-white/[0.02] p-8"
          >
            <div className="w-12 h-12 rounded-lg bg-[#5ECFFF]/10 flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-[#5ECFFF]" />
            </div>
            <h3 className="font-display font-bold text-xl text-foreground mb-3">Movement is Free</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You don't need a gym membership or expensive equipment. A pull-up bar, a park, a sidewalk — that's your arena. Calisthenics meets you where you are, with what you have. The streets of California are the greatest gym on earth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-xl border border-border bg-white/[0.02] p-8"
          >
            <div className="w-12 h-12 rounded-lg bg-[#A87FE8]/10 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-[#A87FE8]" />
            </div>
            <h3 className="font-display font-bold text-xl text-foreground mb-3">Community Over Competition</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The community at <a href="https://calisthenics.org" target="_blank" rel="noopener noreferrer" className="text-[#5ECFFF] hover:underline font-medium">calisthenics.org</a> doesn't judge skin or looks. They help others based on humanity. A supportive community of people driven to move and to master their movement with fun and friends.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-xl border border-border bg-white/[0.02] p-8"
          >
            <div className="w-12 h-12 rounded-lg bg-rose-400/10 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-rose-400" />
            </div>
            <h3 className="font-display font-bold text-xl text-foreground mb-3">Body Doubling</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Each episode contains a Body Double segment — real footage viewers train alongside. Nervous system co-regulation for neurodivergent practitioners who cannot start movement tasks alone. Sometimes you just need someone to ride with.
            </p>
          </motion.div>
        </div>

        {/* The Six-Beat Story Structure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-[#A87FE8]/20 bg-gradient-to-br from-[#A87FE8]/5 to-transparent p-8 md:p-12 mb-12"
        >
          <h3 className="font-display font-extrabold text-2xl text-foreground mb-6">
            The Six-Beat Story Structure
          </h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-2xl">
            Every character scene — whether a full episode or a 90-second hook — follows this arc:
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { beat: "1", title: "Ordinary State", desc: "Character before the movement. Sthenics dim or flickering. Who are they today?" },
              { beat: "2", title: "The Call", desc: "Something pulls them toward movement. Internal. A feeling remembered. A bar seen." },
              { beat: "3", title: "Resistance", desc: "They try and fail, or hesitate. NEVER skip this. Skipping it is why most fitness content feels false." },
              { beat: "4", title: "Micro-Breakthrough", desc: "Not mastery. One small thing works. Glow flickers on. The emotional peak of the hook." },
              { beat: "5", title: "The Cut", desc: "Hard transition to real footage. Fiction ends. Reality begins. The bridge." },
              { beat: "6", title: "Protocol", desc: "Real movement. Real progression. The training payoff that was earned by the story." },
            ].map((item, i) => (
              <motion.div
                key={item.beat}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-lg border border-border bg-black/20 p-5"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs font-bold text-[#A87FE8] bg-[#A87FE8]/10 px-2 py-0.5 rounded">
                    Beat {item.beat}
                  </span>
                  <span className="font-display font-bold text-sm text-foreground">{item.title}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* The Five-Property Network */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-border bg-white/[0.02] p-8 md:p-12 mb-12"
        >
          <h3 className="font-display font-extrabold text-2xl text-foreground mb-3">
            The Five-Property Network
          </h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-2xl">
            Every image is a node in a five-property network. One image creates five network connections. This is why location specificity in Flip 2 images matters beyond aesthetics.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { domain: "cali-sthenics.com", role: "The Universe", desc: "Character roster, California location map, episode pages", color: "#5ECFFF" },
              { domain: "calisthenics.org", role: "Community", desc: "Circle.so community, Chrome Joint Method curriculum", color: "#A87FE8" },
              { domain: "calisthenic.org", role: "Archive", desc: "Reference hub, OG2 progressions, movement taxonomy", color: "#5ECFFF" },
              { domain: "moveseum.com", role: "Directory", desc: "74+ exercises organized by movement pattern", color: "#A87FE8" },
              { domain: "YouTube", role: "Video Layer", desc: "Episodes use character panels as Hook scenes", color: "#5ECFFF" },
            ].map((item, i) => (
              <motion.div
                key={item.domain}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-lg border border-border bg-black/20 p-4"
              >
                <div className="w-2 h-2 rounded-full mb-3" style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}60` }} />
                <p className="font-mono text-xs text-foreground font-bold mb-0.5">{item.domain}</p>
                <p className="font-display text-xs font-semibold mb-1" style={{ color: item.color }}>{item.role}</p>
                <p className="text-[11px] text-muted-foreground leading-snug">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-[#5ECFFF]/20 bg-gradient-to-br from-[#5ECFFF]/5 to-[#A87FE8]/5 p-8 md:p-12"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-foreground mb-4">
              The Point of the Stories
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Every character in this universe — from the wheelchair basketball player to the Caltech DJ, from the twin Latina ballers to the elder surfer with his headband — exists to help others find champions inside of themselves. These aren't fictional heroes. They're reflections of real people living extraordinary lives through movement.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              At <a href="https://calisthenics.org" target="_blank" rel="noopener noreferrer" className="text-[#5ECFFF] hover:underline font-medium">calisthenics.org</a>, we provide videos with guidance on calisthenics workouts and body doubling to help people get started and keep going. No judgment. No gatekeeping. Just movement, community, and the belief that everyone deserves to feel powerful in their own body.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://calisthenics.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-gradient-to-r from-[#5ECFFF] to-[#A87FE8] text-black font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Join the Community
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://moveseum.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border border-border text-foreground font-bold text-sm hover:bg-white/5 transition-colors"
              >
                Explore Moveseum
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="py-16 border-t border-border">
      <div className="container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#5ECFFF] to-[#A87FE8] flex items-center justify-center">
                <Zap className="w-4 h-4 text-black" />
              </div>
              <span className="font-display font-bold text-lg">CALI-STHENICS</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A transmedia fitness fiction universe. Every character's story leads to a training truth.
            </p>
          </div>
          <div>
            <h4 className="font-display font-bold text-sm text-foreground mb-3">The Five-Property Network</h4>
            <div className="space-y-2">
              <a href="https://cali-sthenics.com" target="_blank" rel="noopener noreferrer" className="block text-sm text-muted-foreground hover:text-[#5ECFFF] transition-colors">cali-sthenics.com — The Universe</a>
              <a href="https://calisthenics.org" target="_blank" rel="noopener noreferrer" className="block text-sm text-muted-foreground hover:text-[#5ECFFF] transition-colors">calisthenics.org — Community</a>
              <a href="https://calisthenic.org" target="_blank" rel="noopener noreferrer" className="block text-sm text-muted-foreground hover:text-[#5ECFFF] transition-colors">calisthenic.org — Reference Archive</a>
              <a href="https://moveseum.com" target="_blank" rel="noopener noreferrer" className="block text-sm text-muted-foreground hover:text-[#5ECFFF] transition-colors">moveseum.com — Exercise Directory</a>
            </div>
          </div>
          <div>
            <h4 className="font-display font-bold text-sm text-foreground mb-3">Universe Stats</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>{characters.length} Characters</p>
              <p>{characters.length * 2 + characters.filter(c => c.flip2Url).length} Individual Cards</p>
              <p>{sceneCards.length} California Scenes</p>
              <p>6 Skin Tones · 5 Glow States</p>
            </div>
          </div>
          <div>
            <h4 className="font-display font-bold text-sm text-foreground mb-3">The Ethos</h4>
            <p className="text-sm text-muted-foreground leading-relaxed italic">
              "The superhero level of life is within reach. Not through superpowers — through movement, community, and the flow state that comes when your body and mind connect."
            </p>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            Every body. Every story. Every movement.
          </p>
          <p className="text-xs text-muted-foreground">
            © 2026{" "}
            <a href="https://moveseum.com" target="_blank" rel="noopener noreferrer" className="text-[#5ECFFF] hover:underline">
              Moveseum
            </a>{" "}
            — You Live Super
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBar activeSection={activeSection} />
      <HeroSection />
      <RosterSection />
      <ScenesSection />
      <PaletteSection />
      <StyleGuideSection />
      <ConnectionsSection />
      <DownloadsSection />
      <PromptLibrarySection />
      <MissionSection />
      <Footer />
    </div>
  );
}
