/*
 * Cali-sthenics Character Universe — Full Roster v3.0
 * Design: Neural Canvas — Bioluminescent Dark Gallery
 * 75+ characters, each with base card + flip card(s)
 * California Athletics & Fitness Lifestyles
 * Tattoo rule: any tattoo text reads "Cali" (cali-sthenics)
 * © 2026 Moveseum — moveseum.com
 */

export interface Character {
  id: string;
  name: string;
  archetype: string;
  age: number;
  build: string;
  genderExpression: string;
  skinTone: string;
  skinToneHex: string;
  movement: string;
  imageUrl: string;
  flipUrl: string;
  flipLabel: string;
  flip2Url?: string;
  flip2Label?: string;
  flip2Setting?: string;
  category: "reference" | "wave1" | "wave2" | "wave3" | "adaptive" | "iconic";
  tags: string[];
  activity: string;
  setting: string;
}

const C = "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/";

export const characters: Character[] = [
  // ═══════════════════════════════════════════
  // REFERENCE CHARACTERS (user-provided originals)
  // ═══════════════════════════════════════════
  {
    id: "slim-youth", name: "The Prodigy", archetype: "Speed & Agility", age: 22,
    build: "Tall, lanky, slim", genderExpression: "Androgynous", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Calisthenics", imageUrl: C+"1771205404255-mizhcfp4rjf_0eb7bc8b.png",
    flipUrl: C+"flip_slim_youth-NTLdsHyHHkWHZbW6GRgY3P.webp", flipLabel: "Rooftop Handstand",
    flip2Url: C+"flip2_slim_youth_snowboard-7hgiHPwPuixLNTVNEXQeYq.webp", flip2Label: "Mammoth Snowboard", flip2Setting: "Mountain",
    category: "reference", tags: ["slim","young","androgynous","tattoos"], activity: "Calisthenics", setting: "Studio"
  },
  {
    id: "cali-faceless", name: "Cali — Faceless", archetype: "Raw Street Power", age: 30,
    build: "Muscular, broad", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Street Workout", imageUrl: C+"1771204638920-uab5dpffy2e(1)_ed1aa9f6.png",
    flipUrl: C+"flip_hood_faceless-5jqPogCXpYHWvLiBMuScHS.webp", flipLabel: "Weighted Dips",
    flip2Url: C+"flip2_hood_faceless_paddleboard-BTJWXUesbRSFKTZHFZeaCc.webp", flip2Label: "Malibu Paddleboard", flip2Setting: "Ocean",
    category: "reference", tags: ["muscular","faceless","streetwear","iconic"], activity: "Street Workout", setting: "Urban"
  },
  {
    id: "cali-masked", name: "Cali — Masked", archetype: "Raw Street Power", age: 30,
    build: "Muscular, broad", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Street Workout", imageUrl: C+"1771204393175-0z68ofhcfec_d9599304.png",
    flipUrl: C+"flip_hood_masked-Wgr8DmXaqdUF4H62ojWJ2e.webp", flipLabel: "Bar Flow",
    category: "reference", tags: ["muscular","masked","streetwear","iconic"], activity: "Street Workout", setting: "Urban"
  },
  {
    id: "og-elder", name: "The OG Elder", archetype: "Wisdom & Balance", age: 55,
    build: "Muscular mature", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Calisthenics", imageUrl: C+"1771205382062-nz46hzyhz2b_fbcf19d4.png",
    flipUrl: C+"flip_og_elder-5yJyFatxYv3BPpAkmD6isa.webp", flipLabel: "Park Handstand",
    flip2Url: C+"flip2_og_elder_concert-DKJuiW5HLcdULHW8cxpWgD.webp", flip2Label: "Festival Vibes", flip2Setting: "Concert",
    category: "reference", tags: ["mature","muscular","elder","wisdom"], activity: "Calisthenics", setting: "Park"
  },
  {
    id: "city-youth", name: "The City Youth", archetype: "Urban Foundation", age: 25,
    build: "Athletic, lean", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Parkour", imageUrl: C+"1771205345036-crm015l5iks_32007f0d.png",
    flipUrl: C+"flip_city_youth-3GBJ9ifP2zvjErKYc9kkiV.webp", flipLabel: "Rooftop Sprint",
    flip2Url: C+"flip2_city_youth_snowboard-XuPJa4hoEWnpcAdbG8dihc.webp", flip2Label: "Sierra Snowboard", flip2Setting: "Mountain",
    category: "reference", tags: ["athletic","young","urban","cityscape"], activity: "Parkour", setting: "Rooftop"
  },
  {
    id: "fit-femme", name: "The Maven", archetype: "Flow & Core", age: 28,
    build: "Curvy athletic", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Flow Arts", imageUrl: C+"1771205361921-88k5743xy5e_d8faeb7f.png",
    flipUrl: C+"flip_fit_femme-h6AWfmFPdJ7WFEqszrfCmC.webp", flipLabel: "LinkedIn Portrait",
    flip2Url: C+"flip2_fit_femme_concert-eQZpDUjuQzNgnGJrHg7XkH.webp", flip2Label: "Festival Dancing", flip2Setting: "Concert",
    category: "reference", tags: ["curvy","feminine","braids","athletic"], activity: "Flow Arts", setting: "Studio"
  },
  // ═══════════════════════════════════════════
  // GENERATED OG CHARACTERS (first 9)
  // ═══════════════════════════════════════════
  {
    id: "curvy-athletic-femme", name: "The Catalyst", archetype: "Flow & Core", age: 30,
    build: "Curvy, pear-shaped", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Calisthenics", imageUrl: C+"01_curvy_athletic_femme_7267edac.png",
    flipUrl: C+"flip_curvy_athletic-QoxNTcc4qMxsKciwp2vwSd.webp", flipLabel: "Yoga Session",
    flip2Url: C+"flip2_curvy_athletic_paddleboard-gpJ4pSYeeBYnHjs8hc6JY9.webp", flip2Label: "Santa Barbara SUP", flip2Setting: "Ocean",
    category: "reference", tags: ["curvy","feminine","afro","inclusive"], activity: "Calisthenics", setting: "Studio"
  },
  {
    id: "plus-size-masculine", name: "The Anchor", archetype: "Raw Strength", age: 35,
    build: "Fuller-figure, broad", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Weighted Calisthenics", imageUrl: C+"02_plus_size_masculine_70223eca.png",
    flipUrl: C+"flip_plus_size-mnD4ansEF64HrSE9ystbSa.webp", flipLabel: "Bar Muscle-Up",
    flip2Url: C+"flip2_plus_size_snowboard-HYJdhsWMssXRHVZJPFdoDz.webp", flip2Label: "Big Bear Snowboard", flip2Setting: "Mountain",
    category: "reference", tags: ["plus-size","masculine","strength","inclusive"], activity: "Weighted Calisthenics", setting: "Park"
  },
  {
    id: "slim-androgynous", name: "The Spark", archetype: "Speed & Agility", age: 22,
    build: "Very tall, slim", genderExpression: "Androgynous", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Parkour", imageUrl: C+"03_slim_androgynous_youth_3499a725.png",
    flipUrl: C+"flip_slim_andro-mgFpuKM7kU2GRdrY9awoMU.webp", flipLabel: "Wall Run",
    flip2Url: C+"flip2_slim_andro_concert-MRvjxKNwuM87thZLZptQcZ.webp", flip2Label: "Festival Dancing", flip2Setting: "Concert",
    category: "reference", tags: ["slim","androgynous","tattoos","agile"], activity: "Parkour", setting: "Urban"
  },
  {
    id: "mature-fuller-femme", name: "The Sage", archetype: "Wisdom & Balance", age: 62,
    build: "Fuller-figure", genderExpression: "Feminine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Balance", imageUrl: C+"04_mature_fuller_femme_8f4c5aa5.png",
    flipUrl: C+"flip_mature_femme-LFt764H858xV6pbAemmyhu.webp", flipLabel: "Tai Chi Garden",
    flip2Url: C+"flip2_mature_femme_paddleboard-SUxB9GpQkp3q9CVndKFf9K.webp", flip2Label: "Laguna Beach SUP", flip2Setting: "Ocean",
    category: "reference", tags: ["mature","feminine","elder","balance"], activity: "Balance", setting: "Garden"
  },
  {
    id: "lean-amputee", name: "The Phoenix", archetype: "Adaptive Power", age: 28,
    build: "Lean, compact", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Calisthenics", imageUrl: C+"05_lean_amputee_e5bb94da.png",
    flipUrl: C+"flip_lean_amputee-4LnK6zmkSekeUkyq7hUHhE.webp", flipLabel: "Tech Innovator",
    flip2Url: C+"flip2_lean_amputee_snowboard-TW7bGjaua9FD3Gom6mnirR.webp", flip2Label: "Mammoth Adaptive Snowboard", flip2Setting: "Mountain",
    category: "reference", tags: ["adaptive","masculine","prosthetic","inclusive"], activity: "Calisthenics", setting: "Studio"
  },
  {
    id: "nonbinary-athlete", name: "Foundation", archetype: "Foundation", age: 32,
    build: "Average, proportional", genderExpression: "Non-binary", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Ground Flow", imageUrl: C+"06_nonbinary_athlete_8f9aeb54.png",
    flipUrl: C+"flip_nonbinary-XoKLMAutb8GEwoxBJkX5oZ.webp", flipLabel: "Park Handstand",
    flip2Url: C+"flip2_nonbinary_concert-7PXfakw7Mp6MrPjZynkASB.webp", flip2Label: "Festival Dance Circle", flip2Setting: "Concert",
    category: "reference", tags: ["non-binary","average","vitiligo","inclusive"], activity: "Ground Flow", setting: "Park"
  },
  {
    id: "modest-covered", name: "The Veil", archetype: "Inclusivity", age: 26,
    build: "Average, athletic", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Calisthenics", imageUrl: C+"07_modest_covered_athlete_08394172.png",
    flipUrl: C+"flip_modest-R6ysXya6GLkcEXNvE8VyDG.webp", flipLabel: "Box Jump",
    flip2Url: C+"flip2_modest_snowboard-fUKAeewVdCJSHDfSFaSnZs.webp", flip2Label: "Big Bear Snowboard", flip2Setting: "Mountain",
    category: "reference", tags: ["modest","feminine","hijab","inclusive"], activity: "Calisthenics", setting: "Gym"
  },
  {
    id: "stocky-street", name: "The Drum", archetype: "Heavy Metal Vibe", age: 30,
    build: "Broad-shouldered", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Street Workout", imageUrl: C+"08_stocky_street_athlete_c4763d64.png",
    flipUrl: C+"flip_stocky_street-MzKGJYGzCxsnMrt6ZxhNFh.webp", flipLabel: "Garage Drums",
    flip2Url: C+"flip2_stocky_street_concert-cP4vuku3bxmb6kZTuZVxbt.webp", flip2Label: "Rock Concert Vibes", flip2Setting: "Concert",
    category: "reference", tags: ["stocky","masculine","alternative","metal"], activity: "Street Workout", setting: "Urban"
  },
  {
    id: "pregnant-athlete", name: "The Bloom", archetype: "Body Journey", age: 33,
    build: "Athletic, third-trimester", genderExpression: "Feminine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Yoga", imageUrl: C+"09_pregnant_athlete_bec948dd.png",
    flipUrl: C+"flip_pregnant-jaFjdiBTXDQpLeLR2nySsz.webp", flipLabel: "Meditation",
    flip2Url: C+"flip2_pregnant_beach_walk-hATFfuTfwcdttBZEa4cNyh.webp", flip2Label: "Malibu Beach Walk", flip2Setting: "Beach",
    category: "reference", tags: ["pregnant","feminine","maternal","inclusive"], activity: "Yoga", setting: "Home"
  },
  // ═══════════════════════════════════════════
  // WAVE 1 — Street + Flow Characters
  // ═══════════════════════════════════════════
  {
    id: "w1-01-parkour-girl", name: "Trace", archetype: "Speed & Agility", age: 19,
    build: "Petite, athletic", genderExpression: "Feminine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Parkour", imageUrl: C+"w1_01_mist_petite_parkour_base_4b60de89.png",
    flipUrl: C+"w1_01_mist_petite_precisionjump_75e69f0c.png", flipLabel: "Precision Jump",
    flip2Url: C+"flip2_parkour_girl_paddleboard-HLkHbe9AyRPME8W9TxZLZq.webp", flip2Label: "Half Moon Bay SUP", flip2Setting: "Ocean",
    category: "wave1", tags: ["petite","feminine","parkour","agile"], activity: "Parkour", setting: "Urban"
  },
  {
    id: "w1-02-tall-climber", name: "Summit", archetype: "Raw Strength", age: 27,
    build: "Tall, lean", genderExpression: "Masculine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Climbing", imageUrl: C+"w1_02_slate_tall_climbing_base_v2-em4kZxnx69Wd58YaejuFfU.webp",
    flipUrl: C+"flip2_summit_yosemite-H3JWxFMYTNcW7kvGDDo2ny.webp", flipLabel: "Yosemite Boulder",
    category: "wave1", tags: ["tall","masculine","climbing","lean"], activity: "Climbing", setting: "Outdoor"
  },
  {
    id: "w1-03-curvy-longboarder", name: "Glide", archetype: "Flow & Core", age: 24,
    build: "Curvy, athletic", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Longboarding", imageUrl: C+"w1_03_dusk_longboarder_base_fixed_fd472bd3.png",
    flipUrl: C+"w1_03_dusk_curvy_downhillslide_217b588c.png", flipLabel: "Downhill Slide",
    flip2Url: C+"flip2_glide_smpier-E3YRjLx5iU2jeaogMtN6Fx.webp", flip2Label: "Santa Monica Pier", flip2Setting: "Santa Monica Pier",
    category: "wave1", tags: ["curvy","feminine","longboard","flow"], activity: "Longboarding", setting: "Coastal"
  },
  {
    id: "w1-04-elder-lsit", name: "Elder L-Sit Master", archetype: "Wisdom & Balance", age: 68,
    build: "Wiry, strong", genderExpression: "Masculine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Calisthenics", imageUrl: C+"w1_04_dawn_elder_lsit_base_93e89730.png",
    flipUrl: C+"w1_04_dawn_elder_lsit_ea57b27a.png", flipLabel: "Park L-Sit",
    flip2Url: C+"flip2_taichi_macarthur-KSgJ4NdHFFQNpmHB4zahja.webp", flip2Label: "MacArthur Park", flip2Setting: "MacArthur Park, LA",
    category: "wave1", tags: ["elder","masculine","calisthenics","wisdom"], activity: "Calisthenics", setting: "Park"
  },
  {
    id: "w1-05-flowrope", name: "Flowrope Artist", archetype: "Flow & Core", age: 25,
    build: "Lithe, flexible", genderExpression: "Feminine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Flowrope", imageUrl: C+"w1_05_ember_lithe_flowrope_base_026094c4.png",
    flipUrl: C+"w1_05_ember_lithe_flowrope_422983d5.png", flipLabel: "Beach Flow",
    flip2Url: C+"flip2_flowrope_malibu-TRX3v5UyLQJLp8NTohpGN2.webp", flip2Label: "Malibu Beach", flip2Setting: "Malibu Beach",
    category: "wave1", tags: ["lithe","feminine","flowrope","flow"], activity: "Flow Arts", setting: "Beach"
  },
  {
    id: "w1-06-weighted-dips", name: "Chains", archetype: "Raw Strength", age: 29,
    build: "Compact, muscular", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Weighted Calisthenics", imageUrl: C+"w1_06_shadow_compact_weighteddips_base_72d364b9.png",
    flipUrl: C+"w1_06_shadow_compact_weighteddips_597b08a7.png", flipLabel: "Beach Dips",
    flip2Url: C+"flip2_chains_venice-FnGhURF6UhbXQgWPWj3WBr.webp", flip2Label: "Venice Beach", flip2Setting: "Venice Beach Muscle Beach",
    category: "wave1", tags: ["compact","muscular","weighted","strength"], activity: "Weighted Calisthenics", setting: "Beach"
  },
  {
    id: "w1-07-hiker", name: "Vista", archetype: "Endurance", age: 31,
    build: "Fit, athletic", genderExpression: "Feminine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Hiking", imageUrl: C+"w1_07_slate_fit_hiking_base_549a0ca3.png",
    flipUrl: C+"w1_07_slate_fit_summithike_5d8df9e6.png", flipLabel: "Summit View",
    flip2Url: C+"flip2_vista_griffith-FJnMd5vgYdayQjX4hoJHBW.webp", flip2Label: "Griffith Park", flip2Setting: "Griffith Park Summit",
    category: "wave1", tags: ["fit","feminine","hiking","endurance"], activity: "Hiking", setting: "Mountain"
  },
  {
    id: "w1-08-front-lever", name: "Lever", archetype: "Speed & Agility", age: 17,
    build: "Lean, wiry", genderExpression: "Masculine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Calisthenics", imageUrl: C+"w1_08_mist_lean_frontlever_base_da17f679.png",
    flipUrl: C+"w1_08_mist_lean_frontlever_b1df55bb.png", flipLabel: "Santa Monica Bars",
    flip2Url: C+"flip2_lever_santamonica-cHWQRXdvCqxb8fGhDZUKeE.webp", flip2Label: "Santa Monica Stairs", flip2Setting: "Santa Monica Stairs",
    category: "wave1", tags: ["lean","young","calisthenics","agile"], activity: "Calisthenics", setting: "Beach"
  },
  {
    id: "w1-09-capoeira", name: "Capoeira Flow", archetype: "Flow & Core", age: 26,
    build: "Lean, athletic", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Capoeira", imageUrl: C+"w1_09_ember_lean_capoeirau_base_40c118d1.png",
    flipUrl: C+"w1_09_ember_lean_capoeirau_3d6a8d44.png", flipLabel: "Sunset Au",
    flip2Url: C+"flip2_capoeira_venice-DGbvCEGPCkMBzJLvo6vptE.webp", flip2Label: "Venice Boardwalk", flip2Setting: "Venice Beach Boardwalk",
    category: "wave1", tags: ["lean","masculine","capoeira","flow"], activity: "Capoeira", setting: "Beach"
  },
  {
    id: "w1-10-kettlebell", name: "Rise", archetype: "Raw Strength", age: 34,
    build: "Strong, athletic", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Kettlebell", imageUrl: C+"w1_10_dusk_strong_turkishgetup_base_087db313.png",
    flipUrl: C+"w1_10_dusk_strong_turkishgetup_85579492.png", flipLabel: "Rooftop Get-Up",
    flip2Url: C+"flip2_rise_rooftop_91b55cb6.png", flip2Label: "LA Rooftop", flip2Setting: "Downtown LA Rooftop",
    category: "wave1", tags: ["strong","feminine","kettlebell","strength"], activity: "Kettlebell", setting: "Rooftop"
  },
  // ═══════════════════════════════════════════
  // WAVE 2 — Advanced Movement Characters
  // ═══════════════════════════════════════════
  {
    id: "w2-01-handstand-walker", name: "Handstand Walker", archetype: "Flow & Core", age: 28,
    build: "Average, athletic", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Handbalancing", imageUrl: C+"w2_01_shadow_avg_handstandwalk_base_f6aaaea5.png",
    flipUrl: C+"w2_01_shadow_avg_handstandwalk_70c3cf5a.png", flipLabel: "Boardwalk Walk",
    flip2Url: C+"flip2_handstand_walker_concert-kShLtpDYBLPvvFpQAX8EP3.webp", flip2Label: "Concert Handstand", flip2Setting: "Concert",
    category: "wave2", tags: ["average","masculine","handstand","balance"], activity: "Handbalancing", setting: "Boardwalk"
  },
  {
    id: "w2-02-plus-climber", name: "Grip", archetype: "Raw Strength", age: 33,
    build: "Plus-size, strong", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Climbing", imageUrl: C+"w2_02_dusk_plusfemme_bouldering_base_cbaf612d.png",
    flipUrl: C+"w2_02_dusk_plusfemme_bouldering_7b5096b1.png", flipLabel: "Bouldering Send",
    flip2Url: C+"flip2_grip_joshuatree_f7e1cf1a.png", flip2Label: "Joshua Tree", flip2Setting: "Joshua Tree National Park",
    category: "wave2", tags: ["plus-size","feminine","climbing","inclusive"], activity: "Climbing", setting: "Gym"
  },
  {
    id: "w2-03-breakdancer", name: "Breakdance Prodigy", archetype: "Speed & Agility", age: 16,
    build: "Lean, compact", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Breakdancing", imageUrl: C+"w2_03_ember_teen_breakdance_base_2f776c8a.png",
    flipUrl: C+"w2_03_ember_teen_headspin_30d5f7c8.png", flipLabel: "Headspin",
    flip2Url: C+"flip2_breakdancer_paddleboard-aTmy3EpSFxsDWax49eLSyB.webp", flip2Label: "Lake Tahoe SUP", flip2Setting: "Lake",
    category: "wave2", tags: ["teen","masculine","breakdance","agile"], activity: "Breakdancing", setting: "Studio"
  },
  {
    id: "w2-04-crow-pose", name: "Crow Pose Master", archetype: "Wisdom & Balance", age: 52,
    build: "Lean, mature", genderExpression: "Masculine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Yoga", imageUrl: C+"w2_04_dawn_mature_crowpose_base_b0175fb5.png",
    flipUrl: C+"w2_04_dawn_mature_crowpose_676476be.png", flipLabel: "Garden Crow",
    flip2Url: C+"flip2_crowpose_santamonica_cf8a2f37.png", flip2Label: "Santa Monica", flip2Setting: "Santa Monica Stairs",
    category: "wave2", tags: ["mature","masculine","yoga","balance"], activity: "Yoga", setting: "Garden"
  },
  {
    id: "w2-05-wall-runner", name: "Wall Runner", archetype: "Speed & Agility", age: 23,
    build: "Athletic, lean", genderExpression: "Masculine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Parkour", imageUrl: C+"w2_05_slate_athletic_wallrun_base_f0f5ca98.png",
    flipUrl: C+"w2_05_slate_athletic_wallrun_30abadf9.png", flipLabel: "Wall Run",
    flip2Url: C+"flip2_wallrunner_6thst-LPqLXFSmSBrCrGXwa2epDM.webp", flip2Label: "6th Street Viaduct", flip2Setting: "6th Street Viaduct, LA",
    category: "wave2", tags: ["athletic","masculine","parkour","agile"], activity: "Parkour", setting: "Urban"
  },
  {
    id: "w2-06-rings-specialist", name: "Rings Specialist", archetype: "Raw Strength", age: 24,
    build: "Compact, muscular", genderExpression: "Masculine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Gymnastics Rings", imageUrl: C+"w2_06_mist_gymnast_ironcross_base_d031340a.png",
    flipUrl: C+"w2_06_mist_gymnast_ironcross_87c5e2c1.png", flipLabel: "Iron Cross",
    flip2Url: C+"flip2_rings_specialist_snowboard-HAGSHaHaj9XWvoe43JbNUG.webp", flip2Label: "Sierra Snowboard", flip2Setting: "Mountain",
    category: "wave2", tags: ["compact","masculine","rings","strength"], activity: "Gymnastics Rings", setting: "Beach"
  },
  {
    id: "w2-07-human-flag", name: "Banner", archetype: "Raw Strength", age: 29,
    build: "Curvy, strong", genderExpression: "Feminine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Calisthenics", imageUrl: C+"w2_07_ember_curvy_humanflag_base_70b4f072.png",
    flipUrl: C+"w2_07_ember_curvy_humanflag_684b0412.png", flipLabel: "Beach Flag",
    flip2Url: C+"flip2_human_flag_beach-SvWEmGXpyD2ta7Ddai7oRw.webp", flip2Label: "Santa Monica Beach Flag", flip2Setting: "Beach",
    category: "wave2", tags: ["curvy","feminine","humanflag","strength"], activity: "Calisthenics", setting: "Beach"
  },
  {
    id: "w2-08-bo-staff", name: "Bo Staff Flow", archetype: "Flow & Core", age: 31,
    build: "Tall, lean", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Flow Arts", imageUrl: C+"w2_08_shadow_tall_bostaff_base_20fc3cb7.png",
    flipUrl: C+"w2_08_shadow_tall_bostaffflow_1ddef6c0.png", flipLabel: "Staff Flow",
    flip2Url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/flip2_wushu_watts_0aa69af6.png", flip2Label: "Watts Towers", flip2Setting: "Watts Towers, LA",
    category: "wave2", tags: ["tall","masculine","bostaff","flow"], activity: "Flow Arts", setting: "Park"
  },
  {
    id: "w2-09-ridge-hiker", name: "Ridge Hiker", archetype: "Endurance", age: 58,
    build: "Fit, mature", genderExpression: "Feminine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Hiking", imageUrl: C+"w2_09_dawn_maturefemme_ridgehike_base_db7591f7.png",
    flipUrl: C+"w2_09_dawn_maturefemme_ridgehike_f7000fb9.png", flipLabel: "Coastal Ridge",
    category: "wave2", tags: ["mature","feminine","hiking","endurance"], activity: "Hiking", setting: "Coastal"
  },
  {
    id: "w2-10-longboard-dancer", name: "Longboard Dancer", archetype: "Flow & Core", age: 22,
    build: "Lean, graceful", genderExpression: "Non-binary", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Longboarding", imageUrl: C+"w2_10_dusk_lean_longboarddance_base_9996e903.png",
    flipUrl: C+"w2_10_dusk_lean_longboarddance_7ff1bebf.png", flipLabel: "Board Dance",
    flip2Url: C+"flip2_longboarddancer_sanpedro-Pk8mmWw5puWAtzsLaPE6mP.webp", flip2Label: "San Pedro SK8", flip2Setting: "Channel Street Skatepark, San Pedro",
    category: "wave2", tags: ["lean","non-binary","longboard","flow"], activity: "Longboarding", setting: "Boardwalk"
  },
  {
    id: "w2-11-planche", name: "Planche Machine", archetype: "Raw Strength", age: 27,
    build: "Compact, powerful", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Calisthenics", imageUrl: C+"w2_11_shadow_compact_planche_base_25c86879.png",
    flipUrl: C+"w2_11_shadow_compact_planche_51b5156c.png", flipLabel: "Full Planche",
    flip2Url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/flip2_muscleup_watts_2f54a878.png", flip2Label: "Watts Towers", flip2Setting: "Watts Towers, LA",
    category: "wave2", tags: ["compact","masculine","planche","strength"], activity: "Calisthenics", setting: "Park"
  },
  {
    id: "w2-12-slackline", name: "Slackline Artist", archetype: "Flow & Core", age: 23,
    build: "Lean, balanced", genderExpression: "Feminine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Slacklining", imageUrl: C+"w2_12_mist_lean_slackline_base_ca99ef72.png",
    flipUrl: C+"w2_12_mist_lean_slackline_a024434c.png", flipLabel: "Palm Tree Line",
    flip2Url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/flip2_slackline_macarthur_bd2f538a.png", flip2Label: "MacArthur Park", flip2Setting: "MacArthur Park, LA",
    category: "wave2", tags: ["lean","feminine","slackline","balance"], activity: "Slacklining", setting: "Beach"
  },
  {
    id: "w2-13-weighted-pullup", name: "Iron Youth", archetype: "Raw Strength", age: 18,
    build: "Athletic, developing", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Weighted Calisthenics", imageUrl: C+"w2_13_ember_teen_weightedpullup_base_b065e6d5.png",
    flipUrl: C+"w2_13_ember_teen_weightedpullup_a05a330f.png", flipLabel: "+90lb Pull-Up",
    category: "wave2", tags: ["teen","masculine","weighted","strength"], activity: "Weighted Calisthenics", setting: "Gym"
  },
  {
    id: "w2-14-ground-flow", name: "Ground Flow Artist", archetype: "Flow & Core", age: 30,
    build: "Average, flexible", genderExpression: "Non-binary", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Ground Flow", imageUrl: C+"w2_14_slate_avg_groundflow_base_28968367.png",
    flipUrl: C+"w2_14_slate_avg_groundflow_8d4ce779.png", flipLabel: "Forest Flow",
    flip2Url: C+"flip2_ground_flow_concert-Rb8s7VUYaNRmw95nuabaPb.webp", flip2Label: "Festival Flow Circle", flip2Setting: "Concert",
    category: "wave2", tags: ["average","non-binary","groundflow","flow"], activity: "Ground Flow", setting: "Forest"
  },
  // ═══════════════════════════════════════════
  // WAVE 3 — California Lifestyle Characters
  // ═══════════════════════════════════════════
  {
    id: "w3-01-rope-climber", name: "Rope Climber", archetype: "Raw Strength", age: 34,
    build: "Muscular, powerful", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Rope Climbing", imageUrl: C+"w3_01_shadow_muscular_ropeclimb_base_55aaddee.png",
    flipUrl: C+"w3_01_shadow_muscular_ropeclimb_a52f32e8.png", flipLabel: "Legless Climb",
    flip2Url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/flip2_muscleup_watts_2f54a878.png", flip2Label: "Watts Towers", flip2Setting: "Watts Towers, LA",
    category: "wave3", tags: ["muscular","masculine","rope","strength"], activity: "Rope Climbing", setting: "Gym"
  },
  {
    id: "w3-02-acro-yoga", name: "Acro Yoga Duo", archetype: "Flow & Core", age: 27,
    build: "Athletic, balanced", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Acro Yoga", imageUrl: C+"w3_02_dusk_athletic_acroyoga_base_14f61e65.png",
    flipUrl: C+"w3_02_dusk_athletic_acroyoga_dd85d400.png", flipLabel: "Beach Acro",
    flip2Url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/flip2_yoga_smpier_094c2868.png", flip2Label: "Santa Monica Pier", flip2Setting: "Santa Monica Pier Beach",
    category: "wave3", tags: ["athletic","feminine","acroyoga","partner"], activity: "Acro Yoga", setting: "Beach"
  },
  {
    id: "w3-03-sprinter", name: "Bolt", archetype: "Speed & Agility", age: 24,
    build: "Lean, explosive", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Sprinting", imageUrl: C+"w3_03_ember_lean_sprint_base_d8701544.png",
    flipUrl: C+"w3_03_ember_lean_sprintstart_1564e6ab.png", flipLabel: "Block Start",
    flip2Url: C+"flip2_runner_macarthur-Qz85HJ4ccUu3UbB7DaN98M.webp", flip2Label: "MacArthur Park", flip2Setting: "MacArthur Park, LA",
    category: "wave3", tags: ["lean","masculine","sprint","speed"], activity: "Running", setting: "Track"
  },
  {
    id: "w3-04-first-pullup", name: "First Pull-Up Kid", archetype: "Foundation", age: 12,
    build: "Young, developing", genderExpression: "Feminine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Calisthenics", imageUrl: C+"w3_04_mist_young_firstpullup_base_a40e9837.png",
    flipUrl: C+"w3_04_mist_young_firstpullup_fedd1fd3.png", flipLabel: "First Pull-Up!",
    flip2Url: C+"flip2_firstpullup_watts-dVFZqgAmszWUNdXBKxS2jq.webp", flip2Label: "Watts Towers", flip2Setting: "Watts Towers, LA",
    category: "wave3", tags: ["young","feminine","beginner","inspiring"], activity: "Calisthenics", setting: "Park"
  },
  {
    id: "w3-05-poi-spinner", name: "Poi Spinner", archetype: "Flow & Core", age: 26,
    build: "Lithe, graceful", genderExpression: "Feminine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Poi Spinning", imageUrl: C+"w3_05_dawn_lithe_poispinner_base_226453bf.png",
    flipUrl: C+"w3_05_dawn_lithe_poispinner_12159aec.png", flipLabel: "Fire Poi",
    flip2Url: C+"flip2_flowrope_malibu-TRX3v5UyLQJLp8NTohpGN2.webp", flip2Label: "Malibu Beach", flip2Setting: "Malibu Beach",
    category: "wave3", tags: ["lithe","feminine","poi","flow"], activity: "Flow Arts", setting: "Beach"
  },
  {
    id: "w3-06-mountain-biker", name: "Mountain Biker", archetype: "Endurance", age: 29,
    build: "Athletic, lean", genderExpression: "Masculine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Mountain Biking", imageUrl: C+"w3_06_slate_athletic_mtb_base_3939f9cb.png",
    flipUrl: C+"w3_06_slate_athletic_mtbtrail_f0701e26.png", flipLabel: "Trail Shred",
    flip2Url: C+"flip2_mtb_griffith-Tve8pUBjeCPNXmKRQBwVb4.webp", flip2Label: "Griffith Park", flip2Setting: "Griffith Park Trails",
    category: "wave3", tags: ["athletic","masculine","mtb","endurance"], activity: "Mountain Biking", setting: "Mountain"
  },
  {
    id: "w3-07-ocean-swimmer", name: "Current", archetype: "Endurance", age: 31,
    build: "Lean, streamlined", genderExpression: "Masculine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Swimming", imageUrl: C+"w3_07_mist_swimmer_openwater_base_c74429b0.png",
    flipUrl: C+"w3_07_mist_swimmer_openwater_bfa229b5.png", flipLabel: "Open Water",
    flip2Url: C+"flip2_glide_smpier-E3YRjLx5iU2jeaogMtN6Fx.webp", flip2Label: "Santa Monica", flip2Setting: "Santa Monica Beach",
    category: "wave3", tags: ["lean","masculine","swimming","endurance"], activity: "Swimming", setting: "Ocean"
  },
  {
    id: "w3-08-dance-fitness", name: "Rhythm", archetype: "Flow & Core", age: 32,
    build: "Curvy, energetic", genderExpression: "Feminine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Dance Fitness", imageUrl: C+"w3_08_ember_curvy_dancefitness_base_e6ab05bf.png",
    flipUrl: C+"w3_08_ember_curvy_dancefitness_1ba38986.png", flipLabel: "Studio Dance",
    flip2Url: C+"flip2_bboy_watts-HYju7ETg4mexSgLvMtibTf.webp", flip2Label: "Watts Towers", flip2Setting: "Watts Towers, LA",
    category: "wave3", tags: ["curvy","feminine","dance","energetic"], activity: "Dancing", setting: "Studio"
  },
  {
    id: "w3-09-obstacle-racer", name: "Gauntlet", archetype: "Raw Strength", age: 30,
    build: "Muscular, functional", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Obstacle Course", imageUrl: C+"w3_09_shadow_muscular_monkeybars_base_34d851ca.png",
    flipUrl: C+"w3_09_shadow_muscular_monkeybars_259125a2.png", flipLabel: "Monkey Bars",
    flip2Url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/flip2_parkour_macarthur_7fbc46ba.png", flip2Label: "MacArthur Park", flip2Setting: "MacArthur Park, LA",
    category: "wave3", tags: ["muscular","masculine","obstacle","strength"], activity: "Obstacle Course", setting: "Outdoor"
  },
  {
    id: "w3-10-tai-chi", name: "Tai Chi Practitioner", archetype: "Wisdom & Balance", age: 45,
    build: "Lean, centered", genderExpression: "Masculine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Tai Chi", imageUrl: C+"w3_10_dawn_lean_taichi_base_a8ba12a8.png",
    flipUrl: C+"w3_10_dawn_lean_taichiwave_95e55a66.png", flipLabel: "Wave Hands",
    flip2Url: C+"flip2_taichi_macarthur-KSgJ4NdHFFQNpmHB4zahja.webp", flip2Label: "MacArthur Park", flip2Setting: "MacArthur Park, LA",
    category: "wave3", tags: ["lean","masculine","taichi","balance"], activity: "Tai Chi", setting: "Garden"
  },
  {
    id: "w3-11-wheelchair-athlete", name: "Inversion", archetype: "Adaptive Power", age: 28,
    build: "Muscular upper body", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Adaptive Calisthenics", imageUrl: C+"w3_11_ember_wheelchair_handstand_base_34a4161b.png",
    flipUrl: C+"w3_11_ember_wheelchair_handstand_86d8d6da.png", flipLabel: "Chair Handstand",
    category: "wave3", tags: ["muscular","masculine","wheelchair","adaptive"], activity: "Adaptive Calisthenics", setting: "Park"
  },
  {
    id: "w3-12-tricking", name: "Flash", archetype: "Speed & Agility", age: 21,
    build: "Lean, explosive", genderExpression: "Masculine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Tricking", imageUrl: C+"w3_12_slate_lean_tricking_base_1ecc65c5.png",
    flipUrl: C+"w3_12_slate_lean_corkscrew_5f8b4ab2.png", flipLabel: "Corkscrew",
    flip2Url: C+"flip2_bboy_watts-HYju7ETg4mexSgLvMtibTf.webp", flip2Label: "Watts Towers", flip2Setting: "Watts Towers, LA",
    category: "wave3", tags: ["lean","masculine","tricking","agile"], activity: "Tricking", setting: "Beach"
  },
  {
    id: "w3-13-beach-yoga", name: "Tide", archetype: "Flow & Core", age: 35,
    build: "Curvy, grounded", genderExpression: "Feminine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Yoga", imageUrl: C+"w3_13_dawn_curvy_beachyoga_base_c74e2e8c.png",
    flipUrl: C+"w3_13_dawn_curvy_warrior2_4c8e8f1e.png", flipLabel: "Warrior II",
    flip2Url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/flip2_yoga_smpier_094c2868.png", flip2Label: "Santa Monica Pier", flip2Setting: "Santa Monica Pier Beach",
    category: "wave3", tags: ["curvy","feminine","yoga","grounded"], activity: "Yoga", setting: "Beach"
  },
  {
    id: "w3-14-urban-climber", name: "Rooftop", archetype: "Speed & Agility", age: 25,
    build: "Lean, agile", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Climbing", imageUrl: C+"w3_14_shadow_lean_urbanclimb_base_f251fcc8.png",
    flipUrl: C+"w3_14_shadow_lean_dyno_865d5fbe.png", flipLabel: "Dyno Move",
    flip2Url: C+"flip2_wallrunner_6thst-LPqLXFSmSBrCrGXwa2epDM.webp", flip2Label: "6th Street Viaduct", flip2Setting: "6th Street Viaduct, LA",
    category: "wave3", tags: ["lean","masculine","climbing","agile"], activity: "Climbing", setting: "Urban"
  },
  {
    id: "w3-15-jump-rope", name: "Skip", archetype: "Speed & Agility", age: 26,
    build: "Athletic, lean", genderExpression: "Feminine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Jump Rope", imageUrl: C+"w3_15_mist_athletic_jumprope_base_35f0aff0.png",
    flipUrl: C+"w3_15_mist_athletic_doublunder_5cf34747.png", flipLabel: "Double Unders",
    flip2Url: C+"flip2_runner_macarthur-Qz85HJ4ccUu3UbB7DaN98M.webp", flip2Label: "MacArthur Park", flip2Setting: "MacArthur Park, LA",
    category: "wave3", tags: ["athletic","feminine","jumprope","agile"], activity: "Jump Rope", setting: "Gym"
  },
  {
    id: "w3-16-handbalancer", name: "Axis", archetype: "Flow & Core", age: 24,
    build: "Lean, precise", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Handbalancing", imageUrl: C+"w3_16_dusk_lean_handbalance_base_ead5ad95.png",
    flipUrl: C+"w3_16_dusk_lean_onearmhandstand-KsJFtug6iXaVU4giJAiMBh.webp", flipLabel: "One-Arm Stand",
    flip2Url: C+"flip2_handstand_smpier-LTsyDSg3MXLg2c8aw2zvMF.webp", flip2Label: "Santa Monica Pier", flip2Setting: "Santa Monica Pier Beach",
    category: "wave3", tags: ["lean","feminine","handbalance","precision"], activity: "Handbalancing", setting: "Rooftop"
  },
  {
    id: "w3-17-trail-runner", name: "Trail Runner", archetype: "Endurance", age: 32,
    build: "Athletic, lean", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Trail Running", imageUrl: C+"w3_17_ember_athletic_trailrun_base_b3519177.png",
    flipUrl: C+"w3_17_ember_athletic_trailrun-J3d2ZrkG3wi8VdyogWNFxZ.webp", flipLabel: "Coastal Trail",
    flip2Url: C+"flip2_vista_griffith-FJnMd5vgYdayQjX4hoJHBW.webp", flip2Label: "Griffith Park", flip2Setting: "Griffith Park Trails",
    category: "wave3", tags: ["athletic","masculine","running","endurance"], activity: "Running", setting: "Mountain"
  },
  {
    id: "w3-18-muscle-up-girl", name: "Ascend", archetype: "Raw Strength", age: 19,
    build: "Petite, strong", genderExpression: "Feminine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Calisthenics", imageUrl: C+"w3_18_mist_petite_muscleup_base_362db27b.png",
    flipUrl: C+"w3_18_mist_petite_muscleup-h2nQsVNhhBo8JtrHuB5zqK.webp", flipLabel: "Beach Muscle-Up",
    flip2Url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/flip2_muscleup_watts_2f54a878.png", flip2Label: "Watts Towers", flip2Setting: "Watts Towers, LA",
    category: "wave3", tags: ["petite","feminine","muscleup","strength"], activity: "Calisthenics", setting: "Beach"
  },
  {
    id: "w3-19-skate-cruiser", name: "Skate Cruiser", archetype: "Flow & Core", age: 35,
    build: "Stocky, relaxed", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Skateboarding", imageUrl: C+"w3_19_shadow_stocky_skatecruise_base_73279378.png",
    flipUrl: C+"w3_19_shadow_stocky_skatecruise-ca5EZzNTm5P3QDcBfUVskY.webp", flipLabel: "PCH Cruise",
    flip2Url: C+"flip2_skatecruiser_6thst-iU5EcAnuGPDumcJo9HsPv7.webp", flip2Label: "6th Street Viaduct", flip2Setting: "6th Street Viaduct, LA",
    category: "wave3", tags: ["stocky","masculine","skateboard","flow"], activity: "Skateboarding", setting: "Coastal"
  },
  {
    id: "w3-20-bjj", name: "Roll", archetype: "Flow & Core", age: 28,
    build: "Compact, grappling", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Brazilian Jiu-Jitsu", imageUrl: C+"w3_20_ember_compact_bjj_base-LaRcooB8WT6ZfmZxxWmKzb.webp",
    flipUrl: C+"w3_20_ember_compact_bjjroll-SzBnHSz45ujskbW3eSC5uW.webp", flipLabel: "Guard Sweep",
    flip2Url: C+"flip2_roll_socal-95o7i5uVDRBUrGyj5uDugW.webp", flip2Label: "Hermosa Beach", flip2Setting: "Hermosa Beach, South Bay",
    category: "wave3", tags: ["compact","masculine","bjj","grappling","martial arts","flow"], activity: "Brazilian Jiu-Jitsu", setting: "Gym"
  },
  {
    id: "w3-21-wushu", name: "Wushu", archetype: "Speed & Agility", age: 22,
    build: "Lean, explosive", genderExpression: "Feminine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Wushu", imageUrl: C+"w3_21_mist_lean_wushu_base-UVCPDZbcVKP3DB3dL3Roz9.webp",
    flipUrl: C+"w3_21_mist_lean_wushu_butterfly-dwKVCbqm5kSYqjXK2BLfRX.webp", flipLabel: "Butterfly Kick",
    flip2Url: C+"flip2_wushu_la-X72xLHwQQXUxFqaX8p6Rcv.webp", flip2Label: "Echo Park Form", flip2Setting: "Echo Park Lake, LA",
    category: "wave3", tags: ["lean","feminine","wushu","martial arts","aerial","performance"], activity: "Wushu", setting: "Academy"
  },
  {
    id: "w3-22-atomic", name: "Atomic", archetype: "Flow & Core", age: 29,
    build: "Athletic, hockey player", genderExpression: "Masculine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Hockey", imageUrl: C+"w3_22_mist_athletic_hockey_base-PPvsTjkjRyGiK8TxnPhWPn.webp",
    flipUrl: C+"w3_22_mist_athletic_hockey_flip-Zg6FntQpHggcYpodTMNAb3.webp", flipLabel: "Ice Drive",
    flip2Url: C+"flip2_atomic_fishing_malibu-NypsopdAgMx8MFHzhrskWo.webp", flip2Label: "Malibu Fishing", flip2Setting: "Malibu Coast, CA",
    category: "wave3", tags: ["athletic","masculine","hockey","fishing","kindness","mist"], activity: "Hockey", setting: "Ice Rink"
  },
  {
    id: "w3-23-tidewater", name: "Tidewater", archetype: "Wisdom & Balance", age: 27,
    build: "Lean, ocean-adapted", genderExpression: "Feminine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Marine Biology", imageUrl: C+"w3_23_ember_lean_chumash_base-Qg9pVeXS4ZB8Lj2LQapdc4.webp",
    flipUrl: C+"w3_23_ember_lean_chumash_flip-T6Nh8x2kpVYCoDdWmzeX69.webp", flipLabel: "Channel Islands Dive",
    flip2Url: C+"flip2_tidewater_channelislands-FLN7B7saA6oyZsTujstFEH.webp", flip2Label: "Research Vessel", flip2Setting: "Channel Islands, CA",
    category: "wave3", tags: ["lean","feminine","marine biology","ocean","chumash","indigenous","freediving"], activity: "Ocean Swimming", setting: "Ocean"
  },
  {
    id: "w3-24-doubledutch", name: "Double Dutch", archetype: "Flow & Core", age: 58,
    build: "Strong, powerful", genderExpression: "Feminine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Double Dutch", imageUrl: C+"w3_24_shadow_strong_doubledutch_base-fFz55kMSuLvzFhgzia8Z55.webp",
    flipUrl: C+"w3_24_shadow_strong_doubledutch_flip-GjMqrcEJY4PFdEHD5gZRmT.webp", flipLabel: "Full Flight",
    flip2Url: C+"flip2_doubledutch_watts-E5nZcdKEPL3X7fuBgzy3Tc.webp", flip2Label: "Keep The Rhythm", flip2Setting: "Watts Towers, LA",
    category: "wave3", tags: ["strong","feminine","double dutch","jump rope","volleyball","shadow","elder","advocate"], activity: "Double Dutch", setting: "Community Park"
  },
  // ═══════════════════════════════════════════
  // ADAPTIVE ATHLETICS CHARACTERS
  // ═══════════════════════════════════════════
  {
    id: "wheelchair-basketball", name: "Crossover", archetype: "Adaptive Power", age: 26,
    build: "Muscular upper body", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Wheelchair Basketball", imageUrl: C+"aa_01_shadow_wheelchair_basketball_base-NvhGvYqoJhiKtAA5C9DG85.png",
    flipUrl: C+"aa_01_shadow_wheelchair_basketball_action-NhBi3zMzteKr6tNyxwpTBT.png", flipLabel: "Game Day Drive",
    category: "adaptive", tags: ["wheelchair","basketball","muscular","adaptive","team sport"], activity: "Wheelchair Basketball", setting: "Gym"
  },
  {
    id: "blade-runner-sprinter", name: "Blade Runner", archetype: "Speed & Agility", age: 24,
    build: "Lean athletic", genderExpression: "Feminine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Blade Running", imageUrl: C+"aa_02_ember_bladerunner_sprint_base-GCH4MtDSbh3VnMVHo982uu.png",
    flipUrl: C+"aa_02_ember_bladerunner_sprint_action-fXaujSoBQQMrMT5NRBbf4k.png", flipLabel: "Sunset Sprint",
    category: "adaptive", tags: ["prosthetic","blade runner","sprint","adaptive","track"], activity: "Blade Running", setting: "Track"
  },
  {
    id: "seated-archer", name: "Archer", archetype: "Wisdom & Balance", age: 45,
    build: "Strong upper body", genderExpression: "Feminine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Seated Archery", imageUrl: C+"aa_03_dawn_seated_archery_base-eqqRuzXNHaEqNxENFkhybb.png",
    flipUrl: C+"aa_03_dawn_seated_archery_action-Ru89uZUw48W7hMbj7KpbcL.png", flipLabel: "Full Draw",
    category: "adaptive", tags: ["wheelchair","archery","precision","adaptive","mature"], activity: "Seated Archery", setting: "Outdoor"
  },
  {
    id: "wheelchair-street-workout", name: "Venice", archetype: "Raw Strength", age: 22,
    build: "Muscular upper body", genderExpression: "Masculine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Wheelchair Street Workout", imageUrl: C+"aa_04_mist_wheelchair_streetworkout_base-2fkbs7iUHYa6rKXJhuU52T.png",
    flipUrl: C+"aa_04_mist_wheelchair_streetworkout_action-aNo2uHTboCCMveDu2F2Yjd.png", flipLabel: "Venice Beach Dips",
    category: "adaptive", tags: ["wheelchair","street workout","muscular","adaptive","cali tattoo"], activity: "Wheelchair Street Workout", setting: "Beach"
  },
  {
    id: "adaptive-climber", name: "Reach", archetype: "Adaptive Power", age: 29,
    build: "Lean muscular", genderExpression: "Feminine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Adaptive Climbing", imageUrl: C+"aa_05_slate_adaptive_climber_base-nkNLkcwqY754WCymgZcEn8.png",
    flipUrl: C+"aa_05_slate_adaptive_climber_action-ZjkqAqY9oUGUfCDGYaRm8W.png", flipLabel: "Indoor Send",
    category: "adaptive", tags: ["prosthetic leg","climbing","adaptive","indoor wall","strong"], activity: "Adaptive Climbing", setting: "Gym"
  },
  {
    id: "wheelchair-dancer", name: "Sway", archetype: "Flow & Core", age: 27,
    build: "Toned upper body", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Wheelchair Dance", imageUrl: C+"aa_06_dusk_wheelchair_dancer_base-dZtyNLJEviMiGabYSJuafh.png",
    flipUrl: C+"aa_06_dusk_wheelchair_dancer_action-F2EEv4d3sxmmv9rTsK6HLg.png", flipLabel: "Sunset Studio Flow",
    category: "adaptive", tags: ["wheelchair","dance","graceful","adaptive","flow"], activity: "Wheelchair Dance", setting: "Studio"
  },
  // ═══════════════════════════════════════════
  // CALI CHEST-TATTOOED CHARACTERS
  // ═══════════════════════════════════════════
  {
    id: "cali-muscular", name: "Cali Gothic", archetype: "Raw Strength", age: 28,
    build: "Muscular, defined", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Calisthenics", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/cali_01_shadow_muscular_chesttatt_base-MdJzKPcBZRftGViUFo4YX2.webp",
    flipUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/cali_01_shadow_muscular_muscleup-HT9rSN4pDEYmBMgrNqJguA.webp", flipLabel: "Beach Park Muscle-Up",
    category: "wave3" as const, tags: ["cali tattoo","chest tattoo","gothic lettering","muscular","shirtless","muscle-up","beach park"], activity: "Calisthenics", setting: "Beach"
  },
  {
    id: "cali-script", name: "Cali Script", archetype: "Flow & Core", age: 25,
    build: "Lean, athletic", genderExpression: "Feminine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Handbalancing", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/cali_02_ember_lean_chesttatt_base-62PPBDYFEhFUefMsR6Asv2.webp",
    flipUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/cali_02_ember_lean_wallhandstand-jdfC7KW7GFuZ3qmqCdSzzo.webp", flipLabel: "Graffiti Wall Handstand",
    category: "wave3" as const, tags: ["cali tattoo","chest tattoo","script lettering","lean","handstand","graffiti","street art"], activity: "Handbalancing", setting: "Urban"
  },
  {
    id: "cali-block", name: "Cali Block", archetype: "Raw Strength", age: 32,
    build: "Stocky, muscular", genderExpression: "Masculine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Weighted Calisthenics", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/cali_03_slate_stocky_chesttatt_base-3Bnuh4skDHpTUTFTCooaHa.webp",
    flipUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/cali_03_slate_stocky_deadhang-Wdf9zseCANHvgpXhMLBAdJ.webp", flipLabel: "Coastal Dead Hang",
    category: "wave3" as const, tags: ["cali tattoo","chest tattoo","block letters","stocky","locs","dead hang","coastal","beard"], activity: "Weighted Calisthenics", setting: "Beach"
  },
  // ═══════════════════════════════════════════
  // ICONIC CHARACTERS — New Wave
  // ═══════════════════════════════════════════
  {
    id: "skater-locs", name: "Locs", archetype: "Flow & Core", age: 24,
    build: "Athletic, lean", genderExpression: "Masculine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Skateboarding", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_01_dusk_skater_locs_base-Zy2qxXzLRqYfzGfHzCaXTi.webp",
    flipUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_01_dusk_skater_locs_venice-L2L8WYe5wZggJD76sWsNTq.webp", flipLabel: "Venice Beach Kickflip — Larger Than Life",
    category: "iconic" as const, tags: ["brown skin","locs","skater","venice beach","larger than life","cali tattoo"], activity: "Skateboarding", setting: "Venice Beach"
  },
  {
    id: "latina-twin-a", name: "Sol — Twin A", archetype: "Speed & Agility", age: 19,
    build: "Athletic, toned", genderExpression: "Feminine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Basketball", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_02_ember_latina_twin_a_base-TfXCk3Zy6ywdwLUKiDMXHe.webp",
    flipUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_02_ember_latina_twins_vincentthomas-DaJmvX2EMasHwiYQwEaQkq.webp", flipLabel: "Vincent Thomas Bridge — Larger Than Life",
    category: "iconic" as const, tags: ["latina","twin","basketball","hoop earrings","san pedro","vincent thomas bridge","larger than life"], activity: "Basketball", setting: "San Pedro Harbor"
  },
  {
    id: "latina-twin-b", name: "Luna — Twin B", archetype: "Speed & Agility", age: 19,
    build: "Athletic, toned", genderExpression: "Feminine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Basketball", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_03_ember_latina_twin_b_base-LWZmNFPjmzqwKuFhTjmxuF.webp",
    flipUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_02_ember_latina_twins_vincentthomas-DaJmvX2EMasHwiYQwEaQkq.webp", flipLabel: "Vincent Thomas Bridge — Larger Than Life",
    category: "iconic" as const, tags: ["latina","twin","basketball","hoop earrings","san pedro","vincent thomas bridge","larger than life"], activity: "Basketball", setting: "San Pedro Harbor"
  },
  {
    id: "asian-surfer", name: "Sensei Wave", archetype: "Wisdom & Balance", age: 55,
    build: "Lean, weathered", genderExpression: "Masculine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Surfing", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_04_dawn_asian_surfer_base-Kz3ydYJwPqVZTdxbQxS5nK.webp",
    flipUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_04_dawn_asian_surfer_santacruz-KA3KnDkCHUfysDEnnY7G8q.webp", flipLabel: "Santa Cruz Wave — Larger Than Life",
    category: "iconic" as const, tags: ["asian","elder","surfer","headband","santa cruz","boardwalk","larger than life","wisdom"], activity: "Surfing", setting: "Santa Cruz"
  },
  {
    id: "postal-runner", name: "The Postman", archetype: "Endurance", age: 28,
    build: "Lean, athletic", genderExpression: "Masculine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Running", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_05_mist_postal_runner_base-4kHrXKPaKwfNdJbfRnGWHK.webp",
    flipUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_05_mist_postal_runner_oakland-WLEKUdhBosXKFvzq6KKnzf.webp", flipLabel: "Oakland Streets — Larger Than Life",
    category: "iconic" as const, tags: ["postal worker","runner","track athlete","oakland","lake merritt","knows every street","larger than life","cali tattoo"], activity: "Running", setting: "Oakland"
  },
  {
    id: "surfskater", name: "Carve", archetype: "Flow & Core", age: 21,
    build: "Athletic, lean", genderExpression: "Feminine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Surfskating", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_06_slate_surfskater_base-UqUqJPHdRUvjkBHrRLkJCe.webp",
    flipUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_06_slate_surfskater_huntington-VkMHKJXWUbf2o86Y3ZWkFw.webp", flipLabel: "Huntington Beach — Larger Than Life",
    category: "iconic" as const, tags: ["surfskater","young woman","huntington beach","pier","larger than life","wavy hair"], activity: "Surfskating", setting: "Huntington Beach"
  },
  {
    id: "slackliner", name: "Equilibrium", archetype: "Wisdom & Balance", age: 27,
    build: "Lean, balanced", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Slacklining", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_07_ember_slackliner_base-6bvmfvtKNfPfhDQfFjZKv8.webp",
    flipUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_07_ember_slackliner_laketahoe-kEJPEmoqZ3XmheUC5UY8F5.webp", flipLabel: "Lake Tahoe — Larger Than Life",
    category: "iconic" as const, tags: ["slackliner","man bun","barefoot","lake tahoe","sierra nevada","larger than life","balance"], activity: "Slacklining", setting: "Lake Tahoe"
  },
  {
    id: "tennis-phenom", name: "Ace", archetype: "Speed & Agility", age: 17,
    build: "Athletic, powerful", genderExpression: "Feminine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Tennis", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_08_shadow_tennis_phenom_base-Wd7YHnMxBfwfBXvJbGBwXh.webp",
    flipUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_08_shadow_tennis_phenom_compton-ZtjhvTAPsAFqQ3EdFdMFAx.webp", flipLabel: "South LA Courts — Larger Than Life",
    category: "iconic" as const, tags: ["tennis","cornrows","beads","from the projects","south la","compton","larger than life","rising"], activity: "Tennis", setting: "South LA"
  },
  {
    id: "caltech-dj", name: "Frequency", archetype: "Flow & Core", age: 22,
    build: "Lean, creative", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Skateboarding", imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_09_shadow_caltech_dj_skater_base-V2Q3teV53c83nvRdE4p4cB.webp",
    flipUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/new_09_shadow_caltech_dj_pasadena-5qx8WdDkVRGMqTrBSm5Zog.webp", flipLabel: "Pasadena Rooftop DJ — Larger Than Life",
    category: "iconic" as const, tags: ["caltech","dj","skater","tyler the creator style","short locs","pasadena","headphones","larger than life","nerd","pink shirt","mint converse"], activity: "Skateboarding", setting: "Pasadena"
  },
];

// ═══════════════════════════════════════════
// BONUS CA ACTIVITY SCENE CARDS (shared flips)
// ═══════════════════════════════════════════
export const sceneCards = [
  { id: "scene-indoor-climb", label: "Indoor Rock Wall", url: C+"flip_ca_indoorclimb-TSJoBEVCqmLgxDfNYv3Crp.webp", activity: "Climbing" },
  { id: "scene-parkour-vault", label: "Parkour Vault", url: C+"flip_ca_parkourvault-NuAVhGEzhjj2eMmqgKNmxu.webp", activity: "Parkour" },
  { id: "scene-capoeira-circle", label: "Capoeira Roda", url: C+"flip_ca_capoeiracircle-8BPJ6ovqCpvgygPdZC8cWT.webp", activity: "Capoeira" },
  { id: "scene-breakdance-studio", label: "Breakdance Circle", url: C+"flip_ca_breakdancestudio-UC7JsYwEeEuu6TgCDEBQBz.webp", activity: "Breakdancing" },
  { id: "scene-paddleboard", label: "Paddleboarding", url: C+"flip_ca_paddleboard-HoBG7RCfAooU4kX9PZ8xF2.webp", activity: "Paddleboarding" },
  { id: "scene-snowboard", label: "Snowboarding", url: C+"flip_ca_snowboard-TcQLDfH26fTyFpFK2thoa4.webp", activity: "Snowboarding" },
  { id: "scene-ocean-swim", label: "Ocean Swimming", url: C+"flip_ca_oceanswim-6mKvWsj5CxxpETkJfWuMYh.webp", activity: "Swimming" },
  { id: "scene-modern-dance", label: "Modern Dance", url: C+"flip_ca_moderndance-Ysrs6tjJVuhZvAFsCVwuWj.webp", activity: "Dancing" },
  { id: "scene-concert-vibe", label: "Concert Vibes", url: C+"flip_ca_concertvibe-VUgNpXCpSx4QKXp9Pmz9MC.webp", activity: "Community" },
  { id: "scene-hiking-trail", label: "Coastal Hike", url: C+"flip_ca_hikingtrail-kweyrQUJcyz28pkPHmU4po.webp", activity: "Hiking" },
  { id: "scene-mtb-trail", label: "MTB Singletrack", url: C+"flip_ca_mtbtrail-cmvDqveBC4AQbjkjLRNjQk.webp", activity: "Mountain Biking" },
  { id: "scene-beach-run", label: "Beach Running", url: C+"flip_ca_beachrun-j3KbQF3BtzU8QSugTR3uah.webp", activity: "Running" },
  { id: "scene-venice-beach", label: "Venice Beach Rings", url: C+"flip_ca_venicebeach-jPt6ZfzjNHHw8NyLukVDF9.webp", activity: "Calisthenics" },
  { id: "scene-laguna-yoga", label: "Laguna Beach Yoga", url: C+"flip_ca_laguna_yoga-LmzGkFW2x3uoZkTMoWjU7S.webp", activity: "Yoga" },
  { id: "scene-halfmoon-handstand", label: "Half Moon Bay", url: C+"flip_ca_halfmoonbay-SYeiKSn67wTmbPHzpeiHRd.webp", activity: "Handbalancing" },
  // NEW ICONIC SCENES
  { id: "scene-korean-bell-sunset", label: "Korean Bell Court — Sunset", url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/scene_koreanbell_court_sunset-cvxhYwBeMcQtr2puSqbcNb.webp", activity: "Basketball" },
  { id: "scene-korean-bell-classic", label: "Korean Bell Court — Classic", url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/scene_koreanbell_court_classic-cvxhYwBeMcQtr2puSqbcNb.webp", activity: "Basketball" },
  { id: "scene-venice-courts", label: "Venice Beach Courts", url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/scene_venice_courts_classic-fA2yHknViopKTWJSKXfjtu.webp", activity: "Basketball" },
  { id: "scene-group-venice", label: "The Whole Crew — Venice", url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/group_venice_pavilion_drone-itzaFGeHxzidYcopzgACiM.webp", activity: "Community" },
  { id: "scene-la-freeway-banner", label: "CALI-STHENICS — LA Freeway", url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663030484657/UqK6yzVrDtoi8FnitiKfcs/banner_la_freeway_calisthenics-9jurd6WQBSvjuaiRZgGR4o.webp", activity: "Calisthenics" },
  { id: "scene-6thst-viaduct", label: "6th Street Viaduct — Sunset", url: C+"scene_6thst_viaduct_sunset-FcwnYfuqmn7fDsm282cayx.webp", activity: "Skateboarding" },
  { id: "scene-sanpedro-sk8", label: "San Pedro SK8 Park", url: C+"scene_sanpedro_sk8park-hDhTPQtj7daB9jFUwu8uX2.webp", activity: "Skateboarding" },
  { id: "scene-macarthur-park", label: "MacArthur Park — Lake", url: C+"scene_macarthur_lake-Sj9UGoPh5dmKygSWVj7dAF.webp", activity: "Community" },
  { id: "scene-smpier-sunset", label: "Santa Monica Pier — Sunset", url: C+"scene_smpier_sunset-VZNpax2r6BnWwtHkoy5pMf.webp", activity: "Community" },
  { id: "scene-watts-towers", label: "Watts Towers", url: C+"scene_watts_towers-GhhQJxRZKAa9mHLkGA23Vi.webp", activity: "Calisthenics" },
];

export const skinTones = [
  { name: "Mist", hex: "#A8B0BC", description: "Pale blue-gray" },
  { name: "Slate", hex: "#7A8494", description: "Medium-dark neutral gray" },
  { name: "Dusk", hex: "#8A7E78", description: "Warm taupe-gray" },
  { name: "Shadow", hex: "#5A6068", description: "Deep charcoal gray" },
  { name: "Dawn", hex: "#B0A4B8", description: "Soft lavender-gray" },
  { name: "Ember", hex: "#9A8070", description: "Soft terracotta gray" },
];

export const activities = [
  "All", "Calisthenics", "Parkour", "Climbing", "Hiking", "Longboarding",
  "Skateboarding", "Flow Arts", "Capoeira", "Breakdancing", "Dancing",
  "Yoga", "Running", "Swimming", "Mountain Biking", "Weighted Calisthenics",
  "Handbalancing", "Gymnastics Rings", "Kettlebell", "Tai Chi",
  "Slacklining", "Tricking", "Jump Rope", "Adaptive Calisthenics",
  "Obstacle Course", "Acro Yoga", "Ground Flow", "Rope Climbing",
  "Poi Spinning", "Dance Fitness", "Snowboarding", "Paddleboarding",
  "Wheelchair Basketball", "Blade Running", "Seated Archery",
  "Wheelchair Street Workout", "Adaptive Climbing", "Wheelchair Dance",
  "Basketball", "Surfing", "Surfskating", "Tennis",
  "Brazilian Jiu-Jitsu", "Wushu",
  "Hockey", "Marine Biology", "Double Dutch",
];

export const archetypes = [
  "All", "Flow & Core", "Raw Strength", "Speed & Agility",
  "Wisdom & Balance", "Adaptive Power", "Foundation",
  "Inclusivity", "Heavy Metal Vibe", "Body Journey",
  "Raw Street Power", "Urban Foundation", "Endurance",
];

export const brandColors = [
  { name: "Gallery Gray", hex: "#C8C8C8", role: "Background / Surface" },
  { name: "Outline Black", hex: "#1A1A1A", role: "Line work / Structure" },
  { name: "Neural Cyan", hex: "#5ECFFF", role: "Primary accent / Energy" },
  { name: "Neural Purple", hex: "#A87FE8", role: "Secondary accent / Energy" },
  { name: "Tactical Black", hex: "#1C1C1C", role: "Clothing / Dark elements" },
  { name: "Olive Cargo", hex: "#5C6B3C", role: "Clothing / Earth tone" },
  { name: "Charcoal Gray", hex: "#3A3A3A", role: "Clothing / Neutral" },
  { name: "Navy Athletic", hex: "#2C3444", role: "Clothing / Cool tone" },
  { name: "Stone White", hex: "#E8E4E0", role: "Clothing / Light accent" },
];
