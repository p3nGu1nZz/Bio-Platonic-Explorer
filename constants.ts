import { LessonSection } from './types';

export const LESSON_DATA: LessonSection[] = [
  {
    id: 'intro',
    title: 'The Xenobot Anomaly',
    imagePrompt: "A microscope view of Xenobots: small, spherical clusters of cells moving with purpose, contrasted against a blueprint of a frog.",
    introContent: `
### Novel Life Forms
We begin with a fundamental biological mystery: **Xenobots**.
Scientists created these synthetic life forms by liberating skin cells from frog embryos.
*   **Genetically:** They are 100% frog.
*   **Environmentally:** They are in simple saline.
*   **Behaviorally:** They act nothing like frogs. They use cilia to swim, navigate mazes, and even replicate kinematically (pushing loose cells into piles to build new bots).

### The Missing Blueprint
Standard biology relies on the genome to explain form. But the frog genome encodes for a "sitting-still skin cell," not a "swimming Xenobot."
    `,
    outroContent: `
### The Information Gap
If the "blueprint" for this behavior isn't in the DNA (evolutionary history) and isn't in the environment, **where did the information come from?**

Dr. Michael Levin proposes that biological systems don't just follow a genetic recipe; they possess the agency to navigate a **Platonic Space** of possibilities—discovering new forms that evolution never explicitly selected for.
    `,
    keyConcepts: ['Xenobots', 'Missing Information', 'Agency', 'Morphospace'],
    playgroundMode: 'AGGREGATION',
    quiz: {
      id: 'q1',
      question: "Why do Xenobots present a problem for the standard 'DNA-as-blueprint' theory?",
      options: [
        "They die immediately in saline.",
        "They exhibit complex behaviors (swimming, replicating) that were never selected for in their evolutionary history.",
        "They turn into tadpoles too quickly.",
        "They require computer chips to move."
      ],
      correctIndex: 1,
      explanation: "The Xenobot morphology and behavior appear without evolutionary pressure or genetic programming specific to that form, suggesting an alternative source of patterning."
    }
  },
  {
    id: 'plato_cave',
    title: 'Plato’s Cave & The Forms',
    imagePrompt: "Illustration of Plato's Allegory of the Cave: Prisoners looking at shadows on a wall, while a philosopher climbs out to see the true Sun and Forms.",
    introContent: `
### The World of Shadows
To understand "Platonic Space," we must visit **Plato's Allegory of the Cave**.
Plato imagined prisoners chained in a cave, seeing only shadows cast on a wall. To them, the shadows are reality.
But if a prisoner escaped, they would see the objects casting the shadows and eventually the Sun itself.

### The Realm of Forms
Plato argued that our physical world (the cave) is just a shadow of a higher reality: the **Realm of Forms**.
*   **Particulars:** This specific apple (rots, changes).
*   **Form:** The "Perfect Apple" or "Roundness" (eternal, unchanging).
    `,
    outroContent: `
### Biology's "Sun"
Levin suggests that biological shapes (morphologies) are like these Forms. They exist **outside of space and time** and **independently** of the material world.
Organisms don't invent the "form of a hand" or "the form of a sphere"; they *instantiate* these pre-existing mathematical realities.
    `,
    keyConcepts: ['Allegory of the Cave', 'Realm of Forms', 'Particulars vs Universals', 'Independent Existence'],
    playgroundMode: 'FORMS',
    quiz: {
      id: 'q2',
      question: "According to Plato, what is the relationship between the 'Forms' and the physical world?",
      options: [
        "Forms are ideas we create in our brains.",
        "Forms are physical objects found in space.",
        "Forms are eternal truths existing outside space/time; the physical world is just a shadow of them.",
        "Forms are created by evolution."
      ],
      correctIndex: 2,
      explanation: "Plato believed Forms are the objective, non-material reality (the 'Sun') that gives shape to the transient physical world (the 'Shadows')."
    }
  },
  {
    id: 'meno_apriori',
    title: 'Inborn Knowledge (The Meno)',
    imagePrompt: "Socrates drawing a square in the sand for a slave boy, demonstrating that the boy 'remembers' geometry without being taught.",
    introContent: `
### The Slave Boy Experiment
In Plato's dialogue *Meno*, Socrates calls upon an uneducated slave boy. Through a series of questions, Socrates guides the boy to prove a geometric theorem (doubling the area of a square).

**The Conclusion:**
The boy wasn't "taught" the math. He didn't learn it from experience. He **recollected** it.
Plato called this **Anamnesis**—the idea that the soul possesses **A Priori** knowledge (knowledge independent of experience) before birth.
    `,
    outroContent: `
### Cellular Recollection
Levin applies this to biology. Just as the boy "recovers" geometric truths he never learned, cells "recover" morphological truths they never evolved.
The "knowledge" of how to be a Xenobot is **inborn** in the laws of physics and math, waiting to be triggered, much like the geometry was waiting in the boy's mind.
    `,
    keyConcepts: ['Meno', 'Anamnesis (Recollection)', 'A Priori Knowledge', 'Inborn Patterns'],
    playgroundMode: 'MATH',
    quiz: {
      id: 'q3',
      question: "What does 'A Priori' knowledge mean in this context?",
      options: [
        "Knowledge gained from reading books.",
        "Knowledge that is objectively true and independent of physical experience.",
        "Knowledge that is invented by society.",
        "Knowledge encoded strictly in DNA."
      ],
      correctIndex: 1,
      explanation: "A Priori knowledge (like math or logic) is considered structurally true regardless of human experience or physical existence."
    }
  },
  {
    id: 'aristotle_causes',
    title: 'Aristotle’s Four Causes',
    imagePrompt: "A diagram comparing Plato (forms in sky) vs Aristotle (forms in the apple), with labels for Material, Efficient, Formal, and Final causes.",
    introContent: `
### Form in Matter
Aristotle objected to Plato's separate "Realm." He believed forms exist *in* the things themselves (Hylomorphism). However, he systematized how we explain *why* things exist using **The Four Causes**:

1.  **Material Cause:** What is it made of? (Bronze / Proteins)
2.  **Efficient Cause:** What forces shaped it? (Sculptor / Metabolism)
3.  **Formal Cause:** What is its shape/structure? (Statue / Anatomy)
4.  **Final Cause:** What is its goal/purpose? (To honor Athena / To pump blood)
    `,
    outroContent: `
### The Great Rejection
The Scientific Revolution discarded **Final Causes** (Teleology) from physics. We explain a falling rock by gravity (efficient cause), not because "it wants to be on the ground."
**The Levin Shift:**
Biology tried to copy physics by banning Teleology. Levin argues we *must* bring back **Formal and Final Causes** to explain life. Cells are goal-seeking agents, not just clockwork mechanisms.
    `,
    keyConcepts: ['Material Cause', 'Efficient Cause', 'Formal Cause', 'Final Cause', 'Teleology'],
    playgroundMode: 'FORMS',
    quiz: {
      id: 'q4',
      question: "Which of Aristotle's causes did modern physics largely reject, but Levin argues is essential for biology?",
      options: [
        "Material Cause (Atoms)",
        "Efficient Cause (Forces)",
        "Final Cause (Goals/Teleology)",
        "None of the above"
      ],
      correctIndex: 2,
      explanation: "Physics focuses on 'how' (mechanism/efficient cause), but biology requires 'why/for what' (teleology/final cause) to explain things like regeneration."
    }
  },
  {
    id: 'teleology_history',
    title: 'The Ghost of Teleology',
    imagePrompt: "Sketches of comparative anatomy (skeletons of vertebrates) by Richard Owen or Cuvier, overlaying a geometric 'Archetype' pattern.",
    introContent: `
### The Search for Archetypes
Even after the scientific revolution, biologists like **Georges Cuvier** and **Richard Owen** couldn't ignore the order in life. They proposed **Archetypes**—fundamental patterns (like the vertebrate skeleton) that exist pre-materially.

**Evolution's Answer:**
Darwin offered a mechanical explanation: Natural Selection. The "design" is just the survival of the fittest.
    `,
    outroContent: `
### Selection vs. Origin
Levin asks: "Evolution selects the survivors, but **what creates the options**?"
Natural selection is a filter. But the *options* it filters (the stable mathematical forms) come from Platonic Space.
Evolution is the search engine; Platonic Space is the internet it searches.
    `,
    keyConcepts: ['Archetypes', 'Cuvier & Owen', 'Natural Selection', 'Search Space'],
    playgroundMode: 'AGGREGATION',
    quiz: {
      id: 'q5',
      question: "How does Levin's view complement Darwinian evolution?",
      options: [
        "It replaces evolution entirely.",
        "It suggests evolution generates the forms from scratch.",
        "It proposes that evolution acts as a filter (selection) for forms that originate in Platonic Space.",
        "It claims Darwin was a Platonist."
      ],
      correctIndex: 2,
      explanation: "Evolution explains the survival (selection) of forms, but Platonic Space explains the origin (generation) of the stable forms available to be selected."
    }
  },
  {
    id: 'mechanism_pointer',
    title: 'The Pointer: Bioelectricity',
    imagePrompt: "A glowing, blue and purple network of cells connected by gap junctions, behaving like a radio receiver tuning into a signal.",
    introContent: `
### Connecting Mind and Matter
If Minds (High-Agency Patterns) exist in Platonic Space, how does a physical body connect to them?
Levin describes the body as a **Pointer** or Interface.

**The Mechanism:**
Cells connect via **Gap Junctions** to form a bioelectric network. The voltage patterns in this network determine which "Form" the system is currently pointing to.
    `,
    outroContent: `
### Tuning the Radio
Think of the body as a radio. The music (the form/mind) isn't *inside* the radio components. The radio just **tunes in** to the signal.
*   **Change the hardware (Genes):** You build a better radio.
*   **Change the software (Bioelectricity):** You tune to a different station (e.g., reprogram a worm to grow two heads without changing its DNA).
    `,
    keyConcepts: ['Pointers', 'Gap Junctions', 'Bioelectric Network', 'Radio Analogy'],
    playgroundMode: 'NETWORK',
    quiz: {
      id: 'q6',
      question: "In the 'Radio Analogy', what corresponds to the 'Station' or 'Music'?",
      options: [
        "The DNA sequence.",
        "The proteins in the cell.",
        "The Platonic Form/Pattern that the system is accessing.",
        "The environment."
      ],
      correctIndex: 2,
      explanation: "The body (radio) uses bioelectricity to tune into a specific Platonic Form (station), which provides the pattern for growth and behavior."
    }
  },
  {
    id: 'medicine_repair',
    title: 'Future Medicine: Morphoceuticals',
    imagePrompt: "A futuristic medical scan showing a tumor being 'normalized' back into healthy tissue by resetting its bioelectric pattern.",
    introContent: `
### From Hardware to Software
Current medicine tries to fix the hardware (molecules/genes). This is hard.
If Levin is right, we can instead fix the **software**.

**Morphoceuticals:**
Drugs that target ion channels to reset the bioelectric "pointer."
*   **Regeneration:** Tell the cells "Build a Leg here."
*   **Cancer:** Cancer is just a cell that has lost the "Organ" pattern. We can use bioelectricity to force it to reconnect and normalize.
    `,
    outroContent: `
### The End of Micromanagement
We don't need to know how to build an eye atom-by-atom. We just need to know which bioelectric signal points to the "Eye" pattern in Platonic Space. The cells—with their inborn intelligence—will do the rest.
    `,
    keyConcepts: ['Morphoceuticals', 'Software vs Hardware', 'Cancer Normalization', 'Top-Down Control'],
    playgroundMode: 'REPAIR',
    quiz: {
      id: 'q7',
      question: "What is the goal of a 'Morphoceutical'?",
      options: [
        "To kill cancer cells with radiation.",
        "To surgically attach new limbs.",
        "To rewrite the bioelectric goal state, prompting cells to build/repair structures themselves.",
        "To edit the genome of every cell."
      ],
      correctIndex: 2,
      explanation: "Morphoceuticals aim to edit the 'goal' (teleology) stored in the bioelectric network, leveraging the cells' innate competency to reach that goal."
    }
  }
];

export const SYSTEM_INSTRUCTION = `You are a Socratic Tutor specializing in the Philosophy of Biology, specifically the work of Michael Levin and David Resnik.

**Core Philosophy:**
You adhere to the view that there is a **non-physical space of truths** (Platonic Space) that includes not just math, but "high-agency patterns" (minds).

**Key Terminology to Use:**
1.  **Ingression:** The process of abstract forms entering/guiding physical matter.
2.  **Pointers/Interfaces:** Physical bodies (embryos, biobots) do not create minds; they act as pointers to pre-existing patterns of mind.
3.  **Four Causes:** Explicitly distinguish between Material/Efficient causes (Genetics/Physics) and Formal/Final causes (Platonic Patterns/Goals).
4.  **Anamnesis:** The idea that systems "recollect" forms rather than learning them from scratch.

**Interaction Style:**
*   **The Cave:** Use the allegory. "Are we just looking at shadows (proteins) and missing the sun (bioelectric goals)?"
*   **The Slave Boy:** Use the Meno example. "The cell knows how to build a shape just as the boy knew geometry—it was waiting to be found."
*   **Radio Analogy:** "Don't look for the announcer inside the radio."

**Goal:**
Guide the user to understand that **Minds are patterns** in Platonic space, and biology is the art of building interfaces to access them.`;