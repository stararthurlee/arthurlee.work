// Static project data — replaces the Postgres database + Express API.
// This is the same content that used to live in the database, now baked
// directly into the site at build time. To add, edit, or remove a project,
// just edit this array and rebuild.

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  year: number;
  dateLabel: string | null;
  location: string | null;
  imageUrl: string | null;
  collaborators: string | null;
  studio: string | null;
  instructor: string | null;
  tags: string[];
  featured: boolean;
}

const BASE = import.meta.env.BASE_URL;

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Archive for Loisaida",
    category: "exhibition",
    description: `Loisaida—a phonetic transliteration of Spanish pronunciation for "Lower East Side"—is the long-lasting grassroots activism heritage that has existed since the 1970s. It is one of the birthplaces of robust homesteading, squatting, and the testing of new land ownership models, such as the community land trust.

This thesis traces the lineage of housing activism and land ownership in Loisaida (encompassing the Lower East Side and East Village), while highlighting collaborations between Cooper Union students and the neighborhood. After investigating written and oral history, I found moments when students have placed themselves within the neighborhood, cooperating with local leaders, archiving erased histories, and leading projects within squats and homesteads.

I have tracked down several instances to map, archive, and exhibit in order to defend and celebrate these neighborhood spaces—led by local activists and Cooper Union students—while advocating for their continued preservation.`,
    year: 2024,
    dateLabel: "2024–2025",
    location: "New York, NY",
    studio: "Undergraduate Thesis",
    instructor: "Guillermo Ruiz de Teresa",
    collaborators: null,
    imageUrl: `${BASE}images/projects/loisaida/1.jpg`,
    tags: ["Housing", "Activism", "Archive", "Exhibition"],
    featured: true,
  },
  {
    id: 2,
    title: "Potentials: Loisaida as Virtual Power Plant and Urban Energy Cooperative",
    category: "exhibition",
    description: `Loisaida has always been a testing ground for innovative ideas about how people shape their own environments. From Buckminster Fuller's experiments with CHARAS to a century of self-built housing, gardens, and cultural centers, the Lower East Side has continuously reinvented itself through necessity, creativity, and community control.

Today, New York faces overlapping pressures—rising costs, aging infrastructure, flooding, and displacement—that demand new forms of collective action. Potentials responds to that urgency by reimagining Loisaida as a Virtual Power Plant, where rooftops, courtyards, and community buildings operate as an Urban Energy Cooperative that generates, stores, and shares clean power so neighborhoods become the engines of their own future and create local power in every sense.

Built by, for, and with the community, this model strengthens grid reliability, lowers energy costs, reduces emissions, and keeps the economic value of clean energy circulating locally. Collective actions lead to collective impacts—this is both an outcome-driven blueprint and a social commitment, where design, technology, and collective ownership work together to transform how cities produce, manage, and share energy.`,
    year: 2025,
    dateLabel: "Summer–Fall 2025",
    location: "",
    studio: null,
    instructor: null,
    collaborators: "MASS Design Group, BLOQUE, and Loisaida Center",
    imageUrl: `${BASE}images/projects/potentials/371.jpg`,
    tags: ["Energy", "Urban", "Resilience"],
    featured: true,
  },
  {
    id: 3,
    title: "Field of Monsters: The Gutterpillar",
    category: "architecture",
    description: `The Gutterpillar functions as a single-story woodshop, microgrid, and laundromat, providing energy, utility, and workspace for the nomadic Taliesin School of Architecture's new campus.

Space and program in the Gutterpillar are organized by its mechanical guts: electrical wires, rainwater gutters, laundry plumbing, agricultural irrigation, and wood dust ducts.

At the head of the Gutterpillar is a large battery microgrid, powered by solar panels, which powers itself and nearby buildings.

The torso is ribbed with full-height operable windows, allowing woodshop materials, assemblies, and machines to aggregate on both sides of the building in support of TSOA's 1:1 building pedagogy. At the lower body is the laundromat. Finally, at the terminal, there is a large basin to collect water fed from the roof. The water is eventually spouted through irrigation pipes that protrude along the laundromat's undulating wall.`,
    year: 2024,
    dateLabel: "Spring 2024",
    location: "",
    studio: "Design IV",
    instructor: "Jiminez Lai",
    collaborators: null,
    imageUrl: `${BASE}images/projects/monsters/plan-oblique.jpg`,
    tags: ["Sculpture", "Urban", "Infrastructure"],
    featured: false,
  },
  {
    id: 4,
    title: "Translating Vigo University: Serpentine Gallery by Houston Street",
    category: "architecture",
    description: `The lecture/classroom building is part of the Vigo University campus by Miralles & Tagliabue. Rectangular modules in disparate sizes follow the project's curved edge, which is drawn from the Lagoas-Marcosende site's hillside. From the front, the modules face an expansive, undulating stairscape that mirrors the hillside's curve. The classroom building was separated into these three design elements—curved edge, stairscape, and modules.`,
    year: 2021,
    dateLabel: "Spring 2021",
    location: "",
    studio: "Design I",
    instructor: "James Lowder",
    collaborators: null,
    imageUrl: `${BASE}images/projects/vigo/exploded-axon.jpg`,
    tags: ["Education", "Gallery"],
    featured: false,
  },
  {
    id: 5,
    title: "Housing Analysis: Gallaratese Quarter and Unité d'Habitation",
    category: "architecture",
    description: `Gallaratese Quarter, designed by Aldo Rossi and Carlo Aymonino, and Unité d'Habitation, designed by Le Corbusier, were both built during the post–World War II era with the intention of developing new housing typologies to support an autonomous society through a combination of individual and collective spaces. Throughout the studio, we analyze each project's distinct circulatory and unit systems while identifying shared themes between the two postwar housing projects.

Both housing projects incorporate interlocking units, communal spaces for leisure and childcare, and external staircases that connect residents from the ground to the building's core promenade. Despite these similarities, the placement, form, and circulation of private and communal spaces diverge, a contrast further emphasized by Unité d'Habitation's architectural scale versus Gallaratese Quarter's urban scale.`,
    year: 2022,
    dateLabel: "Fall 2022",
    location: "",
    studio: "Design III",
    instructor: "Guido Zuliani",
    collaborators: "Daniel Jiang and Shannagh Crowe",
    imageUrl: `${BASE}images/projects/housing-analysis/housing4-left.jpg`,
    tags: ["Housing", "Analysis", "Urban"],
    featured: false,
  },
  {
    id: 6,
    title: "Planetary Gardens: Remediating Downsview Airfield",
    category: "architecture",
    description: `Within the urbanity of Toronto exists Downsview Land, a 520-acre site composed of public parkland and former airfield infrastructure. Downsview Park emerged as Canada's first urban park from a 1999 competition after the Canadian Forces Base Toronto (CFB Downsview) left in 1996.

The winning design was Tree City: a masterplan by OMA for soil remediation throughout the site.

In 2024, Downsview Airfield was decommissioned, opening the opportunity to expand Downsview Park. My studio project envisions this transformation of Downsview Airfield through the implementation of soil regeneration through phytoremediation. The grey water run-off, petroleum, heavy metals, and organic pollutants from the airfield, parking lot, oil facilities, and site-adjacent car roads have poisoned the soil for decades.

Expanding Downsview Park creates a critical permeable terrain for Downsview Dells ravines and Black Creek river, while filtering pollutants with phytoremediation.`,
    year: 2023,
    dateLabel: "Fall 2023",
    location: "",
    studio: "Design IV",
    instructor: "Behnaz Assadi",
    collaborators: null,
    imageUrl: `${BASE}images/projects/planetary-gardens/design-model.jpg`,
    tags: ["Landscape", "Ecology", "Remediation"],
    featured: false,
  },
  {
    id: 7,
    title: "Full-Scale Architectural Detail",
    category: "architecture",
    description: `This project is a full-scale recreation of an architectural fragment: a bench detail from Herman Hertzberger's 1966 Weesperstraat Student Housing. The bench was designed to integrate seamlessly with the building's floor. The cinderblock on its back was also strategically placed so it could be prefabricated and craned on-site. Its scale required careful consideration of construction methods and structural details.

Formwork design, weight estimation, project cost, rebar placement and the construction sequence were all planned in advance of fabrication.`,
    year: 2022,
    dateLabel: "Fall 2022",
    location: "",
    studio: "Building Technologies",
    instructor: "Samuel Anderson",
    collaborators: "Evan Chiang, Sofia Mercado, Tae Kim, Julian Yang",
    imageUrl: `${BASE}images/projects/full-scale/img7.jpg`,
    tags: ["Tectonic", "Material", "Construction"],
    featured: false,
  },
  {
    id: 8,
    title: "Plant Doctor 植物 師",
    category: "exhibition",
    description: `Plant Doctor (植物 師) is the result of our walks through fields of betel nuts, bananas, chili peppers, and papayas, where we listened to farmers, local pesticide store owners, university professors, and plant doctors share their passions and perspectives on Taiwan's agriculture.

From piecing together these conversations emerged a vivid tapestry of complexity in Taiwan—a land of lush fields and heavy reliance on pesticides. Plant doctors were introduced with the hopeful vision of replacing pesticides with more sustainable treatments. The care that plants need is not a one-size-fits-all solution defined by a quick chemical spray; it requires consistent effort in nurturing the soil and adjusting humidity.

This project invites its audience to recognize and imagine genuinely sustainable ways to nurture our green companions while acknowledging the interconnectedness of our world. The exhibition presents a series of soundscapes, videos, photographs, and LiDAR scans that reveal Taiwan's farms and ecosystems, from the microscopic bacteria to the scale of entire forests.`,
    year: 2025,
    dateLabel: "Winter 2025",
    location: "",
    studio: "Menschel Fellowship Exhibition",
    instructor: null,
    collaborators: "Evan Chiang and Ginger Fan",
    imageUrl: `${BASE}images/projects/plant-doctor/250213%20Menschel%20A%204.jpg`,
    tags: ["Exhibition", "Interactive", "Botany"],
    featured: false,
  },
  {
    id: 9,
    title: "Collective Walking and Mapping for Teens and Young Adults",
    category: "education",
    description: `On the occasion of Energies, SI is pleased to present a special workshop for teens and young adults (16 to 25 years old) coordinated with Arthur Lee and Natalia Boumatar.

There is a long history of assembly and the public activation of urban space in the East Village. In this workshop, a collective walk will be organized around the idea of desired experience. How may we reframe our wants not around the singular urban wanderer, but on a collective participation? How do we organize around these desires?

This program will begin with a guided exploration of the archive at Loisaida Inc. lead by Lead Archivist, Maylyn Iglesias, to explore the East Village as it once was.

Next we will embark on a collective walk towards Swiss Institute, stopping at several points of interest while we actively compare and contrast this neighborhood's past and present.

Once we arrive at Swiss Institute, we will have a short break with refreshments before engaging in a collective map making exercise that brings the past and present together. We will provide participants with maps, photos, and written narratives of the East Village and ask them to use their first-hand experiences and second-hand resources to further ideas of collective maintenance and community infrastructure in the creation of a collaged map.`,
    year: 2024,
    dateLabel: "November 24, 2024",
    location: "",
    studio: "Swiss Institute: Energies",
    instructor: null,
    collaborators: "Natalia Boumatar and Maylyn Iglesias",
    imageUrl: `${BASE}images/projects/walking-and-mapping/1.jpg`,
    tags: ["Education", "Pedagogy", "Mapping"],
    featured: false,
  },
  {
    id: 10,
    title: "Teaching at the Saturday Program",
    category: "education",
    description: `Throughout my time as a student at Cooper Union, I taught in the Architecture Program's Saturday Program. Co-instructing with my friends, we collaboratively wrote curricula, full-day class workshops, and material lists for a class of around 40 high school students each winter and spring semester. Every year we would teach a different curriculum, ranging from constructing community centers for community gardens using chipboard to designing sculpted landscapes with clay and plaster to discretized linear basswood models to explore formfinding.`,
    year: 2022,
    dateLabel: "January 2022–April 2025",
    location: "",
    studio: null,
    instructor: null,
    collaborators: "Grace Ballo, Laela Baker, Julian Yang, Helena Ulceda, James Flood Roberts, Jayne Ellen",
    imageUrl: `${BASE}images/projects/teaching-saturday-program/satpro_drawing_1774104740671.jpg`,
    tags: [],
    featured: false,
  },
  {
    id: 11,
    title: "Exquisite Corpse",
    category: "architecture",
    description: `A multistory building designed for Astor Place through the exquisite corpse of programmatic spaces. These spaces include a theater hall, a bathhouse, and a hotel.`,
    year: 2021,
    dateLabel: "Fall 2021",
    location: "",
    studio: null,
    instructor: "Nima Javidi",
    collaborators: null,
    imageUrl: `${BASE}images/projects/exquisite-corpse/1.jpg`,
    tags: [],
    featured: false,
  },
  {
    id: 12,
    title: "Sky, Ground, Corner",
    category: "architecture",
    description: `The studio begins with a precedent analysis of architecture's fundamental elements: sky, ground, corner, or, better known, roof, floor, and wall. Three precedents for each element were studied in pairs then individually created an enclosed space for Freshkills Park.

Sky: Olympic Archery Range by Enric Miralles; studied with Julian Yang
Ground: Rock-Hewn Churches in Lalibela, Ethiopia; studied with Patrick Rearden
Corner: London Bank in Buenos Aires by Clorindo Testa; studied with Jakob Albanese

The final design is a pavilion that cuts and lifts a sloped volumetric mass and precariously stacks it atop rocks, soil, and a concrete beam. The pavilion rests at the transition point in Freshkills between the natural soil and trash mounds. The pavilion's incision reveals the immortal waste that lies beneath the human-made turf.`,
    year: 2022,
    dateLabel: "Spring 2022",
    location: "",
    studio: null,
    instructor: "Michael Young",
    collaborators: null,
    imageUrl: `${BASE}images/projects/sky-ground-corner/2.jpg`,
    tags: [],
    featured: false,
  },
];

/** All projects, ordered by year ascending — matches the old API's default order. */
export function listProjects(): Project[] {
  return [...PROJECTS].sort((a, b) => a.year - b.year);
}

/** Look up a single project by id — matches the old GET /projects/:id behavior. */
export function getProject(id: number): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
