/**
 * Cali-sthenics Connections — Training Crews, Mentorships & Food Culture
 * "Movement is free. Food should be accessible."
 */

export interface FoodItem {
  name: string;
  origin: string;
  price?: string;
  note: string;
}

export interface TrainingCrew {
  id: string;
  name: string;
  motto: string;
  location: string;
  members: string[]; // character IDs
  discipline: string;
  vibe: string;
  food: FoodItem[];
}

export interface Mentorship {
  mentorId: string;
  menteeId: string;
  story: string;
  lesson: string;
}

export const trainingCrews: TrainingCrew[] = [
  {
    id: "bar-park-regulars",
    name: "The Bar Park Regulars",
    motto: "Every rep is a conversation.",
    location: "Venice Beach / Santa Monica Bars",
    discipline: "Calisthenics & Street Workout",
    vibe: "Old school meets new school. The OG sets the tone, the kids bring the energy. Everyone earns their spot.",
    members: [
      "og-elder", "w1-06-weighted-dips", "w2-07-human-flag", "w2-11-planche",
      "w3-18-muscle-up-girl", "wheelchair-street-workout", "w1-08-front-lever"
    ],
    food: [
      { name: "Fish Tacos", origin: "Baja California", price: "$4", note: "From the Venice boardwalk truck. Two tacos, lime, cabbage slaw. Post-workout tradition." },
      { name: "Agua Fresca", origin: "Mexican", price: "$2", note: "Watermelon or horchata from the fruit cart. Beats any sports drink." },
      { name: "Homemade Trail Mix", origin: "DIY", price: "$0.50/bag", note: "Almonds, dried mango, dark chocolate chips. Ziploc bags made Sunday night." },
      { name: "Frozen Banana", origin: "California", price: "$3", note: "Dipped in coconut from the boardwalk stand. The OG's post-session treat." },
    ],
  },
  {
    id: "wall-rats",
    name: "The Wall Rats",
    motto: "Send it or spend the night trying.",
    location: "Indoor Walls + Bishop Bouldering",
    discipline: "Climbing & Bouldering",
    vibe: "Chalk-dusted hands, tape on fingers. They beta-read each other's routes and celebrate every send like it's the first.",
    members: [
      "w1-02-tall-climber", "w2-02-plus-climber", "w3-14-urban-climber",
      "adaptive-climber", "w3-01-rope-climber", "iconic-slackliner"
    ],
    food: [
      { name: "Onigiri", origin: "Japanese", price: "$2", note: "Rice balls from the Japanese market near the gym. Salmon or umeboshi. Pocket fuel." },
      { name: "Banana + PB", origin: "Universal", price: "$0.75", note: "The climber's handshake. Always someone with a jar in their bag." },
      { name: "Dates + Almond Butter", origin: "Middle Eastern", price: "$1", note: "Nature's energy bar. Stuffed at home, brought in a container." },
      { name: "Thai Iced Tea", origin: "Thai", price: "$4", note: "From the spot near the gym. Treat day after a hard send." },
    ],
  },
  {
    id: "concrete-jungle",
    name: "Concrete Jungle",
    motto: "The city is the gym. Every wall is a question.",
    location: "Downtown LA / East LA rooftops",
    discipline: "Parkour & Freerunning",
    vibe: "Early morning runs before the city wakes up. They see architecture differently — every ledge is a launchpad.",
    members: [
      "city-youth", "slim-androgynous", "w1-01-parkour-girl",
      "w2-05-wall-runner", "w3-12-tricking", "w2-03-breakdancer"
    ],
    food: [
      { name: "Elote", origin: "Mexican", price: "$3", note: "From the street cart after a morning run. Mayo, cotija, chile, lime. Earned." },
      { name: "Pupusas", origin: "Salvadoran", price: "$2.50", note: "From the spot on Pico. Bean and cheese. The crew's go-to refuel." },
      { name: "Chamoy Fruit Cup", origin: "Mexican", price: "$4", note: "Mango, jicama, cucumber with chamoy and tajín. Sweet, spicy, cold." },
      { name: "Agua de Jamaica", origin: "Mexican", price: "$1 homemade", note: "Hibiscus tea brewed cold. Someone always has a jug in the car." },
    ],
  },
  {
    id: "flow-state",
    name: "Flow State",
    motto: "Movement is meditation. The body speaks when the mind listens.",
    location: "Echo Park / Griffith Park meadows",
    discipline: "Flow Arts & Movement Expression",
    vibe: "Golden hour sessions. Speakers playing lo-fi. Ropes spinning, staffs twirling, bodies rolling. No competition, just expression.",
    members: [
      "fit-femme", "w1-05-flowrope", "w2-08-bo-staff", "w3-05-poi-spinner",
      "w2-14-ground-flow", "nonbinary-athlete", "wheelchair-dancer"
    ],
    food: [
      { name: "Açaí Bowl", origin: "Brazilian", price: "$7", note: "Splurge day from the farmers market. Granola, banana, honey. Worth it." },
      { name: "Hummus + Veggies", origin: "Middle Eastern", price: "$2 homemade", note: "Homemade hummus with carrots and cucumber. Meal prep container always in the bag." },
      { name: "Mango con Tajín", origin: "Mexican", price: "$1.50", note: "Fresh mango slices with chile-lime. The taste of a California afternoon." },
      { name: "Chia Pudding", origin: "Mesoamerican", price: "$1 homemade", note: "Made the night before. Coconut milk, chia, honey. Grab and go." },
    ],
  },
  {
    id: "summit-seekers",
    name: "Summit Seekers",
    motto: "The trail doesn't care about your excuses.",
    location: "Griffith Peak / Mt. Wilson / Big Sur",
    discipline: "Hiking & Trail Running",
    vibe: "5am starts. Headlamps on the trail. They chase sunrises and earn their views. The mountain is the teacher.",
    members: [
      "w1-07-hiker", "w2-09-ridge-hiker", "w3-17-trail-runner",
      "w3-06-mountain-biker", "mature-fuller-femme", "iconic-postal-runner", "iconic-asian-surfer"
    ],
    food: [
      { name: "Bean & Cheese Burrito", origin: "Mexican-American", price: "$2 homemade", note: "Meal prep Sunday. Wrapped in foil, eaten at the summit. The perfect trail food." },
      { name: "Tangerines", origin: "California", price: "Free", note: "From the backyard tree. Peel one at the top. The smell is part of the view." },
      { name: "Pan Dulce", origin: "Mexican", price: "$1.50", note: "Conchas from the panadería. Pink or brown. The pre-hike carb load." },
      { name: "Café de Olla", origin: "Mexican", price: "$0.50 homemade", note: "Cinnamon-spiced coffee in a thermos. Brewed before dawn. Shared at the trailhead." },
    ],
  },
  {
    id: "board-meeting",
    name: "Board Meeting",
    motto: "Four wheels, no rules, all vibes.",
    location: "Strand bike path / Hermosa to Venice",
    discipline: "Longboarding & Skating",
    vibe: "Sunset cruises down the strand. Music from a portable speaker. Dancing on wheels. The coast is their halfpipe.",
    members: [
      "w1-03-curvy-longboarder", "w2-10-longboard-dancer",
      "w3-19-skate-cruiser", "w3-08-dance-fitness",
      "iconic-skater-locs", "iconic-surfskater", "iconic-caltech-dj"
    ],
    food: [
      { name: "California Burrito", origin: "San Diego", price: "$8", note: "Carne asada, fries, guac, cheese. The post-cruise feast. Split with a friend if you're tight." },
      { name: "Horchata", origin: "Mexican", price: "$3", note: "Rice milk, cinnamon, vanilla. The perfect cooldown after a hot session." },
      { name: "Coconut Water", origin: "Tropical", price: "$2", note: "Fresh from the truck. Straw straight in the coconut. Hydration with style." },
      { name: "Chamomile Paleta", origin: "Mexican", price: "$2.50", note: "From the paletero man on the strand. Floral, cold, perfect." },
    ],
  },
  {
    id: "adaptive-alliance",
    name: "The Adaptive Alliance",
    motto: "We don't overcome — we become.",
    location: "Venice Beach / Adaptive Sports Center",
    discipline: "Adaptive Athletics",
    vibe: "No pity, no limits. They train harder than most and laugh louder. The wheelchair is a tool, not a cage.",
    members: [
      "lean-amputee", "w3-11-wheelchair-athlete", "wheelchair-basketball",
      "blade-runner-sprinter", "seated-archer", "wheelchair-street-workout",
      "adaptive-climber", "wheelchair-dancer"
    ],
    food: [
      { name: "Jollof Rice", origin: "West African", price: "$3 homemade", note: "Big batch for the crew. Tomato, peppers, rice. Everyone brings a container home." },
      { name: "Plantain Chips", origin: "West African / Caribbean", price: "$2", note: "Crispy, salty, perfect. From the African market on Crenshaw." },
      { name: "Bissap", origin: "Senegalese", price: "$1 homemade", note: "Hibiscus juice with ginger and mint. Cold from the cooler. Better than Gatorade." },
      { name: "Chin Chin", origin: "Nigerian", price: "$2 homemade", note: "Crunchy fried dough bites. Someone's auntie makes them. The sweet snack of champions." },
    ],
  },
  {
    id: "balance-breath",
    name: "Balance & Breath",
    motto: "Stillness is the hardest movement.",
    location: "Will Rogers Beach / Topanga Canyon",
    discipline: "Yoga & Mindful Movement",
    vibe: "Dawn sessions on the sand. The sound of waves is the only playlist. They hold space for each other — literally and figuratively.",
    members: [
      "pregnant-athlete", "w2-04-crow-pose", "w3-13-beach-yoga",
      "w3-10-tai-chi", "w3-02-acro-yoga", "w1-04-elder-lsit"
    ],
    food: [
      { name: "Kitchari", origin: "Indian (Ayurvedic)", price: "$1.50 homemade", note: "Lentils, rice, turmeric, ghee. The most nourishing $1.50 meal on earth." },
      { name: "Masala Chai", origin: "Indian", price: "$0.50 homemade", note: "Cardamom, ginger, cinnamon, black tea, milk. Made on the stove. Shared in thermoses." },
      { name: "Roasted Chickpeas", origin: "Middle Eastern", price: "$1 homemade", note: "Cumin, paprika, salt. Crunchy protein. Made in bulk on Sunday." },
      { name: "Coconut Ladoo", origin: "Indian", price: "$0.75 homemade", note: "Coconut, condensed milk, cardamom. Grandma's recipe. The sweet that fuels the soul." },
    ],
  },
  {
    id: "the-roda",
    name: "The Roda",
    motto: "The circle teaches what the mirror can't.",
    location: "MacArthur Park / Leimert Park",
    discipline: "Capoeira & Rhythmic Movement",
    vibe: "Berimbau sets the rhythm. The circle opens. Everyone plays — beginners and masters. The music and movement are one.",
    members: [
      "w1-09-capoeira", "w2-03-breakdancer", "w3-08-dance-fitness", "w3-12-tricking"
    ],
    food: [
      { name: "Acarajé", origin: "Brazilian (Bahian)", price: "$4", note: "Black-eyed pea fritters stuffed with shrimp. From the Brazilian spot on Wilshire." },
      { name: "Pão de Queijo", origin: "Brazilian", price: "$2", note: "Cheese bread. Warm, chewy, gluten-free by nature. The roda's pre-game snack." },
      { name: "Coxinha", origin: "Brazilian", price: "$3", note: "Chicken croquette. Crispy outside, creamy inside. Treat day fuel." },
      { name: "Fresh Sugarcane Juice", origin: "Brazilian", price: "$3", note: "Pressed at the market. Sweet, raw, energizing. The taste of the tropics in LA." },
    ],
  },
  {
    id: "iron-grip",
    name: "Iron Grip",
    motto: "Add weight. Add reps. Subtract excuses.",
    location: "Muscle Beach / Rancho Park",
    discipline: "Weighted Calisthenics & Strength",
    vibe: "Chains clanking, chalk clouds, deep breaths. They don't talk much during sets. The weight speaks. Respect is earned in silence.",
    members: [
      "plus-size-masculine", "w1-06-weighted-dips", "w2-13-weighted-pullup",
      "w2-06-rings-specialist", "cali-faceless", "cali-masked", "cali-muscular", "cali-block"
    ],
    food: [
      { name: "Chicken & Rice", origin: "Halal Cart Style", price: "$6", note: "From the halal cart. White sauce, hot sauce. The bodybuilder's bodega meal." },
      { name: "Boiled Eggs", origin: "Universal", price: "$0.30/egg", note: "Meal prep. A dozen boiled Sunday night. Two after every session. No excuses." },
      { name: "PB on Whole Wheat", origin: "American", price: "$0.75", note: "Peanut butter, whole wheat bread. The cheapest muscle fuel that works." },
      { name: "Beef Patty", origin: "Jamaican", price: "$3", note: "From the Jamaican spot on Slauson. Flaky crust, spiced beef. Strength food." },
    ],
  },
  {
    id: "court-kings",
    name: "Court Kings",
    motto: "The court doesn't lie. Your game speaks.",
    location: "Korean Bell Court / Compton / Watts",
    discipline: "Basketball & Tennis",
    vibe: "Sunset games at the Korean Bell court with Catalina on the horizon. The twins run the court, the tennis phenom serves aces on cracked concrete. Proving greatness comes from anywhere.",
    members: [
      "iconic-latina-twin-a", "iconic-latina-twin-b", "iconic-tennis-phenom",
      "w3-03-sprinter", "w1-08-front-lever"
    ],
    food: [
      { name: "Tamales", origin: "Mexican", price: "$2", note: "From the lady outside the park. Pork or chicken. Unwrap, eat, dominate. The twins' pre-game ritual." },
      { name: "Mangonada", origin: "Mexican", price: "$4", note: "Mango sorbet, chamoy, tajín, lime. From the paletero. The taste of a South LA summer." },
      { name: "Arroz con Leche", origin: "Mexican", price: "$1.50 homemade", note: "Rice pudding with cinnamon. Abuela's recipe. The sweet that tastes like home." },
      { name: "Aguas Frescas", origin: "Mexican", price: "$2", note: "Tamarindo or jamaica. Big cups from the cart. The court's hydration station." },
    ],
  },
];

export const mentorships: Mentorship[] = [
  {
    mentorId: "og-elder",
    menteeId: "slim-youth",
    story: "The OG took him under his wing at the park. Saw something in the lanky kid doing pull-ups at dawn.",
    lesson: "Consistency beats intensity. Show up every day. The reps will come."
  },
  {
    mentorId: "og-elder",
    menteeId: "w3-04-first-pullup",
    story: "Every legend starts somewhere. The OG spots the kid on his first pull-up, every Saturday morning.",
    lesson: "Your first rep is the hardest one you'll ever do. And the most important."
  },
  {
    mentorId: "og-elder",
    menteeId: "w1-04-elder-lsit",
    story: "Two elders, different paths. They trade wisdom on the bench between sets. More peers than mentor-mentee.",
    lesson: "Age is not a ceiling. It's a foundation."
  },
  {
    mentorId: "w1-06-weighted-dips",
    menteeId: "w2-13-weighted-pullup",
    story: "The Beast saw raw potential in the teen's grip strength. Now they train together three days a week.",
    lesson: "Add 5 pounds every month. In a year, you won't recognize yourself."
  },
  {
    mentorId: "w2-07-human-flag",
    menteeId: "w3-18-muscle-up-girl",
    story: "She showed her the flag wasn't about brute force. It's about leverage, angles, and believing your body can do impossible things.",
    lesson: "Strength is geometry. Learn the angles, and gravity works for you."
  },
  {
    mentorId: "mature-fuller-femme",
    menteeId: "pregnant-athlete",
    story: "She's been through it — pregnancy, postpartum, rebuilding. She knows what the body can do when you trust it.",
    lesson: "Your body is building a human. That's the hardest workout there is. Be gentle with yourself."
  },
  {
    mentorId: "w1-09-capoeira",
    menteeId: "w2-03-breakdancer",
    story: "The roda and the cypher share the same circle. He taught her to listen to the rhythm before moving.",
    lesson: "The music tells you when to move. Your body already knows the answer."
  },
  {
    mentorId: "fit-femme",
    menteeId: "w1-05-flowrope",
    story: "She introduced her to the rope at a park jam. Now the student outflows the teacher — and they both love it.",
    lesson: "The best teachers create students who surpass them. That's the whole point."
  },
  {
    mentorId: "w1-02-tall-climber",
    menteeId: "adaptive-climber",
    story: "He belays, she sends. The wall doesn't care about the prosthetic. He never treated her differently — just handed her the chalk.",
    lesson: "The route is the route. Your body finds its own beta."
  },
  {
    mentorId: "w2-01-handstand-walker",
    menteeId: "w3-16-handbalancer",
    story: "From two hands to one. The walker showed her the path — wrist conditioning, shoulder stacking, patience. She took it further than he ever did.",
    lesson: "Balance isn't found. It's built. One second at a time."
  },
  {
    mentorId: "wheelchair-street-workout",
    menteeId: "wheelchair-basketball",
    story: "Venice Beast showed him the bars between games. Now the Baller does dips and push-ups as part of his pre-game warmup.",
    lesson: "The chair is a launchpad, not a limitation. Use it."
  },
  {
    mentorId: "w3-10-tai-chi",
    menteeId: "w2-04-crow-pose",
    story: "Morning practice at the park. The tai chi master taught him that stillness is the hardest movement of all.",
    lesson: "If you can be still, you can be anything. Stillness is the root of all power."
  },
  {
    mentorId: "lean-amputee",
    menteeId: "blade-runner-sprinter",
    story: "Both know what it means to rebuild from zero. They sprint together on Tuesday mornings at the track.",
    lesson: "You don't need to be whole to be complete. You just need to move."
  },
  {
    mentorId: "cali-faceless",
    menteeId: "stocky-street",
    story: "No words needed. They train in silence. The heaviest sets, the longest holds. Respect built through sweat.",
    lesson: "Talk less. Lift more. The work speaks."
  },
  {
    mentorId: "w1-01-parkour-girl",
    menteeId: "w2-05-wall-runner",
    story: "She showed him the rooftops. He showed her the walls. Now they run the city together at dawn.",
    lesson: "The city is a playground if you know how to see it."
  },
];

/** Helper: get all crew IDs a character belongs to */
export function getCrewsForCharacter(charId: string): TrainingCrew[] {
  return trainingCrews.filter(crew => crew.members.includes(charId));
}

/** Helper: get all mentorships involving a character */
export function getMentorshipsForCharacter(charId: string): { asMentor: Mentorship[]; asMentee: Mentorship[] } {
  return {
    asMentor: mentorships.filter(m => m.mentorId === charId),
    asMentee: mentorships.filter(m => m.menteeId === charId),
  };
}
