/*
 * The Imperial Order's official Battles, for the hand-maintained
 * /io-battles/ page. Compiled in November 2026 from the battle archive pages,
 * the mission files and their debriefs, the Tactical Office history table,
 * the 2003 IRC meeting logs and the Treatise Imperialis (the research notes
 * live outside the repo). Formats list the game versions whose mission files
 * survive in the archive.
 */

export type BattleStatus =
  "released" | "partLost" | "lost" | "unfinished" | "planned";

export type Format = "TIE" | "XvT" | "XWA" | "GB";

export type MissionPart = { label?: string; missions: string[] };

export type Medal = {
  name: string;
  /** Medal artwork from the battle archive (public/legacy-files/…). */
  image?: { src: string; width: number; height: number };
};

export type Battle = {
  /** Anchor id on the page, e.g. "battle-7". */
  id: string;
  /** "VII", "XIX", or "Prologue". */
  number: string;
  title: string;
  creators: string;
  /** Real-world date it was submitted or released, as written in the source. */
  date?: string;
  /** In-story date. */
  timeline: string;
  setting?: string;
  medal?: Medal;
  formats: Format[];
  missionCount?: string;
  parts?: MissionPart[];
  summary: string;
  outcome?: string;
  /** Shown as a caution plate above the outcome (setbacks, inferred outcomes). */
  outcomeNote?: string;
  status: BattleStatus;
  /** Short note on what survives, for lost or partly lost battles. */
  statusNote?: string;
  /** IO Legacy slug of the battle's archive page. */
  archive?: string;
};

const medalArt = (file: string, width: number, height: number) => ({
  src: `/legacy-files/imperialorder.org/archives/battles/${file}`,
  width,
  height,
});

const archive = (page: string) => `imperialorder.org/archives/battles/${page}`;

export const statusInfo: Record<
  BattleStatus,
  { label: string; state: "nominal" | "caution" | "critical" | "offline" }
> = {
  released: { label: "Released", state: "nominal" },
  partLost: { label: "Part II lost", state: "caution" },
  lost: { label: "Files lost", state: "critical" },
  unfinished: { label: "Never finished", state: "caution" },
  planned: { label: "Planned only", state: "offline" },
};

/** The Prologue and every battle that was flown, in order. */
export const campaign: Battle[] = [
  {
    id: "prologue",
    number: "Prologue",
    title: "In the Beginning",
    creators: "Ged Larsen",
    date: "07.01.02",
    timeline: "24 hours after Endor, then 4.5 years later",
    setting: "Ryloth",
    formats: [],
    missionCount: "Story only",
    summary:
      "Grand Admiral Ged Larsen, a Dark Jedi, waits above Ryloth aboard the ISD Furious with the Seventh Fleet. Palpatine had banished him from the Battle of Endor for arguing against the Emperor going in person, which saved his life. Four and a half years later Larsen shows his executive officer, VA Jaycon Dungron, his secret project at Ryloth III: two Super Star Destroyers, the Executor II and the Banshee, paid for with Ryll spice money.",
    outcome: "“The rebirth of the Empire begins here.”",
    status: "released",
    archive: "imperialorder.org/archives/battles",
  },
  {
    id: "battle-1",
    number: "I",
    title: "Battle for Supremacy",
    creators: "Grand Admiral Ged Larsen",
    date: "02/01/97 (revised 07/01/02)",
    timeline: "5 years after Endor",
    medal: {
      name: "The Emperor’s Shield",
      image: medalArt("iobat01.gif", 130, 325),
    },
    formats: ["TIE", "XvT", "XWA"],
    parts: [
      {
        missions: [
          "Patrol and Escort",
          "Seek and Destroy",
          "Inspection of the Ryloth Shipyards",
          "Trap Rebel Task Force",
          "Reprisal Raid",
          "The Banshee Deception",
        ],
      },
    ],
    summary:
      "Larsen unveils the SSD Executor II. Rebel raids are traced to the Daltar system and answered with a reprisal raid. To get the Rebellion out of the IO’s space, the IO stages a deception.",
    outcome:
      "The SSD Banshee is destroyed in battle as a ruse, so the Rebellion believes it was the Executor II with Grand Admiral Larsen aboard, and that Larsen is dead.",
    status: "released",
    archive: archive("bat1.php"),
  },
  {
    id: "battle-2",
    number: "II",
    title: "Operation Build Up",
    creators: "Vice Admiral Lee Eagleye",
    date: "03/01/97",
    timeline: "5 years after Endor",
    setting: "Orus Sector",
    medal: {
      name: "Valor of Elimination",
      image: medalArt("iobat02.gif", 130, 325),
    },
    formats: ["TIE", "XvT", "XWA"],
    missionCount: "6",
    summary:
      "The ISD Lightning under VA Eagleye searches for lost Fleet resources and helps drive the Rebels from the Orus Sector. Larsen looks for a site for a training center where Dark Jedi Master Jorus C’Boath can train a new generation of Dark Jedi.",
    outcome:
      "Fleet resources are recovered, the Rebel presence in Orus is pushed back, and the groundwork is laid for the Dark Jedi Order.",
    status: "released",
    archive: archive("bat2.php"),
  },
  {
    id: "battle-3",
    number: "III",
    title: "The Retaking of Turkana",
    creators: "Grand Admiral Ged Larsen",
    date: "05/01/97",
    timeline: "5 years after Endor",
    setting: "Turkana Sector",
    medal: { name: "The Turkana Crescent" },
    formats: ["TIE", "XvT"],
    parts: [
      {
        missions: [
          "Fly Patrol Around PLT Diablo",
          "Find Pirate’s Base",
          "Destroy Pirate Defenses",
          "Capture and Destroy Pirate Base",
          "Escort Supply Convoy",
          "Battle Group II Arrives",
        ],
      },
    ],
    summary:
      "Kitaar pirates who attacked PLT Diablo are tracked to the Turkana Sector. Their stronghold is destroyed, an X/7 factory is built over Turkana I, and Battle Group II arrives to hold the system against a last pirate counterattack.",
    outcome:
      "Rebels and pirates are driven from Turkana. The Dark Jedi Order is set up on Turkana I, and Master C’Boath begins training students in the Dark Side.",
    status: "released",
    archive: archive("bat3.php"),
  },
  {
    id: "battle-4",
    number: "IV",
    title: "The Rebel Conspiracy",
    creators: "Grand Admiral Ged Larsen",
    date: "06/01/97",
    timeline: "5 years after Endor",
    medal: {
      name: "The Ryloth Cross",
      image: medalArt("iobat04.gif", 130, 325),
    },
    formats: ["TIE", "XvT"],
    parts: [
      {
        missions: [
          "Protect the ISD Lightning",
          "Distress Signal!",
          "Ambush!",
          "Recapture the ISD Osiris",
          "Destroy Rebel Factories",
          "Save the ISD Lightning!",
        ],
      },
    ],
    summary:
      "VA Eagleye takes the Lightning to Bilbringi to answer a secret request from Grand Admiral Thrawn. The Executor II rescues one of the Emperor’s Hands from a disabled frigate, recovers the stranded ISD Osiris, and destroys an uncharted Rebel factory.",
    outcome:
      "Emperor’s Hand Merlyn Gabriel joins the Imperial Order at Thrawn’s request. The Lightning survives a Rebel interception, and Eagleye returns with news of Thrawn’s assassination by his Noghri bodyguard.",
    status: "released",
    archive: archive("bat4.php"),
  },
  {
    id: "battle-5",
    number: "V",
    title: "The Assassin",
    creators: "Admiral Eagleye",
    date: "06/01/97",
    timeline: "5 years after Endor",
    setting: "Honoghr",
    medal: { name: "The Assassin", image: medalArt("iobat05.gif", 130, 325) },
    formats: ["TIE", "XvT"],
    parts: [
      {
        missions: [
          "Preparation",
          "The Search",
          "The Exchange",
          "Charon Gets Ready",
          "Respect",
        ],
      },
    ],
    summary: "Eagleye hunts Thrawn’s assassin, Rukh, in the Honoghr system.",
    outcome: "Rukh is captured and executed for crimes against the Empire.",
    status: "released",
    archive: archive("bat5.php"),
  },
  {
    id: "battle-6",
    number: "VI",
    title: "The Battle of Bilbringi",
    creators: "Grand Admiral Larsen",
    date: "Part I 6.20.97, Part II 8.31.97",
    timeline: "5 years after Endor",
    setting: "Bilbringi",
    medal: {
      name: "The Imperial Pride (one medal for both parts)",
      image: medalArt("iobat06.gif", 130, 325),
    },
    formats: ["TIE", "XvT"],
    parts: [
      {
        label: "Part I",
        missions: [
          "Protect PLT Diablo",
          "Escort Convoy",
          "Fleet Patrol – Ryloth System",
          "Destroy Outer Bilbringi Defenses",
          "Reconnaissance of Main Bilbringi Shipyards",
        ],
      },
      {
        label: "Part II",
        missions: [
          "Eliminate Starfighters",
          "Capture the Shipyards",
          "Shipyard Inspection",
          "Defend Bilbringi",
        ],
      },
    ],
    summary:
      "After Thrawn’s defeat, the Corporate Sector and smugglers have taken Bilbringi’s four Golan II battle stations and platforms. The Fleet resupplies at Ryloth, breaks the outer defenses, scouts the yards for usable capital ships, then takes them.",
    outcome:
      "“You have helped us win our first victory in the Bilbringi System.” The Bilbringi Shipyards are recaptured for the Imperial Order.",
    status: "released",
    archive: archive("bat6a.php"),
  },
  {
    id: "battle-7",
    number: "VII",
    title: "Conquest of the Kuat Drive Yards",
    creators: "Rear Admiral Benjamin Morrish",
    timeline: "5 years after Endor",
    setting: "Kuat",
    medal: {
      name: "Medal of Domination",
      image: medalArt("iobat07.gif", 256, 270),
    },
    formats: ["TIE", "XvT"],
    missionCount: "6",
    summary:
      "Kuat Drive Yards has been in Corporate hands since the Corporates declared independence after Endor, and it is too strong to attack head-on. Imperial Intelligence works through agents, and Battlegroup Protector resupplies at Mallory’s neutral trading platform, where Dark Jedi Master C’Boath quietly tests Mallory’s loyalty. The ageing ISD Emperor’s Thunder captures a Corporate supply convoy. In the final assault, Hunter Squadron’s TIE Defenders hold off the cruisers while all four X/7 factories and the command platform Nexus are captured.",
    outcome:
      "Battlegroup Protector takes the Kuat Drive Yards back from the Rebels and the Corporate Sector Authority. The yards resume building Imperial Star Destroyers for the IO Fleet, and the Tactical Office moves to Kuat.",
    status: "released",
    archive: archive("bat7.php"),
  },
  {
    id: "battle-8",
    number: "VIII",
    title: "Battle of Bespin – Ord Trasi",
    creators: "Rear Admiral Antilles, with Grand Admiral Larsen",
    timeline: "5 years after Endor",
    setting: "Bespin and Ord Trasi",
    medal: { name: "The Star of Trasi" },
    formats: ["TIE"],
    missionCount: "6",
    summary:
      "Battlegroup Malevolent under RA Antilles moves on Bespin for its Tibanna gas, and on the shipyards at Ord Trasi.",
    outcome:
      "Bespin is taken back, and the Ord Trasi shipyards and system are taken for capital ship production. The Logistics Office is given command of both systems.",
    status: "released",
    archive: archive("bat8.php"),
  },
  {
    id: "battle-9",
    number: "IX",
    title: "The Awakening Conspiracy",
    creators:
      "Grand Admiral Ged Larsen (Missions 1–3), Rear Admiral Ilman Krosas (4–6)",
    timeline: "5 years after Endor",
    setting: "Kuat and Kessel",
    medal: { name: "The Stalwart Cross" },
    formats: ["TIE"],
    missionCount: "6",
    summary:
      "A shuttle thief reveals a smuggling ring running glitterstim spice to Kuat Drive Yards workers. VA K’hmer Augustus traces the spice through a supply convoy to a hidden depot, which the ISDs Belligerent and Eradicator and the INT Nemesis destroy. The trail leads to Kessel.",
    outcome:
      "The smuggling ring is broken, and the IO occupies the Kessel system, using the planet as a shield from the Maw.",
    status: "released",
    archive: archive("bat9.php"),
  },
  {
    id: "battle-10",
    number: "X",
    title: "The Mid-Core Campaign",
    creators: "Grand Admiral Ged Larsen",
    timeline: "5 years after Endor",
    setting: "Atrivis Sector",
    medal: { name: "The Valor of Heroics" },
    formats: ["TIE", "XvT"],
    parts: [
      {
        missions: [
          "Fleet Preparations",
          "Occupy Kessel System",
          "Meeting in Generis System",
          "Ambush in the Fest System",
          "Capture of Mantooine",
        ],
      },
    ],
    summary:
      "The Command Fleet gathers at Ord Trasi, relieves the Battle IX ships at Kessel, makes contact with Imperial holdouts in Generis and Fest, ambushes the Fest Rebel group “the Liberators”, and raids Mantooine.",
    outcome:
      "The IO pushes into the Mid-Core and captures the Atrivis Sector. Fest, Generis and Mantooine come under Imperial command, and the Rebel craft at Mantooine are captured for later use.",
    status: "released",
    archive: archive("bat10.php"),
  },
  {
    id: "battle-11",
    number: "XI",
    title: "The Revolt at Ord Mantell",
    creators:
      "Major General Drifter (named in the mission files; the Tactical Office table credits Grand Admiral Larsen)",
    date: "3.17.98",
    timeline: "6 years after Endor",
    setting: "Ord Mantell",
    medal: { name: "The Mantellian Honor" },
    formats: ["TIE"],
    parts: [
      {
        missions: [
          "The Revolt Begins",
          "Starfighter Decimation",
          "Destroy and Disable",
          "Capture the Platform",
          "End Game",
        ],
      },
    ],
    summary:
      "Rebel insurgents hold a platform over Ord Mantell. Imperial fighters wipe out its old Z-95 and R-41 defenses, its corvettes and strike cruisers, then capture it. The Rebel leader, allowed to escape, is tracked to the luxury liner Neferious.",
    outcome:
      "The uprising is put down, Rebel influence is driven out of the system, and the Empire takes back control.",
    status: "released",
    archive: archive("bat11.php"),
  },
  {
    id: "battle-12",
    number: "XII",
    title: "The Fall of Kashyyyk",
    creators: "Grand Admiral Larsen and Rear Admiral Flare",
    date: "4.3.98",
    timeline: "6 years after Endor",
    setting: "Kashyyyk, Yaga Minor, Tsoss Beacon",
    medal: {
      name: "The Heart of Darkness",
      image: medalArt("iobat12.gif", 135, 325),
    },
    formats: ["TIE"],
    parts: [
      {
        missions: [
          "Return to Kashyyyk",
          "Defend Covert Operation",
          "Evacuate Credit Convoy",
          "Evacuate System Personnel",
          "Arrival at Yaga Minor",
          "Arrival at Tsoss Beacon",
          "The Betrayal",
        ],
      },
    ],
    summary:
      "Rebels strike the Ubiqtorate base at Kashyyyk and the planet rebels. The IO evacuates to Yaga Minor, and Intelligence releases a biological agent that destroys Kashyyyk’s ecosystem. Admiral Daala calls a summit of Imperial leaders at Tsoss Beacon, and VA Augustus goes in Larsen’s place.",
    outcomeNote: "A bitter victory",
    outcome:
      "The evacuation succeeds and Kashyyyk is made useless to the Rebels. But Daala gasses the assembled warlords and flees, and VA Augustus is among the dead. “The Empire is in mourning today.”",
    status: "released",
    archive: archive("bat12.php"),
  },
  {
    id: "battle-13",
    number: "XIII",
    title: "The Conquest of Abrion",
    creators: "Lieutenant General Kamin",
    date: "5.11.98",
    timeline: "6 years after Endor",
    setting: "Abrion Sector",
    medal: {
      name: "The Abrion Cluster",
      image: medalArt("iobat13.gif", 62, 191),
    },
    formats: ["TIE"],
    parts: [
      {
        missions: [
          "Waiting for Reinforcements",
          "Arrival at Churba",
          "New Starfighters",
          "Capture of Rishi",
          "Arrival at Ukio",
          "Ukio Falls",
        ],
      },
    ],
    summary:
      "The Fleet waits for reinforcements, then moves through the Abrion sector one system at a time: Churba, Rishi and finally Ukio.",
    outcome:
      "The Abrion sector falls to the IO, including Churba, Rishi and Ukio. Ukio matters most: it is one of the galaxy’s top food producers.",
    status: "released",
    archive: archive("bat13.php"),
  },
  {
    id: "battle-14",
    number: "XIV",
    title: "A Tremor in the Force",
    creators: "Grand Admiral Larsen",
    timeline: "6 years after Endor",
    setting: "Sluis Sector",
    medal: {
      name: "Battle 14 Medal (both parts)",
      image: medalArt("iobat14.gif", 135, 405),
    },
    formats: ["TIE"],
    parts: [
      {
        label: "Part I",
        missions: [
          "Capture Escaping Corvette",
          "Cargo Transfer at Praesitlyn",
          "Ambush at Bpfassh Asteroid Belt",
          "A Tremor in the Force",
          "Eliminate Korriban Resistance",
        ],
      },
      {
        label: "Part II: Battle for Sluis Sector",
        missions: [
          "Capture of Korriban Station",
          "Final Preparations",
          "Ambush at Dagobah",
          "Deception at Tibro",
          "Preliminary Raid on Sluis Van",
          "The Capture of Sluis Van",
        ],
      },
    ],
    summary:
      "Captured Rebel spies lead to Praesitlyn, where the IO takes Mara Jade. Information drawn from her sets a trap at Bpfassh that captures Luke Skywalker. Larsen and the Dark Jedi High Council take him to Korriban to try to turn him in the Jedi tombs, while decoys draw Rebel rescue attempts away. Captured Rebel craft are used to fake Rebel attacks and win over Tibro.",
    outcome:
      "“The Imperial Order has captured the Sluis Van yards and the system. This is a great blow to rebel starfighter production.” Skywalker and Mara Jade are taken, a band of Jedi is captured at Korriban, and Tibro joins the Empire.",
    status: "released",
    archive: archive("bat14a.php"),
  },
  {
    id: "battle-15",
    number: "XV",
    title: "Rebel Threat",
    creators: "Grand Admiral Larsen",
    timeline: "6 years after Endor",
    setting: "Orus Sector",
    formats: ["TIE"],
    parts: [
      {
        missions: [
          "Investigate Distress Call",
          "Recon Rebel Convoy",
          "Attack Rebel Convoy",
          "Domination of Berchest Space",
          "Pursuit of Rebel Cruiser",
          "Board and Detain",
        ],
      },
    ],
    summary:
      "A rescued trader at Chazwa tips the IO off to a Rebel convoy bound for Berchest. The Command Fleet destroys it and captures its commanders and a computer core, then takes Berchest, helps the Trandoshans, and springs a trap at Poderis.",
    outcome:
      "Berchest’s rulers join the Empire. “The rebels now know that the Orus Sector is ours.” The fleeing Rebels are boarded and detained at Poderis for interrogation.",
    status: "released",
    archive: archive("bat15.php"),
  },
  {
    id: "battle-16",
    number: "XVI",
    title: "The Night Fall",
    creators: "Grand Admiral Larsen",
    timeline: "6 years after Endor",
    setting: "Quelli Sector, Dathomir",
    medal: {
      name: "The Quelli Order (Part I) · The Dathomir Vestige (Part II)",
      image: medalArt("bat16b.gif", 135, 325),
    },
    formats: ["TIE"],
    parts: [
      {
        label: "Part I: The Quelli Sector",
        missions: [
          "A Message is Received",
          "Ambushed at Amorris",
          "Escape from Amorris",
        ],
      },
      {
        label: "Part II: Nightsisters at Dathomir",
        missions: [
          "Scout Report at Rafa V",
          "Break up Rebel Column",
          "Rescue and Capture at Dathomir",
        ],
      },
    ],
    summary:
      "A Nightsister messenger reaches VA Gavlinne aboard the ISD Dragon: the Rebels, working with the Cavrilhu Pirates, are moving to take the Quelli Sector, starting with Dathomir. A task force fights its way out of a pirate interdiction at Amorris, then returns to break the Rebel supply column and assault Dathomir.",
    outcome:
      "“Our battle in the Dathomir System has been victorious!” Dathomir is taken for the Empire. Admiral Gavlinne learns she has ties to the Nightsisters, who ask her to lead them, and the IO and the Nightsisters become allies.",
    status: "released",
    archive: archive("bat16a.php"),
  },
  {
    id: "battle-17",
    number: "XVII",
    title: "Operation Strike Fear",
    creators: "Grand Admiral Larsen",
    timeline: "6 years after Endor",
    setting: "Bothawui, Sesswenna Sector",
    medal: {
      name: "The Imperial Corusca",
      image: medalArt("bat17.gif", 135, 325),
    },
    formats: ["TIE"],
    parts: [
      {
        label: "Parts I & II",
        missions: [
          "The Gathering",
          "Hit and Fade on Kothlis",
          "Raid on Bothan Starfighter Base",
          "Attack on Coruscant Outlier Facility",
          "Attack Corusca II Starfighter Base",
          "Protect Imperial Forces",
          "The Final Assault",
        ],
      },
    ],
    summary:
      "Larsen calls eight Star Destroyers to the Executor II for a terror campaign: hit-and-fade raids on Kothlis and Bothawui’s starfighter base, then strikes on a Coruscant outlier facility and the Corusca II starfighter base, ending in an assault on a heavily guarded sector where a senior Rebel leader is to be captured.",
    outcomeNote:
      "No debrief survives; outcome read from the mission objectives",
    outcome:
      "Rebel starfighter production at Bothawui and Corusca II is wrecked, and the IO’s final plan against the Coruscant region goes ahead.",
    status: "released",
    archive: archive("bat17.php"),
  },
  {
    id: "battle-18",
    number: "XVIII",
    title: "Dissident Aggressors",
    creators: "Grand Admiral Larsen",
    timeline: "6 years after Endor",
    setting: "Bilbringi, Wistril, Kuat",
    medal: { name: "The Star of Kuat", image: medalArt("bat18.gif", 130, 325) },
    formats: ["TIE"],
    parts: [
      {
        missions: [
          "Rendezvous at Bilbringi",
          "Convoy Raid at Wistril",
          "Awaiting the Arrival of the Liberator",
          "Supply Line Arrival at Kuat Drive Yards",
          "Defense of Kuat",
        ],
      },
    ],
    summary:
      "A captured bounty hunter and two Rogue Squadron X-Wings hint at a plot. The IO routs a convoy at Wistril while waiting for the new VSB Liberator.",
    outcomeNote: "An Imperial setback, even when every mission is won",
    outcome:
      "The Rebels hit Bilbringi and destroy two new Star Destroyers, and the warning courier reaches Kuat too late: “The Rebels have managed to destroy our shipyard progress for the past two months!” The gains are Wistril’s goodwill and the VSB Liberator entering service.",
    status: "released",
    archive: archive("bat18.php"),
  },
  {
    id: "battle-19",
    number: "XIX",
    title: "Pride of the Dark Side",
    creators: "Part I by Admiral Drifter, Part II by Admiral Arakano",
    timeline: "6 years after Endor",
    setting: "Auril Sector, Onderon",
    medal: { name: "The Dark Potency", image: medalArt("bat19.gif", 130, 325) },
    formats: ["TIE"],
    parts: [
      {
        label: "Part I",
        missions: [
          "Systems Patrol",
          "Personnel Transfer",
          "Recon",
          "Starfighter Suppression",
          "End Game (The Dark Side Gambit)",
        ],
      },
      { label: "Part II (5 missions, lost)", missions: [] },
    ],
    summary:
      "Survivors from the ISD Protector bring word that High Priest of the Krath Morrish was killed in a lightsaber duel with Luke Skywalker. The Dark Jedi High Council meets aboard the Arrowhead, beats off a Rebel diversion, then strikes Onderon.",
    outcome:
      "“You turned the tide of the battle and gained us a great victory.” Rebels on an X/7 factory station blow it up, killing many CompForce troops, and the remaining platforms surrender. The Dark Jedi Order spreads to Adega, Ilum, Ossus and Onderon.",
    status: "partLost",
    statusNote:
      "Part I survives. Part II was listed on the TIE download page, but its file was never archived anywhere.",
    archive: archive("bat19.php"),
  },
  {
    id: "battle-20",
    number: "XX",
    title: "The Loronar Deception",
    creators: "Grand Admiral Larsen",
    timeline: "7 years after Endor",
    setting: "Yaga Minor, Loronar",
    medal: { name: "The Steel Duplicity" },
    formats: ["TIE", "XvT"],
    parts: [
      {
        missions: [
          "Discovery at Yaga Minor",
          "Investigation of Loronar Outpost",
          "Capture the Loronar Outpost",
          "Intercept Convoy at Outpost Ballard",
          "Rescue Attempt",
          "Defeat the Loronar Traitors",
        ],
      },
    ],
    summary:
      "Pirate raids on IO cargo lead back to a rogue faction of the Loronar Corporation. The IO captures their outpost and a Strike Cruiser, but a rescue of the captured MG Nova, COL Sterling and CM Speedy fails.",
    outcome:
      "“You have helped the Imperial Order defeat this rogue faction of the Loronar Corporation.” The recovered data core may lead to MG Nova’s team, and the IO moves to bring corporations under Imperial rule.",
    status: "released",
    archive: archive("bat20.php"),
  },
  {
    id: "battle-21",
    number: "XXI",
    title: "Rebel Feint",
    creators:
      "General Arcturus Kiner (Missions 1–3), Grand Admiral Larsen (4–7)",
    timeline: "7 years after Endor",
    setting: "Rishi, Kessel",
    medal: { name: "The Iron Will", image: medalArt("bat21.jpg", 130, 325) },
    formats: ["TIE", "XvT"],
    parts: [
      {
        label: "Parts I & II",
        missions: [
          "Convoy Inspection in Rishi System",
          "Return of the Protector",
          "Reinforcements Arrive",
          "The Recapture of the Protector",
          "Kessel Alert!",
          "Prison Break",
          "Kessel Standoff",
        ],
      },
    ],
    summary:
      "During a convoy inspection at Rishi, the ISD Protector, captured by the Rebels months earlier, appears flying Rebel colours. Task Force Crusader arrives, and the Rebels open a second front with a ground assault and prison break on Kessel.",
    outcome:
      "The Protector is recaptured and sent to Sluis Van for refitting. The Rebel invasion of Kessel is driven off and several freed prisoners are retaken, though some senior Rebel commanders and smuggler leaders escape.",
    status: "released",
    archive: archive("bat21.php"),
  },
  {
    id: "battle-22",
    number: "XXII",
    title: "The Nightmare Cloak",
    creators:
      "Grand Admiral Larsen (Mission 1), Rear Admiral Spyguy (2–3), Fleet Admiral Drifter (4–6)",
    timeline: "7 years after Endor",
    setting: "Bilbringi, Kuat, Mon Calamari",
    formats: ["TIE", "XvT"],
    parts: [
      {
        missions: [
          "Departure from Bilbringi",
          "Arrival at Kuat Drive Yards",
          "An Impressive Demonstration",
          "The Nightmare Cloak",
          "Navbuoy Deployment",
          "The Phantom Cloak",
        ],
      },
    ],
    summary:
      "FA Drifter takes the VSB Liberator to Kuat, where a spy ring trying to pass on the plans is caught. The INT Lock tests a cloaking device, and with Larsen’s approval the cloaked Interdictor Claw slips into Mon Calamari space.",
    outcome:
      "“This section of the Mon Cal Yards have been completely destroyed with minimal losses on our part.” Four Rebel ships are captured, the cloak is proven in combat, and the build-up for the Coruscant campaign begins.",
    status: "released",
    archive: archive("bat22.php"),
  },
  {
    id: "battle-23",
    number: "XXIII",
    title: "The Discovery",
    creators: "Grand Admiral Larsen",
    timeline: "7 years after Endor",
    setting: "Farlax Sector",
    formats: ["TIE", "XvT"],
    parts: [
      {
        missions: [
          "Investigation of the Black Sword Command",
          "Escort Technical Crew",
          "Pirate Attack!",
          "Rendezvous with the M/CRV Fondor",
          "Final System Scan",
        ],
      },
    ],
    summary:
      "The ISD Scimitar races the Rebels to find the lost Black Sword Command fleet. On the way it fights pirates and finds the M/CRV Fondor adrift with no crew.",
    outcome:
      "“We have located a ship from the Black Sword Command and they have agreed to provide us with information regarding the rest of the Fleet.”",
    status: "released",
    archive: archive("bat23.php"),
  },
  {
    id: "battle-24",
    number: "XXIV",
    title: "The Betrayal",
    creators: "Grand Admiral Larsen",
    timeline: "7 years after Endor",
    setting: "Farlax Sector, Koornacht Cluster",
    medal: {
      name: "Cross of the Multitude",
      image: medalArt("bat24.gif", 130, 325),
    },
    formats: ["TIE", "XvT"],
    parts: [
      {
        missions: [
          "Meeting with the Yevetha",
          "Recon of Yevethan Shipyards",
          "Interdiction and Capture of Han Solo",
          "Yevethan Betrayal",
          "Battle at N’zoth",
        ],
      },
    ],
    summary:
      "The IO meets the Yevetha and finds they hold the Black Sword Command’s yards. Solo’s shuttle is disabled, but the Yevetha take him, double-crossing the IO. The IO strikes back, then hits N’zoth while the Rebel fleet attacks it.",
    outcome:
      "The captive Black Sword Command officers seize their Star Destroyers from the Yevetha and hand them over to the Imperial Order. “Although the Rebels managed to escape, the Yevethan threat has been eliminated.”",
    status: "released",
    archive: archive("bat24.php"),
  },
  {
    id: "battle-25",
    number: "XXV",
    title: "Rebirth of the Empire",
    creators: "Grand Admiral Larsen and Fleet Admiral Drifter",
    date: "Before early 2001",
    timeline: "8 years after Endor",
    setting: "Ruan, Alsakan, Metellos, Foerost, Thokos, Tanjay, Coruscant",
    medal: {
      name: "Honor of the Empire",
      image: medalArt("bat25.jpg", 130, 325),
    },
    formats: [],
    missionCount: "8",
    summary:
      "The Coruscant Campaign: the IO fights its way through the Core to take back the Imperial capital. It was flown before early 2001; the Treatise Imperialis of that time opens “We have been quiet now for much too long, since we took back Coruscant.”",
    outcomeNote: "Outcome inferred from Battle XXVI",
    outcome:
      "Coruscant is retaken. Battle XXVI opens with GA Drifter telling Emperor Larsen that “the Coruscant system is now completely secure”. This is where Larsen first appears as Emperor.",
    status: "lost",
    statusNote:
      "No mission files survive in any format. They were never captured by the Wayback Machine and are gone from every server.",
    archive: archive("bat25.php"),
  },
  {
    id: "battle-26",
    number: "XXVI",
    title: "The Battle of Khomm",
    creators: "Emperor Larsen",
    date: "TIE 01.13.03, Galactic Battlegrounds 02.10.03, XvT 02.20.03",
    timeline: "8 years after Endor",
    setting: "Khomm, Farfin Sector",
    medal: { name: "Battle 26 Medal" },
    formats: ["TIE", "XvT", "XWA", "GB"],
    parts: [
      {
        missions: [
          "Victor Squadron Training Day",
          "Arrival at Khomm",
          "Meeting with the OverConsul",
          "Recapture Khomm Station",
          "Secure Khomm Space",
        ],
      },
    ],
    summary:
      "To crew new capital ships after the Coruscant campaign, GA Drifter proposes taking the neutral cloning world Khomm. RA Desak’s frigates deliver the Emperor’s offer: protection in return for shared use of the cloning facilities. The Rebels are courting Khomm too, and seize Khomm Station with Desak and the OverConsul aboard. Victor Squadron disables and retakes the station before the ISD Crusader arrives to finish the Rebel task force. It was also played as a two-mission Galactic Battlegrounds scenario, in Jedi Knight network play and in role-play sessions.",
    outcome:
      "“They have wholeheartedly placed their allegiance in the Empire and have turned full control of their facilities over to us… the first batch of clones will be ready within sixty standard days.” Victor Squadron is decorated.",
    status: "released",
    archive: archive("bat26.php"),
  },
  {
    id: "battle-28",
    number: "XXVIII",
    title: "The Rebel Blockade",
    creators: "Grand Admiral Wulfman",
    date: "July–September 2001",
    timeline: "8 years after Endor",
    setting: "Sesswenna Sector: Coruscant, Yaga Minor, Sluis Van",
    medal: { name: "Battle Medal 28" },
    formats: ["XWA"],
    parts: [
      {
        missions: [
          "Attack on Sluis Van",
          "First Day in Sesswenna Sector",
          "Find the Weak Spot",
          "Meeting Point",
          "Battle of Coruscant",
        ],
      },
    ],
    summary:
      "Flown as a summer-long Fleet Operation, with missions released in the Treatise Imperialis. Rebel raids hit Sluis Van while two Rebel fleets blockade the Sesswenna Sector ahead of an assault on Coruscant. Scouts from the ISD Malevolent find a weak point, the Executor II leads the breakthrough, and the Coruscant Defence Fleet fights for the capital.",
    outcome:
      "“The Rebel Fleets were destroyed or withdrew from Sesswenna Sector. Even though we lost most of our new ships, the good news is that the majority of the Coruscant Defence Fleet survived.” High-ranking Rebels are captured aboard the ISD Arrowhead.",
    status: "released",
    archive: archive("bat28.php"),
  },
];

/** Battles that were announced or planned but never flown. */
export const unflown: Battle[] = [
  {
    id: "battle-27",
    number: "XXVII",
    title: "The Fall of the Atrivis Sector",
    creators:
      "Emperor Larsen, with MG Ty1 building the Galactic Battlegrounds levels",
    date: "In development 2003",
    timeline: "About three months after Battle XXV",
    setting: "Atrivis Sector",
    formats: [],
    missionCount: "5 planned",
    summary:
      "“A retrospective battle”: “the Rebels stage a bold attack into the Atrivis sector, which held several communications and research stations of ours.” The IO had taken Atrivis in Battle X, and the title suggests it was meant to be an Imperial loss. The weekly meeting logs follow it slipping: due April 1, 2003, then August 10. By the autumn 3 of its 5 missions were built for TIE, XvT and XWA. It was still listed under “Future Battle Plans” in 2005.",
    status: "unfinished",
    archive: archive("bat27.php"),
  },
  {
    id: "battle-29",
    number: "XXIX",
    title: "Death of the Liberator",
    creators: "Grand Admiral Wulfman",
    timeline: "8 years after Endor",
    formats: [],
    summary:
      "Only a title survives, listed under “Future Battle Plans” from 2003 to 2005. Going by the name, it would have been the loss of the VSB Liberator, which entered service in Battle XVIII and was FA Drifter’s flagship in Battle XXII.",
    status: "planned",
    archive: archive("bat29.php"),
  },
];

/** The Eclipse of the Force campaign and the open slots after it. */
export const eclipse = {
  summary:
    "By 2003 the War Room listed Battles XXX–XXXII as the Eclipse of the Force campaign. Emperor Larsen wrote the first two parts as short stories for Treatise Imperialis 49, but the story files were never archived and are gone from every server. No missions were built.",
  battles: [
    {
      number: "XXX",
      title: "Eclipse of the Force: Leviathan Rising",
      note: "Story by Emperor Larsen in TI 49 (lost)",
      timeline: "9 years after Endor",
      archive: archive("bat30.php"),
    },
    {
      number: "XXXI",
      title: "Eclipse of the Force: Revenge at Tolbuken",
      note: "Story by Emperor Larsen in TI 49 (lost)",
      timeline: "9 years after Endor",
      archive: archive("bat31.php"),
    },
    {
      number: "XXXII",
      title: "Operation Mechanic",
      note: "Title only",
      timeline: "10 years after Endor",
      archive: archive("bat32.php"),
    },
    {
      number: "XXXIII–XXXV",
      title: "To be announced",
      note: "Open slots",
      timeline: "11 years after Endor",
      archive: archive("bat33.php"),
    },
  ],
};

/** Old download and record pages kept in IO Legacy. */
export const legacyLinks = [
  {
    slug: "imperialorder.org/archives/battles",
    label: "Battle Archives",
    note: "The 2004–05 archive, with a page for every battle",
  },
  {
    slug: "imperialorder.org/tactical/officialbat/tie/iob_tie.htm",
    label: "TIE Fighter downloads",
    note: "The Tactical Office’s official battle page for TIE",
  },
  {
    slug: "imperialorder.org/tactical/officialbat/xvt/iob_xvt.htm",
    label: "X-Wing vs. TIE Fighter downloads",
    note: "The same for XvT",
  },
  {
    slug: "imperialorder.org/tactical/officialbat/xwa/iob_xwa.htm",
    label: "X-Wing Alliance downloads",
    note: "The same for XWA",
  },
  {
    slug: "tac.tcm-services.net/history.html",
    label: "Tactical Office battle table",
    note: "Every battle with its creators and mission counts",
  },
  {
    slug: "imperialorder.org/warroom/26.php",
    label: "Battle XXVI battle board",
    note: "Scores from the War Room",
  },
  {
    slug: "virulent.de/tactical/mb.html",
    label: "Member battles",
    note: "Unofficial battles built by members",
  },
];
