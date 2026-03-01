/*
 * Moveseum Character Roster Data — EXPANDED v2.0
 * Design: Neural Canvas — Bioluminescent Dark Gallery
 * 54+ characters, each with base card + flip card(s)
 * California Athletics & Fitness Lifestyles
 * Tattoo rule: any tattoo text reads "Cali" (cali-sthenics)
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
  category: "reference" | "wave1" | "wave2" | "wave3" | "adaptive";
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
    id: "slim-youth", name: "The Slim Youth", archetype: "Speed & Agility", age: 22,
    build: "Tall, lanky, slim", genderExpression: "Androgynous", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Calisthenics", imageUrl: C+"1771205404255-mizhcfp4rjf_0eb7bc8b.png",
    flipUrl: C+"flip_slim_youth-NTLdsHyHHkWHZbW6GRgY3P.webp", flipLabel: "Rooftop Handstand",
    flip2Url: C+"flip2_slim_youth_snowboard-7hgiHPwPuixLNTVNEXQeYq.webp", flip2Label: "Mammoth Snowboard", flip2Setting: "Mountain",
    category: "reference", tags: ["slim","young","androgynous","tattoos"], activity: "Calisthenics", setting: "Studio"
  },
  {
    id: "hood-faceless", name: "Hood — Faceless", archetype: "Raw Street Power", age: 30,
    build: "Muscular, broad", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Street Workout", imageUrl: C+"1771204638920-uab5dpffy2e(1)_ed1aa9f6.png",
    flipUrl: C+"flip_hood_faceless-5jqPogCXpYHWvLiBMuScHS.webp", flipLabel: "Weighted Dips",
    flip2Url: C+"flip2_hood_faceless_paddleboard-BTJWXUesbRSFKTZHFZeaCc.webp", flip2Label: "Malibu Paddleboard", flip2Setting: "Ocean",
    category: "reference", tags: ["muscular","faceless","streetwear","iconic"], activity: "Street Workout", setting: "Urban"
  },
  {
    id: "hood-masked", name: "Hood — Masked", archetype: "Raw Street Power", age: 30,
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
    id: "fit-femme", name: "The Fit Femme", archetype: "Flow & Core", age: 28,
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
    id: "curvy-athletic-femme", name: "Curvy Athletic Femme", archetype: "Flow & Core", age: 30,
    build: "Curvy, pear-shaped", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Calisthenics", imageUrl: C+"01_curvy_athletic_femme_7267edac.png",
    flipUrl: C+"flip_curvy_athletic-QoxNTcc4qMxsKciwp2vwSd.webp", flipLabel: "Yoga Session",
    flip2Url: C+"flip2_curvy_athletic_paddleboard-gpJ4pSYeeBYnHjs8hc6JY9.webp", flip2Label: "Santa Barbara SUP", flip2Setting: "Ocean",
    category: "reference", tags: ["curvy","feminine","afro","inclusive"], activity: "Calisthenics", setting: "Studio"
  },
  {
    id: "plus-size-masculine", name: "Plus-Size Powerhouse", archetype: "Raw Strength", age: 35,
    build: "Fuller-figure, broad", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Weighted Calisthenics", imageUrl: C+"02_plus_size_masculine_70223eca.png",
    flipUrl: C+"flip_plus_size-mnD4ansEF64HrSE9ystbSa.webp", flipLabel: "Bar Muscle-Up",
    flip2Url: C+"flip2_plus_size_snowboard-HYJdhsWMssXRHVZJPFdoDz.webp", flip2Label: "Big Bear Snowboard", flip2Setting: "Mountain",
    category: "reference", tags: ["plus-size","masculine","strength","inclusive"], activity: "Weighted Calisthenics", setting: "Park"
  },
  {
    id: "slim-androgynous", name: "Slim Androgynous Youth", archetype: "Speed & Agility", age: 22,
    build: "Very tall, slim", genderExpression: "Androgynous", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Parkour", imageUrl: C+"03_slim_androgynous_youth_3499a725.png",
    flipUrl: C+"flip_slim_andro-mgFpuKM7kU2GRdrY9awoMU.webp", flipLabel: "Wall Run",
    flip2Url: C+"flip2_slim_andro_concert-MRvjxKNwuM87thZLZptQcZ.webp", flip2Label: "Festival Dancing", flip2Setting: "Concert",
    category: "reference", tags: ["slim","androgynous","tattoos","agile"], activity: "Parkour", setting: "Urban"
  },
  {
    id: "mature-fuller-femme", name: "Mature Fuller Femme", archetype: "Wisdom & Balance", age: 62,
    build: "Fuller-figure", genderExpression: "Feminine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Balance", imageUrl: C+"04_mature_fuller_femme_8f4c5aa5.png",
    flipUrl: C+"flip_mature_femme-LFt764H858xV6pbAemmyhu.webp", flipLabel: "Tai Chi Garden",
    flip2Url: C+"flip2_mature_femme_paddleboard-SUxB9GpQkp3q9CVndKFf9K.webp", flip2Label: "Laguna Beach SUP", flip2Setting: "Ocean",
    category: "reference", tags: ["mature","feminine","elder","balance"], activity: "Balance", setting: "Garden"
  },
  {
    id: "lean-amputee", name: "Lean Adaptive Athlete", archetype: "Adaptive Power", age: 28,
    build: "Lean, compact", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Calisthenics", imageUrl: C+"05_lean_amputee_e5bb94da.png",
    flipUrl: C+"flip_lean_amputee-4LnK6zmkSekeUkyq7hUHhE.webp", flipLabel: "Tech Innovator",
    flip2Url: C+"flip2_lean_amputee_snowboard-TW7bGjaua9FD3Gom6mnirR.webp", flip2Label: "Mammoth Adaptive Snowboard", flip2Setting: "Mountain",
    category: "reference", tags: ["adaptive","masculine","prosthetic","inclusive"], activity: "Calisthenics", setting: "Studio"
  },
  {
    id: "nonbinary-athlete", name: "Non-Binary Foundation", archetype: "Foundation", age: 32,
    build: "Average, proportional", genderExpression: "Non-binary", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Ground Flow", imageUrl: C+"06_nonbinary_athlete_8f9aeb54.png",
    flipUrl: C+"flip_nonbinary-XoKLMAutb8GEwoxBJkX5oZ.webp", flipLabel: "Park Handstand",
    flip2Url: C+"flip2_nonbinary_concert-7PXfakw7Mp6MrPjZynkASB.webp", flip2Label: "Festival Dance Circle", flip2Setting: "Concert",
    category: "reference", tags: ["non-binary","average","vitiligo","inclusive"], activity: "Ground Flow", setting: "Park"
  },
  {
    id: "modest-covered", name: "Modest Covered Athlete", archetype: "Inclusivity", age: 26,
    build: "Average, athletic", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Calisthenics", imageUrl: C+"07_modest_covered_athlete_08394172.png",
    flipUrl: C+"flip_modest-R6ysXya6GLkcEXNvE8VyDG.webp", flipLabel: "Box Jump",
    flip2Url: C+"flip2_modest_snowboard-fUKAeewVdCJSHDfSFaSnZs.webp", flip2Label: "Big Bear Snowboard", flip2Setting: "Mountain",
    category: "reference", tags: ["modest","feminine","hijab","inclusive"], activity: "Calisthenics", setting: "Gym"
  },
  {
    id: "stocky-street", name: "Stocky Street Athlete", archetype: "Heavy Metal Vibe", age: 30,
    build: "Broad-shouldered", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Street Workout", imageUrl: C+"08_stocky_street_athlete_c4763d64.png",
    flipUrl: C+"flip_stocky_street-MzKGJYGzCxsnMrt6ZxhNFh.webp", flipLabel: "Garage Drums",
    flip2Url: C+"flip2_stocky_street_concert-cP4vuku3bxmb6kZTuZVxbt.webp", flip2Label: "Rock Concert Vibes", flip2Setting: "Concert",
    category: "reference", tags: ["stocky","masculine","alternative","metal"], activity: "Street Workout", setting: "Urban"
  },
  {
    id: "pregnant-athlete", name: "Pregnant Athlete", archetype: "Body Journey", age: 33,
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
    id: "w1-01-parkour-girl", name: "Petite Parkour Girl", archetype: "Speed & Agility", age: 19,
    build: "Petite, athletic", genderExpression: "Feminine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Parkour", imageUrl: C+"w1_01_mist_petite_parkour_base-3Rkm8bBqZUqLfyRMPpwRqS.webp",
    flipUrl: C+"w1_01_mist_petite_precisionjump-Ycx3vfcxkGUfZdnRxKYJvd.webp", flipLabel: "Precision Jump",
    flip2Url: C+"flip2_parkour_girl_paddleboard-HLkHbe9AyRPME8W9TxZLZq.webp", flip2Label: "Half Moon Bay SUP", flip2Setting: "Ocean",
    category: "wave1", tags: ["petite","feminine","parkour","agile"], activity: "Parkour", setting: "Urban"
  },
  {
    id: "w1-02-tall-climber", name: "Tall Climber", archetype: "Raw Strength", age: 27,
    build: "Tall, lean", genderExpression: "Masculine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Climbing", imageUrl: C+"w1_02_slate_tall_climbing_base_v2-em4kZxnx69Wd58YaejuFfU.webp",
    flipUrl: C+"w1_02_slate_tall_bouldering-FQZK8xwMqXFhm8cXKqPfLr.webp", flipLabel: "Bouldering",
    category: "wave1", tags: ["tall","masculine","climbing","lean"], activity: "Climbing", setting: "Outdoor"
  },
  {
    id: "w1-03-curvy-longboarder", name: "Curvy Longboarder", archetype: "Flow & Core", age: 24,
    build: "Curvy, athletic", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Longboarding", imageUrl: C+"w1_03_dusk_curvy_longboard_base_v2-J7rXyETdbfxhb4dAYCuKyu.webp",
    flipUrl: C+"w1_03_dusk_curvy_downhillslide-QQdFBjxBfqDcJbPmSgRiYD.webp", flipLabel: "Downhill Slide",
    category: "wave1", tags: ["curvy","feminine","longboard","flow"], activity: "Longboarding", setting: "Coastal"
  },
  {
    id: "w1-04-elder-lsit", name: "Elder L-Sit Master", archetype: "Wisdom & Balance", age: 68,
    build: "Wiry, strong", genderExpression: "Masculine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Calisthenics", imageUrl: C+"w1_04_dawn_elder_lsit_base-8nHjF6Xk5M2QoYmTvKVxqw.webp",
    flipUrl: C+"w1_04_dawn_elder_lsit-ePxPJPjBdwBDhXKiJVCHQn.webp", flipLabel: "Park L-Sit",
    category: "wave1", tags: ["elder","masculine","calisthenics","wisdom"], activity: "Calisthenics", setting: "Park"
  },
  {
    id: "w1-05-flowrope", name: "Flowrope Artist", archetype: "Flow & Core", age: 25,
    build: "Lithe, flexible", genderExpression: "Feminine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Flowrope", imageUrl: C+"w1_05_ember_lithe_flowrope_base-CqFVXYRKTnLqJmGqxPPdVb.webp",
    flipUrl: C+"w1_05_ember_lithe_flowrope-gqQSqmMHWaWbcfSBVjPnXG.webp", flipLabel: "Beach Flow",
    category: "wave1", tags: ["lithe","feminine","flowrope","flow"], activity: "Flow Arts", setting: "Beach"
  },
  {
    id: "w1-06-weighted-dips", name: "Weighted Dips Beast", archetype: "Raw Strength", age: 29,
    build: "Compact, muscular", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Weighted Calisthenics", imageUrl: C+"w1_06_shadow_compact_weighteddips_base-Yk8PgPjdPBYAaWJJqbHQVj.webp",
    flipUrl: C+"w1_06_shadow_compact_weighteddips-Qf3nkuTJvBMjVLmgXfkKJb.webp", flipLabel: "Beach Dips",
    category: "wave1", tags: ["compact","muscular","weighted","strength"], activity: "Weighted Calisthenics", setting: "Beach"
  },
  {
    id: "w1-07-hiker", name: "Summit Hiker", archetype: "Endurance", age: 31,
    build: "Fit, athletic", genderExpression: "Feminine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Hiking", imageUrl: C+"w1_07_slate_fit_hiking_base-2MKNwFnXnVVPNRdMPpWxKB.webp",
    flipUrl: C+"w1_07_slate_fit_summithike-KVmZKbmJjMUBPSbMbqFVjL.webp", flipLabel: "Summit View",
    category: "wave1", tags: ["fit","feminine","hiking","endurance"], activity: "Hiking", setting: "Mountain"
  },
  {
    id: "w1-08-front-lever", name: "Front Lever Kid", archetype: "Speed & Agility", age: 17,
    build: "Lean, wiry", genderExpression: "Masculine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Calisthenics", imageUrl: C+"w1_08_mist_lean_frontlever_base-dUaUWKxiNjQxhCRqnwuoXR.webp",
    flipUrl: C+"w1_08_mist_lean_frontlever-8xfVRRqyQMJvJqgJVTJCQf.webp", flipLabel: "Santa Monica Bars",
    category: "wave1", tags: ["lean","young","calisthenics","agile"], activity: "Calisthenics", setting: "Beach"
  },
  {
    id: "w1-09-capoeira", name: "Capoeira Flow", archetype: "Flow & Core", age: 26,
    build: "Lean, athletic", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Capoeira", imageUrl: C+"w1_09_ember_lean_capoeirau_base-KfVCVJgJQbLqEEFfwJJHRE.webp",
    flipUrl: C+"w1_09_ember_lean_capoeirau-HWLDCqUZYjRMNFpCfKRMGN.webp", flipLabel: "Sunset Au",
    category: "wave1", tags: ["lean","masculine","capoeira","flow"], activity: "Capoeira", setting: "Beach"
  },
  {
    id: "w1-10-kettlebell", name: "Turkish Get-Up Queen", archetype: "Raw Strength", age: 34,
    build: "Strong, athletic", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Kettlebell", imageUrl: C+"w1_10_dusk_strong_turkishgetup_base-3rVMXxJcVjEcKfMNkFNLsY.webp",
    flipUrl: C+"w1_10_dusk_strong_turkishgetup-QZhFjPxJVLqVJqxLWBGQJN.webp", flipLabel: "Rooftop Get-Up",
    category: "wave1", tags: ["strong","feminine","kettlebell","strength"], activity: "Kettlebell", setting: "Rooftop"
  },
  // ═══════════════════════════════════════════
  // WAVE 2 — Advanced Movement Characters
  // ═══════════════════════════════════════════
  {
    id: "w2-01-handstand-walker", name: "Handstand Walker", archetype: "Flow & Core", age: 28,
    build: "Average, athletic", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Handbalancing", imageUrl: C+"w2_01_shadow_avg_handstandwalk_base-9YzjRVJqVLqVJqxLWBGQJN.webp",
    flipUrl: C+"w2_01_shadow_avg_handstandwalk-Qf3nkuTJvBMjVLmgXfkKJb.webp", flipLabel: "Boardwalk Walk",
    flip2Url: C+"flip2_handstand_walker_concert-kShLtpDYBLPvvFpQAX8EP3.webp", flip2Label: "Concert Handstand", flip2Setting: "Concert",
    category: "wave2", tags: ["average","masculine","handstand","balance"], activity: "Handbalancing", setting: "Boardwalk"
  },
  {
    id: "w2-02-plus-climber", name: "Plus-Size Climber", archetype: "Raw Strength", age: 33,
    build: "Plus-size, strong", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Climbing", imageUrl: C+"w2_02_dusk_plusfemme_bouldering_base-Yk8PgPjdPBYAaWJJqbHQVj.webp",
    flipUrl: C+"w2_02_dusk_plusfemme_bouldering-KVmZKbmJjMUBPSbMbqFVjL.webp", flipLabel: "Bouldering Send",
    category: "wave2", tags: ["plus-size","feminine","climbing","inclusive"], activity: "Climbing", setting: "Gym"
  },
  {
    id: "w2-03-breakdancer", name: "Breakdance Prodigy", archetype: "Speed & Agility", age: 16,
    build: "Lean, compact", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Breakdancing", imageUrl: C+"w2_03_ember_teen_breakdance_base-3Rkm8bBqZUqLfyRMPpwRqS.webp",
    flipUrl: C+"w2_03_ember_teen_headspin-8xfVRRqyQMJvJqgJVTJCQf.webp", flipLabel: "Headspin",
    flip2Url: C+"flip2_breakdancer_paddleboard-aTmy3EpSFxsDWax49eLSyB.webp", flip2Label: "Lake Tahoe SUP", flip2Setting: "Lake",
    category: "wave2", tags: ["teen","masculine","breakdance","agile"], activity: "Breakdancing", setting: "Studio"
  },
  {
    id: "w2-04-crow-pose", name: "Crow Pose Master", archetype: "Wisdom & Balance", age: 52,
    build: "Lean, mature", genderExpression: "Masculine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Yoga", imageUrl: C+"w2_04_dawn_mature_crowpose_base-8nHjF6Xk5M2QoYmTvKVxqw.webp",
    flipUrl: C+"w2_04_dawn_mature_crowpose-HWLDCqUZYjRMNFpCfKRMGN.webp", flipLabel: "Garden Crow",
    category: "wave2", tags: ["mature","masculine","yoga","balance"], activity: "Yoga", setting: "Garden"
  },
  {
    id: "w2-05-wall-runner", name: "Wall Runner", archetype: "Speed & Agility", age: 23,
    build: "Athletic, lean", genderExpression: "Masculine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Parkour", imageUrl: C+"w2_05_slate_athletic_wallrun_base-CqFVXYRKTnLqJmGqxPPdVb.webp",
    flipUrl: C+"w2_05_slate_athletic_wallrun-QZhFjPxJVLqVJqxLWBGQJN.webp", flipLabel: "Wall Run",
    category: "wave2", tags: ["athletic","masculine","parkour","agile"], activity: "Parkour", setting: "Urban"
  },
  {
    id: "w2-06-rings-specialist", name: "Rings Specialist", archetype: "Raw Strength", age: 24,
    build: "Compact, muscular", genderExpression: "Masculine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Gymnastics Rings", imageUrl: C+"w2_06_mist_gymnast_ironcross_base-dUaUWKxiNjQxhCRqnwuoXR.webp",
    flipUrl: C+"w2_06_mist_gymnast_ironcross-9YzjRVJqVLqVJqxLWBGQJN.webp", flipLabel: "Iron Cross",
    flip2Url: C+"flip2_rings_specialist_snowboard-HAGSHaHaj9XWvoe43JbNUG.webp", flip2Label: "Sierra Snowboard", flip2Setting: "Mountain",
    category: "wave2", tags: ["compact","masculine","rings","strength"], activity: "Gymnastics Rings", setting: "Beach"
  },
  {
    id: "w2-07-human-flag", name: "Human Flag Queen", archetype: "Raw Strength", age: 29,
    build: "Curvy, strong", genderExpression: "Feminine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Calisthenics", imageUrl: C+"w2_07_ember_curvy_humanflag_base-KfVCVJgJQbLqEEFfwJJHRE.webp",
    flipUrl: C+"w2_07_ember_curvy_humanflag-Yk8PgPjdPBYAaWJJqbHQVj.webp", flipLabel: "Beach Flag",
    flip2Url: C+"flip2_human_flag_beach-SvWEmGXpyD2ta7Ddai7oRw.webp", flip2Label: "Santa Monica Beach Flag", flip2Setting: "Beach",
    category: "wave2", tags: ["curvy","feminine","humanflag","strength"], activity: "Calisthenics", setting: "Beach"
  },
  {
    id: "w2-08-bo-staff", name: "Bo Staff Flow", archetype: "Flow & Core", age: 31,
    build: "Tall, lean", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Flow Arts", imageUrl: C+"w2_08_shadow_tall_bostaff_base-3rVMXxJcVjEcKfMNkFNLsY.webp",
    flipUrl: C+"w2_08_shadow_tall_bostaffflow-3Rkm8bBqZUqLfyRMPpwRqS.webp", flipLabel: "Staff Flow",
    category: "wave2", tags: ["tall","masculine","bostaff","flow"], activity: "Flow Arts", setting: "Park"
  },
  {
    id: "w2-09-ridge-hiker", name: "Ridge Hiker", archetype: "Endurance", age: 58,
    build: "Fit, mature", genderExpression: "Feminine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Hiking", imageUrl: C+"w2_09_dawn_maturefemme_ridgehike_base-2MKNwFnXnVVPNRdMPpWxKB.webp",
    flipUrl: C+"w2_09_dawn_maturefemme_ridgehike-8nHjF6Xk5M2QoYmTvKVxqw.webp", flipLabel: "Coastal Ridge",
    category: "wave2", tags: ["mature","feminine","hiking","endurance"], activity: "Hiking", setting: "Coastal"
  },
  {
    id: "w2-10-longboard-dancer", name: "Longboard Dancer", archetype: "Flow & Core", age: 22,
    build: "Lean, graceful", genderExpression: "Non-binary", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Longboarding", imageUrl: C+"w2_10_dusk_lean_longboarddance_base-Ycx3vfcxkGUfZdnRxKYJvd.webp",
    flipUrl: C+"w2_10_dusk_lean_longboarddance-CqFVXYRKTnLqJmGqxPPdVb.webp", flipLabel: "Board Dance",
    category: "wave2", tags: ["lean","non-binary","longboard","flow"], activity: "Longboarding", setting: "Boardwalk"
  },
  {
    id: "w2-11-planche", name: "Planche Machine", archetype: "Raw Strength", age: 27,
    build: "Compact, powerful", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Calisthenics", imageUrl: C+"w2_11_shadow_compact_planche_base-FQZK8xwMqXFhm8cXKqPfLr.webp",
    flipUrl: C+"w2_11_shadow_compact_planche-dUaUWKxiNjQxhCRqnwuoXR.webp", flipLabel: "Full Planche",
    category: "wave2", tags: ["compact","masculine","planche","strength"], activity: "Calisthenics", setting: "Park"
  },
  {
    id: "w2-12-slackline", name: "Slackline Artist", archetype: "Flow & Core", age: 23,
    build: "Lean, balanced", genderExpression: "Feminine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Slacklining", imageUrl: C+"w2_12_mist_lean_slackline_base-QQdFBjxBfqDcJbPmSgRiYD.webp",
    flipUrl: C+"w2_12_mist_lean_slackline-KfVCVJgJQbLqEEFfwJJHRE.webp", flipLabel: "Palm Tree Line",
    category: "wave2", tags: ["lean","feminine","slackline","balance"], activity: "Slacklining", setting: "Beach"
  },
  {
    id: "w2-13-weighted-pullup", name: "Weighted Pull-Up Teen", archetype: "Raw Strength", age: 18,
    build: "Athletic, developing", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Weighted Calisthenics", imageUrl: C+"w2_13_ember_teen_weightedpullup_base-ePxPJPjBdwBDhXKiJVCHQn.webp",
    flipUrl: C+"w2_13_ember_teen_weightedpullup-3rVMXxJcVjEcKfMNkFNLsY.webp", flipLabel: "+90lb Pull-Up",
    category: "wave2", tags: ["teen","masculine","weighted","strength"], activity: "Weighted Calisthenics", setting: "Gym"
  },
  {
    id: "w2-14-ground-flow", name: "Ground Flow Artist", archetype: "Flow & Core", age: 30,
    build: "Average, flexible", genderExpression: "Non-binary", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Ground Flow", imageUrl: C+"w2_14_slate_avg_groundflow_base-gqQSqmMHWaWbcfSBVjPnXG.webp",
    flipUrl: C+"w2_14_slate_avg_groundflow-2MKNwFnXnVVPNRdMPpWxKB.webp", flipLabel: "Forest Flow",
    flip2Url: C+"flip2_ground_flow_concert-Rb8s7VUYaNRmw95nuabaPb.webp", flip2Label: "Festival Flow Circle", flip2Setting: "Concert",
    category: "wave2", tags: ["average","non-binary","groundflow","flow"], activity: "Ground Flow", setting: "Forest"
  },
  // ═══════════════════════════════════════════
  // WAVE 3 — California Lifestyle Characters
  // ═══════════════════════════════════════════
  {
    id: "w3-01-rope-climber", name: "Rope Climber", archetype: "Raw Strength", age: 34,
    build: "Muscular, powerful", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Rope Climbing", imageUrl: C+"w3_01_shadow_muscular_ropeclimb_base-Ycx3vfcxkGUfZdnRxKYJvd.webp",
    flipUrl: C+"w3_01_shadow_muscular_ropeclimb-Qf3nkuTJvBMjVLmgXfkKJb.webp", flipLabel: "Legless Climb",
    category: "wave3", tags: ["muscular","masculine","rope","strength"], activity: "Rope Climbing", setting: "Gym"
  },
  {
    id: "w3-02-acro-yoga", name: "Acro Yoga Duo", archetype: "Flow & Core", age: 27,
    build: "Athletic, balanced", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Acro Yoga", imageUrl: C+"w3_02_dusk_athletic_acroyoga_base-FQZK8xwMqXFhm8cXKqPfLr.webp",
    flipUrl: C+"w3_02_dusk_athletic_acroyoga-KVmZKbmJjMUBPSbMbqFVjL.webp", flipLabel: "Beach Acro",
    category: "wave3", tags: ["athletic","feminine","acroyoga","partner"], activity: "Acro Yoga", setting: "Beach"
  },
  {
    id: "w3-03-sprinter", name: "Sprint Specialist", archetype: "Speed & Agility", age: 24,
    build: "Lean, explosive", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Sprinting", imageUrl: C+"w3_03_ember_lean_sprint_base-QQdFBjxBfqDcJbPmSgRiYD.webp",
    flipUrl: C+"w3_03_ember_lean_sprintstart-8xfVRRqyQMJvJqgJVTJCQf.webp", flipLabel: "Block Start",
    category: "wave3", tags: ["lean","masculine","sprint","speed"], activity: "Running", setting: "Track"
  },
  {
    id: "w3-04-first-pullup", name: "First Pull-Up Kid", archetype: "Foundation", age: 12,
    build: "Young, developing", genderExpression: "Feminine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Calisthenics", imageUrl: C+"w3_04_mist_young_firstpullup_base-ePxPJPjBdwBDhXKiJVCHQn.webp",
    flipUrl: C+"w3_04_mist_young_firstpullup-HWLDCqUZYjRMNFpCfKRMGN.webp", flipLabel: "First Pull-Up!",
    category: "wave3", tags: ["young","feminine","beginner","inspiring"], activity: "Calisthenics", setting: "Park"
  },
  {
    id: "w3-05-poi-spinner", name: "Poi Spinner", archetype: "Flow & Core", age: 26,
    build: "Lithe, graceful", genderExpression: "Feminine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Poi Spinning", imageUrl: C+"w3_05_dawn_lithe_poispinner_base-gqQSqmMHWaWbcfSBVjPnXG.webp",
    flipUrl: C+"w3_05_dawn_lithe_poispinner-QZhFjPxJVLqVJqxLWBGQJN.webp", flipLabel: "Fire Poi",
    category: "wave3", tags: ["lithe","feminine","poi","flow"], activity: "Flow Arts", setting: "Beach"
  },
  {
    id: "w3-06-mountain-biker", name: "Mountain Biker", archetype: "Endurance", age: 29,
    build: "Athletic, lean", genderExpression: "Masculine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Mountain Biking", imageUrl: C+"w3_06_slate_athletic_mtb_base-Qf3nkuTJvBMjVLmgXfkKJb.webp",
    flipUrl: C+"w3_06_slate_athletic_mtbtrail-9YzjRVJqVLqVJqxLWBGQJN.webp", flipLabel: "Trail Shred",
    category: "wave3", tags: ["athletic","masculine","mtb","endurance"], activity: "Mountain Biking", setting: "Mountain"
  },
  {
    id: "w3-07-ocean-swimmer", name: "Ocean Swimmer", archetype: "Endurance", age: 31,
    build: "Lean, streamlined", genderExpression: "Masculine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Swimming", imageUrl: C+"w3_07_mist_swimmer_openwater_base-KVmZKbmJjMUBPSbMbqFVjL.webp",
    flipUrl: C+"w3_07_mist_swimmer_openwater-Yk8PgPjdPBYAaWJJqbHQVj.webp", flipLabel: "Open Water",
    category: "wave3", tags: ["lean","masculine","swimming","endurance"], activity: "Swimming", setting: "Ocean"
  },
  {
    id: "w3-08-dance-fitness", name: "Dance Fitness Queen", archetype: "Flow & Core", age: 32,
    build: "Curvy, energetic", genderExpression: "Feminine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Dance Fitness", imageUrl: C+"w3_08_ember_curvy_dancefitness_base-8xfVRRqyQMJvJqgJVTJCQf.webp",
    flipUrl: C+"w3_08_ember_curvy_dancefitness-3Rkm8bBqZUqLfyRMPpwRqS.webp", flipLabel: "Studio Dance",
    category: "wave3", tags: ["curvy","feminine","dance","energetic"], activity: "Dancing", setting: "Studio"
  },
  {
    id: "w3-09-obstacle-racer", name: "Obstacle Racer", archetype: "Raw Strength", age: 30,
    build: "Muscular, functional", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Obstacle Course", imageUrl: C+"w3_09_shadow_muscular_monkeybars_base-HWLDCqUZYjRMNFpCfKRMGN.webp",
    flipUrl: C+"w3_09_shadow_muscular_monkeybars-8nHjF6Xk5M2QoYmTvKVxqw.webp", flipLabel: "Monkey Bars",
    category: "wave3", tags: ["muscular","masculine","obstacle","strength"], activity: "Obstacle Course", setting: "Outdoor"
  },
  {
    id: "w3-10-tai-chi", name: "Tai Chi Practitioner", archetype: "Wisdom & Balance", age: 45,
    build: "Lean, centered", genderExpression: "Masculine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Tai Chi", imageUrl: C+"w3_10_dawn_lean_taichi_base-QZhFjPxJVLqVJqxLWBGQJN.webp",
    flipUrl: C+"w3_10_dawn_lean_taichiwave-CqFVXYRKTnLqJmGqxPPdVb.webp", flipLabel: "Wave Hands",
    category: "wave3", tags: ["lean","masculine","taichi","balance"], activity: "Tai Chi", setting: "Garden"
  },
  {
    id: "w3-11-wheelchair-athlete", name: "Wheelchair Handstand", archetype: "Adaptive Power", age: 28,
    build: "Muscular upper body", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Adaptive Calisthenics", imageUrl: C+"w3_11_ember_wheelchair_handstand_base-9YzjRVJqVLqVJqxLWBGQJN.webp",
    flipUrl: C+"w3_11_ember_wheelchair_handstand-dUaUWKxiNjQxhCRqnwuoXR.webp", flipLabel: "Chair Handstand",
    category: "wave3", tags: ["muscular","masculine","wheelchair","adaptive"], activity: "Adaptive Calisthenics", setting: "Park"
  },
  {
    id: "w3-12-tricking", name: "Tricking Specialist", archetype: "Speed & Agility", age: 21,
    build: "Lean, explosive", genderExpression: "Masculine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Tricking", imageUrl: C+"w3_12_slate_lean_tricking_base-Yk8PgPjdPBYAaWJJqbHQVj.webp",
    flipUrl: C+"w3_12_slate_lean_corkscrew-KfVCVJgJQbLqEEFfwJJHRE.webp", flipLabel: "Corkscrew",
    category: "wave3", tags: ["lean","masculine","tricking","agile"], activity: "Tricking", setting: "Beach"
  },
  {
    id: "w3-13-beach-yoga", name: "Beach Yoga Goddess", archetype: "Flow & Core", age: 35,
    build: "Curvy, grounded", genderExpression: "Feminine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Yoga", imageUrl: C+"w3_13_dawn_curvy_beachyoga_base-3Rkm8bBqZUqLfyRMPpwRqS.webp",
    flipUrl: C+"w3_13_dawn_curvy_warrior2-3rVMXxJcVjEcKfMNkFNLsY.webp", flipLabel: "Warrior II",
    category: "wave3", tags: ["curvy","feminine","yoga","grounded"], activity: "Yoga", setting: "Beach"
  },
  {
    id: "w3-14-urban-climber", name: "Urban Climber", archetype: "Speed & Agility", age: 25,
    build: "Lean, agile", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Climbing", imageUrl: C+"w3_14_shadow_lean_urbanclimb_base-8nHjF6Xk5M2QoYmTvKVxqw.webp",
    flipUrl: C+"w3_14_shadow_lean_dyno-2MKNwFnXnVVPNRdMPpWxKB.webp", flipLabel: "Dyno Move",
    category: "wave3", tags: ["lean","masculine","climbing","agile"], activity: "Climbing", setting: "Urban"
  },
  {
    id: "w3-15-jump-rope", name: "Jump Rope Specialist", archetype: "Speed & Agility", age: 26,
    build: "Athletic, lean", genderExpression: "Feminine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Jump Rope", imageUrl: C+"w3_15_mist_athletic_jumprope_base-CqFVXYRKTnLqJmGqxPPdVb.webp",
    flipUrl: C+"w3_15_mist_athletic_doublunder-Ycx3vfcxkGUfZdnRxKYJvd.webp", flipLabel: "Double Unders",
    category: "wave3", tags: ["athletic","feminine","jumprope","agile"], activity: "Jump Rope", setting: "Gym"
  },
  {
    id: "w3-16-handbalancer", name: "One-Arm Handbalancer", archetype: "Flow & Core", age: 24,
    build: "Lean, precise", genderExpression: "Feminine", skinTone: "Dusk", skinToneHex: "#8A7E78",
    movement: "Handbalancing", imageUrl: C+"w3_16_dusk_lean_handbalance_base-dUaUWKxiNjQxhCRqnwuoXR.webp",
    flipUrl: C+"w3_16_dusk_lean_onearmhandstand-KsJFtug6iXaVU4giJAiMBh.webp", flipLabel: "One-Arm Stand",
    category: "wave3", tags: ["lean","feminine","handbalance","precision"], activity: "Handbalancing", setting: "Rooftop"
  },
  {
    id: "w3-17-trail-runner", name: "Trail Runner", archetype: "Endurance", age: 32,
    build: "Athletic, lean", genderExpression: "Masculine", skinTone: "Ember", skinToneHex: "#9A8070",
    movement: "Trail Running", imageUrl: C+"w3_17_ember_athletic_trailrun_base-KfVCVJgJQbLqEEFfwJJHRE.webp",
    flipUrl: C+"w3_17_ember_athletic_trailrun-J3d2ZrkG3wi8VdyogWNFxZ.webp", flipLabel: "Coastal Trail",
    category: "wave3", tags: ["athletic","masculine","running","endurance"], activity: "Running", setting: "Mountain"
  },
  {
    id: "w3-18-muscle-up-girl", name: "Muscle-Up Girl", archetype: "Raw Strength", age: 19,
    build: "Petite, strong", genderExpression: "Feminine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Calisthenics", imageUrl: C+"w3_18_mist_petite_muscleup_base-3rVMXxJcVjEcKfMNkFNLsY.webp",
    flipUrl: C+"w3_18_mist_petite_muscleup-h2nQsVNhhBo8JtrHuB5zqK.webp", flipLabel: "Beach Muscle-Up",
    category: "wave3", tags: ["petite","feminine","muscleup","strength"], activity: "Calisthenics", setting: "Beach"
  },
  {
    id: "w3-19-skate-cruiser", name: "Skate Cruiser", archetype: "Flow & Core", age: 35,
    build: "Stocky, relaxed", genderExpression: "Masculine", skinTone: "Shadow", skinToneHex: "#5A6068",
    movement: "Skateboarding", imageUrl: C+"w3_19_shadow_stocky_skatecruise_base-2MKNwFnXnVVPNRdMPpWxKB.webp",
    flipUrl: C+"w3_19_shadow_stocky_skatecruise-ca5EZzNTm5P3QDcBfUVskY.webp", flipLabel: "PCH Cruise",
    category: "wave3", tags: ["stocky","masculine","skateboard","flow"], activity: "Skateboarding", setting: "Coastal"
  },
  // ═══════════════════════════════════════════
  // ADAPTIVE ATHLETICS CHARACTERS
  // ═══════════════════════════════════════════
  {
    id: "wheelchair-basketball", name: "Wheelchair Baller", archetype: "Adaptive Power", age: 26,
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
    id: "seated-archer", name: "Seated Archer", archetype: "Wisdom & Balance", age: 45,
    build: "Strong upper body", genderExpression: "Feminine", skinTone: "Dawn", skinToneHex: "#B0A4B8",
    movement: "Seated Archery", imageUrl: C+"aa_03_dawn_seated_archery_base-eqqRuzXNHaEqNxENFkhybb.png",
    flipUrl: C+"aa_03_dawn_seated_archery_action-Ru89uZUw48W7hMbj7KpbcL.png", flipLabel: "Full Draw",
    category: "adaptive", tags: ["wheelchair","archery","precision","adaptive","mature"], activity: "Seated Archery", setting: "Outdoor"
  },
  {
    id: "wheelchair-street-workout", name: "Venice Beast", archetype: "Raw Strength", age: 22,
    build: "Muscular upper body", genderExpression: "Masculine", skinTone: "Mist", skinToneHex: "#A8B0BC",
    movement: "Wheelchair Street Workout", imageUrl: C+"aa_04_mist_wheelchair_streetworkout_base-2fkbs7iUHYa6rKXJhuU52T.png",
    flipUrl: C+"aa_04_mist_wheelchair_streetworkout_action-aNo2uHTboCCMveDu2F2Yjd.png", flipLabel: "Venice Beach Dips",
    category: "adaptive", tags: ["wheelchair","street workout","muscular","adaptive","cali tattoo"], activity: "Wheelchair Street Workout", setting: "Beach"
  },
  {
    id: "adaptive-climber", name: "Adaptive Climber", archetype: "Adaptive Power", age: 29,
    build: "Lean muscular", genderExpression: "Feminine", skinTone: "Slate", skinToneHex: "#7A8494",
    movement: "Adaptive Climbing", imageUrl: C+"aa_05_slate_adaptive_climber_base-nkNLkcwqY754WCymgZcEn8.png",
    flipUrl: C+"aa_05_slate_adaptive_climber_action-ZjkqAqY9oUGUfCDGYaRm8W.png", flipLabel: "Indoor Send",
    category: "adaptive", tags: ["prosthetic leg","climbing","adaptive","indoor wall","strong"], activity: "Adaptive Climbing", setting: "Gym"
  },
  {
    id: "wheelchair-dancer", name: "Flow Dancer", archetype: "Flow & Core", age: 27,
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
