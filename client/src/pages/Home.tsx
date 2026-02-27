/*
 * Moveseum Brand Kit Asset Library
 * Design: Neural Canvas — Bioluminescent Dark Gallery
 * Deep black canvas, characters glow against darkness,
 * neural cyan/purple as UI accent language
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { characters, skinTones, brandColors, archetypes, type Character } from "@/lib/characters";
import { Copy, Check, X, Download, ChevronDown, Zap, Eye, Palette, Users, FileText, Search } from "lucide-react";

// ─── Utility ───
function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text);
}

// ─── Navigation ───
function NavBar({ activeSection }: { activeSection: string }) {
  const sections = [
    { id: "hero", label: "Home", icon: Zap },
    { id: "roster", label: "Roster", icon: Users },
    { id: "palette", label: "Palette", icon: Palette },
    { id: "style", label: "Style Guide", icon: Eye },
    { id: "prompts", label: "Prompts", icon: FileText },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#5ECFFF] to-[#A87FE8] flex items-center justify-center">
            <Zap className="w-4 h-4 text-black" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">MOVESEUM</span>
          <span className="text-xs font-mono text-muted-foreground ml-1 hidden sm:inline">BRAND KIT</span>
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
      </div>
    </nav>
  );
}

// ─── Hero Section ───
function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden pt-16">
      {/* Ambient glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#5ECFFF] opacity-[0.04] blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#A87FE8] opacity-[0.05] blur-[100px]" />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#5ECFFF] mb-4">
                Brand Asset Library v1.0
              </p>
              <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
                <span className="text-gradient-neural">Moveseum</span>
                <br />
                <span className="text-foreground">Character</span>
                <br />
                <span className="text-muted-foreground">Universe</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg text-muted-foreground max-w-md leading-relaxed"
            >
              A living museum of movement. Inclusive calisthenics characters with
              cel-shaded urban aesthetics and neural energy — every body, every story.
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
                <span className="font-display font-bold text-3xl text-foreground">{skinTones.length}</span>
                <span className="text-sm text-muted-foreground">Skin Tones</span>
              </div>
              <div className="w-px h-8 bg-border" />
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-3xl text-foreground">10</span>
                <span className="text-sm text-muted-foreground">Prompts</span>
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
                Browse Roster
                <ChevronDown className="w-4 h-4" />
              </a>
              <a
                href="#prompts"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border text-foreground font-semibold text-sm hover:bg-white/5 transition-colors"
              >
                Prompt Library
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
              {characters.slice(0, 6).map((char, i) => (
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
                  {/* Ambient glow on hover */}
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

// ─── Character Card ───
function CharacterCard({ character, onClick }: { character: Character; onClick: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="group relative rounded-lg overflow-hidden bg-card border border-border hover:border-[#5ECFFF]/30 transition-all duration-300 cursor-pointer"
    >
      {/* Image */}
      <div className="relative aspect-[3/5] overflow-hidden bg-[#0E0E10]">
        <img
          src={character.imageUrl}
          alt={character.name}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Hover glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* Category badge */}
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
            character.category === "reference"
              ? "bg-[#A87FE8]/20 text-[#A87FE8] border border-[#A87FE8]/30"
              : "bg-[#5ECFFF]/20 text-[#5ECFFF] border border-[#5ECFFF]/30"
          }`}>
            {character.category === "reference" ? "REF" : "GEN"}
          </span>
        </div>
        {/* Skin tone chip */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div
            className="w-3 h-3 rounded-full border border-white/30"
            style={{ backgroundColor: character.skinToneHex }}
          />
          <span className="font-mono text-[10px] text-white/80">{character.skinTone}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-3 space-y-1.5">
        <h3 className="font-display font-bold text-sm text-foreground truncate">{character.name}</h3>
        <p className="font-mono text-[10px] text-[#5ECFFF] uppercase tracking-wider">{character.archetype}</p>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span>{character.age}yo</span>
          <span className="text-border">·</span>
          <span>{character.genderExpression}</span>
          <span className="text-border">·</span>
          <span>{character.build.split(",")[0]}</span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Character Detail Modal ───
function CharacterDetail({ character, onClose }: { character: Character; onClose: () => void }) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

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
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-card border border-border shadow-2xl"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative bg-[#0A0A0C] flex items-center justify-center p-8">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#5ECFFF] opacity-[0.06] blur-[80px]" />
              <div className="absolute bottom-0 right-0 w-[200px] h-[200px] rounded-full bg-[#A87FE8] opacity-[0.06] blur-[60px]" />
            </div>
            <img
              src={character.imageUrl}
              alt={character.name}
              className="relative z-10 max-h-[70vh] object-contain"
            />
          </div>

          {/* Details */}
          <div className="p-6 space-y-5 overflow-y-auto">
            <div>
              <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-medium mb-2 ${
                character.category === "reference"
                  ? "bg-[#A87FE8]/20 text-[#A87FE8]"
                  : "bg-[#5ECFFF]/20 text-[#5ECFFF]"
              }`}>
                {character.category === "reference" ? "REFERENCE" : "GENERATED"}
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
                ["Outfit", character.outfit],
                ["Pose", character.pose],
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

            {/* Key Features */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Key Features</p>
              <div className="flex flex-wrap gap-1.5">
                {character.keyFeatures.map((f) => (
                  <span
                    key={f}
                    className="px-2.5 py-1 rounded-md text-xs bg-[#5ECFFF]/10 text-[#5ECFFF] border border-[#5ECFFF]/20"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Prompt */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Generation Prompt</p>
                <button
                  onClick={() => handleCopy(character.prompt, "prompt")}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-[#5ECFFF] transition-colors"
                >
                  {copiedField === "prompt" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedField === "prompt" ? "Copied" : "Copy"}
                </button>
              </div>
              <div className="p-3 rounded-lg bg-black/30 border border-border">
                <p className="font-mono text-[11px] text-muted-foreground leading-relaxed">{character.prompt}</p>
              </div>
            </div>

            {/* Download */}
            <a
              href={character.imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/10 text-foreground text-sm font-medium hover:bg-white/15 transition-colors"
            >
              <Download className="w-4 h-4" />
              Open Full Resolution
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Character Roster Section ───
function RosterSection() {
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCharacters = characters.filter((c) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "reference" && c.category === "reference") ||
      (filter === "generated" && c.category === "generated") ||
      c.tags.includes(filter) ||
      c.skinTone.toLowerCase() === filter.toLowerCase() ||
      c.genderExpression.toLowerCase() === filter.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.archetype.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tags.some((t) => t.includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const filterOptions = [
    { value: "all", label: "All Characters" },
    { value: "reference", label: "Reference" },
    { value: "generated", label: "Generated" },
    { value: "masculine", label: "Masculine" },
    { value: "feminine", label: "Feminine" },
    { value: "inclusive", label: "Inclusive" },
  ];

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
            The Full Lineup
          </h2>
          <p className="text-muted-foreground max-w-lg">
            Every body type, every expression, every story. Click any character to see full specs, skin tone data, and the generation prompt.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search characters..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-md bg-white/5 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#5ECFFF]/40 transition-colors"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {filterOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFilter(opt.value)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                  filter === opt.value
                    ? "bg-[#5ECFFF]/15 text-[#5ECFFF] border border-[#5ECFFF]/30"
                    : "bg-white/5 text-muted-foreground border border-border hover:text-foreground hover:bg-white/10"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredCharacters.map((char) => (
              <CharacterCard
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
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedChar && (
          <CharacterDetail character={selectedChar} onClose={() => setSelectedChar(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── Color Palette Section ───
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
            The Moveseum palette is built on desaturated, cool-shifted tones — characters have gray-blue skin rather than naturalistic tones, giving a "living statue" museum-exhibit feel.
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
                <button
                  onClick={() => handleCopy(tone.hex)}
                  className="w-full text-left"
                >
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
                <p className="text-sm text-muted-foreground">Primary energy accent. Used for active neural lines, UI highlights, and interactive states. Represents kinetic power and connectivity.</p>
              </div>
            </div>
            <div className="relative p-6 rounded-xl border border-[#A87FE8]/20 bg-[#A87FE8]/[0.03] overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#A87FE8] opacity-[0.08] blur-[60px]" />
              <div className="relative">
                <div className="w-16 h-16 rounded-lg mb-4" style={{ backgroundColor: "#A87FE8", boxShadow: "0 0 30px rgba(168,127,232,0.4)" }} />
                <h4 className="font-display font-bold text-lg text-foreground">Neural Purple</h4>
                <p className="font-mono text-xs text-[#A87FE8] mb-2">#A87FE8</p>
                <p className="text-sm text-muted-foreground">Secondary energy accent. Used for deeper neural pathways, hover states, and secondary highlights. Represents inner potential and depth.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Style Guide Section ───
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
            The definitive reference for maintaining visual consistency across all Moveseum character illustrations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Art Style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-xl bg-white/[0.02] border border-border"
          >
            <h3 className="font-display font-bold text-lg text-foreground mb-4">Rendering Technique</h3>
            <ul className="space-y-3">
              {[
                "Cel-shaded digital illustration with clean, defined outlines",
                "Bold black line work with consistent stroke weight",
                "Flat color fills with minimal gradient shading (shadow planes only)",
                "Comic-book / graphic-novel influenced proportions",
                "Neutral gallery gray background (#C8C8C8)",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#5ECFFF] mt-1.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Neural Energy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-xl bg-white/[0.02] border border-border"
          >
            <h3 className="font-display font-bold text-lg text-foreground mb-4">Neural Energy Lines</h3>
            <ul className="space-y-3">
              {[
                "Subtle glowing blue (#5ECFFF) and purple (#A87FE8) lines beneath skin surface",
                "Concentrated at joints: neck, shoulders, forearms, knees",
                "Suggest inner kinetic power and neural connectivity",
                "Soft white glow halo around the brightest nodes",
                "The brand's signature sci-fi element — never omit",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#A87FE8] mt-1.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Clothing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-xl bg-white/[0.02] border border-border"
          >
            <h3 className="font-display font-bold text-lg text-foreground mb-4">Clothing & Styling</h3>
            <ul className="space-y-3">
              {[
                "Urban streetwear meets athletic wear aesthetic",
                "Tank tops, joggers, cargo shorts, sports bras, leggings",
                "Sneaker culture: Jordans, runners, combat boots",
                "Accessories: snapback caps, ski masks, gold hoops, glasses",
                "Palette: black, olive/army green, charcoal, navy, earth tones",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#5ECFFF] mt-1.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Body Diversity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-xl bg-white/[0.02] border border-border"
          >
            <h3 className="font-display font-bold text-lg text-foreground mb-4">Body Diversity Mandate</h3>
            <ul className="space-y-3">
              {[
                "Range: slim/lanky, average, muscular, plus-size, petite, curvy, pregnant",
                "Ages: 20s through 60s represented",
                "Gender: masculine, feminine, androgynous, non-binary",
                "Inclusive: prosthetics, vitiligo, hijab, natural hair textures",
                "Every body is an athlete — no hierarchy of fitness",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#A87FE8] mt-1.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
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

// ─── Prompt Library Section ───
function PromptLibrarySection() {
  const [copiedPrompt, setCopiedPrompt] = useState<number | null>(null);
  const [expandedPrompt, setExpandedPrompt] = useState<number | null>(null);

  const prompts = [
    {
      id: 1,
      title: "The Curvy/Athletic Femme",
      archetype: "Flow & Core",
      prompt: `Full body character design of a curvy athletic calisthenics athlete with warm taupe-gray Dusk-toned skin. 30 years old, feminine build, strong legs, pear-shaped with a soft but highly capable core. Subtle glowing blue and purple neural energy lines visible beneath her skin surface at her neck, shoulders, and forearms. Wearing high-waisted olive green leggings and a cropped black sports bra. Thick natural afro hair, small gold hoop earrings. Standing in a confident relaxed athletic stance, one hand on hip. Crisp digital illustration with cel-shaded urban aesthetic, clean lines, inspiring inclusive fitness vibe. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw`,
    },
    {
      id: 2,
      title: "The Plus-Size / Powerful Canvas Masculine",
      archetype: "Raw Strength",
      prompt: `Full body character design of a fuller-figure, heavy-build calisthenics athlete with deep charcoal Shadow-toned skin. 35 years old, masculine build, broad, solid, and plus-size with immense absolute strength. Subtle glowing blue and purple neural energy lines pulse powerfully beneath his skin surface at his thick forearms and neck. Wearing an oversized vintage graphic cutoff tee and baggy black sweatpants. Clean shaved head with a neat beard. He is adjusting a wrist wrap, looking determined. Crisp digital illustration with cel-shaded urban aesthetic, clean lines, inspiring inclusive fitness vibe. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw`,
    },
    {
      id: 3,
      title: "The Slim/Lanky Androgynous Youth",
      archetype: "Speed & Agility",
      prompt: `Full body character design of a very tall, slim, and lanky calisthenics athlete with pale blue-gray Mist-toned skin. 22 years old, androgynous build, long wiry limbs. Subtle glowing blue and purple neural energy lines are visible beneath the skin, intertwined with intricate minimalist line-art tattoos on their arms. Wearing baggy sweat shorts and an oversized breathable tank top. Short curly fade haircut, multiple ear piercings. Standing in a dynamic, ready-to-jump stance. Crisp digital illustration with cel-shaded urban aesthetic, clean lines, inspiring inclusive fitness vibe. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw`,
    },
    {
      id: 4,
      title: "The Mature Fuller Femme",
      archetype: "50+ Wisdom & Balance",
      prompt: `Full body character design of a mature, fuller-figure calisthenics athlete with soft lavender-gray Dawn-toned skin. 62 years old, feminine build, carrying natural weight with dignified strength. Natural age indicators include subtle crepe skin at the elbows and silver-white hair pulled into a high bun. Subtle glowing blue and purple neural energy lines pulse gently beneath her skin, showing energy doesn't age. Wearing a bright yellow athletic headwrap, a loose long-sleeve athletic top, and comfortable joggers. Smiling warmly, holding a wooden balance pole. Crisp digital illustration with cel-shaded urban aesthetic, clean lines. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw`,
    },
    {
      id: 5,
      title: "The Lean Athletic Amputee",
      archetype: "Adaptive Power",
      prompt: `Full body character design of a lean, compact athletic calisthenics athlete with soft terracotta Ember-toned skin. 28 years old, masculine build. His left arm from the elbow down is a sleek, high-tech carbon-fiber athletic prosthetic. Subtle glowing blue and purple neural energy lines flow beneath his skin surface and visually connect to the socket of his prosthetic arm. Wearing dark athletic shorts and no shirt, showing a highly defined core. Hair in short neat twists. Standing confidently, chalking his remaining hand. Crisp digital illustration with cel-shaded urban aesthetic, clean lines. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw`,
    },
    {
      id: 6,
      title: "The Average Build Non-Binary Athlete",
      archetype: "Foundation",
      prompt: `Full body character design of an average, proportional build calisthenics athlete with medium-dark Slate gray skin. 32 years old, non-binary expression. Subtle glowing blue and purple neural energy lines are visible beneath their skin surface at the neck and forearms. They have striking vitiligo patterns that appear as lighter gray patches on the Slate skin. Wearing a neutral earth-toned matching sweat set (joggers and crewneck pushed up at the sleeves). Buzzcut hair, stylish reading glasses. Standing in a grounded, perfectly balanced A-pose. Crisp digital illustration with cel-shaded urban aesthetic, clean lines. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw`,
    },
    {
      id: 7,
      title: "The Modest/Covered Athlete",
      archetype: "Inclusivity",
      prompt: `Full body character design of an average build calisthenics athlete with warm taupe-gray Dusk-toned skin visible on her face and hands. 26 years old, feminine expression. Wearing a sleek, athletic sports hijab in black, a long-sleeve moisture-wicking athletic top, and loose training pants. Subtle glowing blue and purple neural energy lines are visible glowing faintly through the fabric of her sleeves and at her hands, suggesting immense inner kinetic power. Standing in a strong warrior stance. Crisp digital illustration with cel-shaded urban aesthetic, clean lines, inspiring inclusive fitness vibe. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw`,
    },
    {
      id: 8,
      title: "The Petite Mature Athlete",
      archetype: "50+ Mobility",
      prompt: `Full body character design of a petite, wiry mature calisthenics athlete with pale blue-gray Mist-toned skin. 58 years old, masculine build. Short stature but incredibly toned, with natural age indicators like wise crow's feet and silver hair neatly combed back. Subtle glowing blue and purple neural energy lines illuminate his joints, emphasizing deep mobility and joint health. Wearing vintage short running shorts and a tight white tank top. He is mid-stretch, demonstrating perfect flexibility. Crisp digital illustration with cel-shaded urban aesthetic, clean lines. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw`,
    },
    {
      id: 9,
      title: "The Muscular Stocky Street Athlete",
      archetype: "Heavy Metal Vibe",
      prompt: `Full body character design of a broad-shouldered, thick-torso calisthenics athlete with deep charcoal Shadow-toned skin. 30 years old, masculine build. Subtle glowing blue and purple neural energy lines pulse vividly beneath his skin. Heavy alternative styling: long straight black hair past his shoulders, studded wrist cuffs, and heavy black combat boots instead of sneakers. Wearing dark cargo shorts and no shirt. Powerful, wide-legged stance. Crisp digital illustration with cel-shaded urban aesthetic, clean lines. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw`,
    },
    {
      id: 10,
      title: "The Pregnant/Postpartum Athlete",
      archetype: "Body Journey",
      prompt: `Full body character design of a pregnant calisthenics athlete with soft terracotta Ember-toned skin. 33 years old, feminine build, proudly displaying a third-trimester athletic belly. Subtle glowing blue and purple neural energy lines are visible beneath her skin surface, wrapping protectively around her core and shoulders. Wearing supportive maternity athletic leggings and a fitted sports tank. Hair in a messy topknot. Standing with hands resting gently on her hips, radiating strength and life. Crisp digital illustration with cel-shaded urban aesthetic, clean lines, inspiring inclusive fitness vibe. Neutral gallery gray background. NO TEXT anywhere. --ar 16:9 --style raw`,
    },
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
            10 ready-to-paste prompts for AI image generation. Each is designed to produce a unique, diverse character within the Moveseum visual system.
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
              {/* Header */}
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

              {/* Expanded content */}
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

// ─── Footer ───
function Footer() {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-sm bg-gradient-to-br from-[#5ECFFF] to-[#A87FE8] flex items-center justify-center">
              <Zap className="w-3 h-3 text-black" />
            </div>
            <span className="font-display font-bold text-sm">MOVESEUM</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Brand Kit Asset Library — Every body, every story, every movement.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ───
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
      <PaletteSection />
      <StyleGuideSection />
      <PromptLibrarySection />
      <Footer />
    </div>
  );
}
