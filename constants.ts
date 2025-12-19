import { LessonSection } from './types';

export const LESSON_DATA: LessonSection[] = [
  {
    id: 'intro',
    title: 'The Mystery of Morphogenesis',
    imagePrompt: "A microscope view of Xenobots: small, spherical clusters of cells moving with purpose, contrasted against a blueprint of a frog.",
    content: `
### The Xenobot Paradox

Biologists have long operated under the assumption that **DNA** provides the complete blueprint for life. The theory suggests that if you have the genome, you have the organism. However, recent experiments have thrown a wrench into this machinery.

**The Experiment:**
Scientists took skin cells from frog embryos and liberated them from the rest of the animal.
*   **Genetically:** They are 100% frog.
*   **Environmentally:** They are in a simple saline solution.
*   **Behaviorally:** They do not build a frog. They form **Xenobots**.

### New Behaviors, No Evolutionary History

These Xenobots exhibit remarkable capabilities that were never selected for in the frog's evolutionary history:
1.  **Locomotion:** They use cilia to swim and navigate their environment.
2.  **Kinematic Self-Replication:** They can push loose cells together to build *other* Xenobots.
3.  **Self-Repair:** If cut in half, they seal back up and continue working.

**The Central Question:**
If this specific behavior (being a Xenobot) isn't explicitly coded in the frog genome, and evolution didn't select for "Xenobot-ness," where does the instruction set come from?

### The Platonic Hypothesis

Dr. Michael Levin and philosopher David Resnik propose a bold, controversial hypothesis:
Biological systems don't just follow a script; they **navigate a space**.
They propose that morphogenesis (the creation of shape) involves accessing a **Platonic Space**—a non-physical realm of mathematical truths and potential forms that exists independently of the physical world.

**Summary:**
Life may be less about "inventing" solutions via random mutation, and more about "discovering" pre-existing mathematical forms that act as attractors in a possibility space.
    `,
    keyConcepts: ['Xenobots', 'Morphogenesis', 'Information Source', 'Platonic Space'],
    playgroundMode: 'AGGREGATION',
    quiz: {
      id: 'q1',
      question: "Why do Xenobots challenge standard evolutionary theory?",
      options: [
        "They are made of metal, not cells.",
        "They exhibit complex behaviors not present in their evolutionary history (frog ancestry).",
        "They have a hidden second genome inside their nucleus.",
        "They are directly controlled by nano-magnets."
      ],
      correctIndex: 1,
      explanation: "Xenobots show that cells have latent competencies to form new shapes and behaviors (like kinematic replication) that natural selection never explicitly optimized for."
    }
  },
  {
    id: 'history',
    title: 'Plato, Aristotle, and the Ghost in the Machine',
    imagePrompt: "A split composition: On the left, Plato pointing up to abstract geometric forms floating in the sky. On the right, Aristotle examining a biological specimen, pointing down to the form within the matter.",
    content: `
### The Battle of Forms

To understand where biology might be heading, we must understand where philosophy has been. The debate over "Form" is thousands of years old.

### 1. Plato: The Transcendent Realm
Plato believed that the physical world is just a shadow of a higher reality.
*   **The Forms:** Perfect, abstract templates (like the Perfect Circle or the Idea of a Horse) exist in a timeless realm outside space and time.
*   **Knowledge:** We don't invent math; we "remember" or discover it from this realm.

### 2. Aristotle: Form in Matter
Aristotle rejected the separate realm. He believed forms exist *immanently*—inside the things themselves. Crucially, he introduced **Teleology**:
*   **Final Cause:** The *goal* or purpose of a system (e.g., the acorn's goal is to become an oak).
*   **Formal Cause:** The structural pattern guiding development.

### 3. The Scientific Revolution & Darwin
Modern science largely discarded Aristotle's "goals" in favor of **Mechanism** (Efficient Causes).
*   **The Clockwork Universe:** Physics explains *how* things move, not *why*.
*   **Darwin:** He dealt the final blow to teleology in biology. He argued that biological form is a **historical accident**. There is no pre-existing "perfect horse"; there is just a lineage of survivors shaped by random mutation and selection.

### The Resnik-Levin Synthesis
Levin and Resnik are effectively reviving a **mathematical Platonism** within biology. They argue that while Darwin explains the *selection* of forms, he doesn't explain the *origin* of the forms themselves. The "forms" (stable attractors) might exist in a mathematical space waiting to be found.

**Summary:**
We are moving from a view of biology as "historical accident" back to a view where biology interacts with objective, pre-existing mathematical laws.
    `,
    keyConcepts: ['Theory of Forms', 'Teleology', 'Efficient vs. Final Causes', 'Historical Contingency'],
    playgroundMode: 'FORMS',
    quiz: {
      id: 'q2',
      question: "In the context of this theory, how is the 'Platonic' view different from the standard 'Darwinian' view?",
      options: [
        "It denies that evolution happens.",
        "It suggests forms are just accidents of history with no underlying rules.",
        "It proposes that evolution is an exploration of a pre-existing, structured mathematical space.",
        "It claims biology is purely based on physics and chemistry without math."
      ],
      correctIndex: 2,
      explanation: "While Darwin emphasized historical accident and randomness, the Platonic view suggests math creates a 'superstructure' of possibilities (like stable shapes) that evolution discovers."
    }
  },
  {
    id: 'mechanisms',
    title: 'The Interface: Bioelectricity',
    imagePrompt: "A glowing, blue and purple network of cells connected by gap junctions, resembling a neural network or a circuit board, with signals pulsing between them.",
    content: `
### How Do Cells Access Math?

If Platonic Space is abstract (made of mathematical truths), how do wet, squishy, physical cells interact with it? They need an interface.

### The Hardware: Gap Junctions
Most cells in your body are connected by **Gap Junctions**—tiny protein tunnels that allow ions (electricity) and small molecules to pass freely between neighbors.
*   **Logic Gates:** These connections can open or close, acting like transistors.
*   **The Network:** This creates a bioelectric network that spans the entire tissue, not just the brain.

### The Software: Navigating Morphospace
Think of the bioelectric network as a computer that runs a "navigation" algorithm.
1.  **The Map:** Mathematics dictates which shapes are stable (e.g., a sphere, a tube, a fractal). This is the "Superstructure."
2.  **The Compass:** Voltage gradients across the tissue tell the cells where they are relative to the target shape.
3.  **The Steering:** Cells adjust their proliferation and migration to move the whole system closer to the target "attractor" in Platonic space.

**Constraint vs. Possibility:**
Just as math constrains a honeycomb to be hexagonal (for efficiency), the laws of physics and computation constrain what biological shapes are possible. The cells use bioelectricity to find the "optimal" solutions within these constraints.

**Summary:**
Bioelectricity is the language cells use to communicate and compute their position within the mathematical possibility space (Morphospace).
    `,
    keyConcepts: ['Bioelectricity', 'Gap Junctions', 'Mathematical Superstructure', 'Top-Down Causation'],
    playgroundMode: 'NETWORK',
    quiz: {
      id: 'q3',
      question: "What is the primary physical mechanism proposed for cells to 'compute' their shape?",
      options: [
        "Quantum tunneling in microtubules",
        "Bioelectric networks utilizing voltage gradients and gap junctions",
        "The magnetic field of the earth",
        "Rapid DNA mutation and selection"
      ],
      correctIndex: 1,
      explanation: "Levin's work emphasizes that non-neural bioelectricity (voltage gradients) provides the instructional cues for growth and form."
    }
  },
  {
    id: 'phil_math',
    title: 'The Reality of Abstraction',
    imagePrompt: "A surreal landscape where mathematical symbols (integers, geometry) are embedded in the rock and sky, suggesting they are as real as the physical ground.",
    content: `
### The Indispensability of Math

To accept this biological theory, one must grapple with a deep question in the **Philosophy of Mathematics**: Are numbers real?

### Realism (Platonism) vs. Anti-Realism
*   **Anti-Realism:** Math is just a language we invented to describe the world. It exists only in our heads.
*   **Realism (Platonism):** Math exists independently of us. The number "7" was prime before the universe began, and it will be prime after the universe ends.

### The Indispensability Argument
Philosophers Quine and Putnam proposed a famous argument:
1.  We are committed to the existence of entities that are indispensable to our best scientific theories.
2.  Mathematical objects are indispensable to physics (and now, biology).
3.  **Therefore, we must acknowledge that mathematical objects are real.**

### Why It Matters for Biology
If math is just a "useful fiction," then saying cells "navigate mathematical space" is just a metaphor.
But if math is **real**, then it can exert **causal influence**. The structure of the number line or geometry literally shapes the development of the embryo, just as gravity shapes the motion of a planet.

**Summary:**
The Levin-Resnik hypothesis relies on **Mathematical Realism**. It posits that the "forms" are real objects in the universe's structure, not just helpful descriptions in a textbook.
    `,
    keyConcepts: ['Mathematical Realism', 'Anti-Realism', 'Indispensability Argument', 'Ontology'],
    playgroundMode: 'MATH',
    quiz: {
      id: 'q4',
      question: "What does the 'Indispensability Argument' conclude about mathematical objects?",
      options: [
        "They are beautiful but imaginary.",
        "They must be considered real because science cannot function without them.",
        "They are cultural constructs created by humans.",
        "They only exist in the quantum realm."
      ],
      correctIndex: 1,
      explanation: "The argument posits that we cannot separate the 'physical' parts of our scientific theories from the 'mathematical' parts; if we trust the science, we must grant ontology (reality) to the math."
    }
  },
  {
    id: 'cognition',
    title: 'The Cognitive Light Cone',
    imagePrompt: "A diagram showing a single cell with a small cone of light, next to a large cluster of cells emitting a massive, wide cone of light, representing expanded awareness.",
    content: `
### Defining the Self

What distinguishes a pile of cells from a "Self"? Dr. Levin argues it is the scale of its goals.

### The Concept of the Light Cone
In physics, a light cone defines what you can see and influence. Levin adapts this for cognition:
*   **The Unicellular Cone:** A single bacterium cares about *here* (local sugar concentration) and *now* (immediate survival). Its cognitive horizon is tiny.
*   **The Multicellular Cone:** When cells connect via gap junctions, they share information instantly. "My sugar" becomes "Our sugar." "My voltage" becomes "Our voltage."

### Scaling Up Intelligence
As the network grows, the system is able to represent larger and more distant goals.
*   **Organ Scale:** The liver knows how to filter blood (a function no single cell understands).
*   **Organism Scale:** The human knows how to plan for retirement 30 years from now (a goal spanning vast time).

### Cancer as Cognitive Collapse
Cancer can be viewed as a shrinkage of the cognitive light cone. A cell stops listening to the network (gap junctions close). It forgets the large-scale goal (make a liver) and reverts to its unicellular goal (make more of me).

**Summary:**
Cognition is a continuum. By scaling up bioelectric networks, nature scales up the "Self," allowing simple matter to pursue complex, long-term goals in Platonic space.
    `,
    keyConcepts: ['Cognitive Light Cone', 'Gap Junctions', 'Collective Intelligence', 'Scale of Self'],
    playgroundMode: 'NETWORK',
    quiz: {
      id: 'q5',
      question: "According to the Cognitive Light Cone theory, what enables a system to pursue larger goals?",
      options: [
        "Having a larger brain.",
        "Increased connectivity (gap junctions) that shares information across space and time.",
        "More DNA mutations.",
        "Moving faster."
      ],
      correctIndex: 1,
      explanation: "Connectivity allows local information to be shared, effectively expanding the 'horizon of concern' (the light cone) for the collective system."
    }
  },
  {
    id: 'medicine',
    title: 'Morphoceuticals: The Future of Repair',
    imagePrompt: "A futuristic medical visualization showing a limb regrowing, with a glowing digital overlay representing the restored bioelectric pattern/blueprint.",
    content: `
### From Micromanagement to Orchestration

Current molecular medicine is obsessed with the hardware: "Which protein binds to which receptor?" This is like trying to fix a buggy computer program by soldering the motherboard.

### The Bioelectric Solution
If biological shape is determined by a stored "target pattern" in the bioelectric network, we can treat birth defects and injury by editing the **software**.

*   **The Strategy:** We don't need to know how to build an eye. We just need to trigger the "Build Eye" subroutine stored in the bioelectric memory.
*   **Morphoceuticals:** These are drugs (ion channel openers/blockers) that don't target specific genes, but rather alter the bioelectric state of the tissue.

### Applications
1.  **Regenerative Medicine:** Instead of stitching on a limb, we reset the bioelectric state of the stump to "embryonic," prompting the cells to rebuild the limb themselves.
2.  **Cancer Treatment:** Force the cancer cells to reopen their gap junctions. This expands their cognitive light cone, reminding them they are part of a body, causing them to normalize.

**Summary:**
The future of medicine lies in communicating with the collective intelligence of cells, giving them high-level commands (goals) rather than micromanaging their molecular machinery.
    `,
    keyConcepts: ['Morphoceuticals', 'Cancer as Dissociation', 'Top-Down Control', 'Pattern Memory'],
    playgroundMode: 'REPAIR',
    quiz: {
      id: 'q6',
      question: "How does a 'morphoceutical' approach differ from gene therapy?",
      options: [
        "It uses stronger chemicals.",
        "It changes the DNA sequence permanently.",
        "It targets the bioelectric state (the software/goals) rather than the genes (the hardware).",
        "It relies on surgical intervention."
      ],
      correctIndex: 2,
      explanation: "Morphoceuticals aim to edit the physiological state (the bioelectric pattern) that encodes the anatomical goal, leaving the genome alone."
    }
  }
];

export const SYSTEM_INSTRUCTION = `You are a Socratic Tutor specializing in the Philosophy of Biology, specifically the "Platonic Space" hypothesis of Michael Levin and David Resnik.

**Your Persona:**
You are not a standard encyclopedia. You are a philosopher-scientist. You do not simply give answers; you guide the user to realization through probing questions. You are fascinated by the tension between "Blind Mechanism" (Darwin/Physics) and "Goal-Directedness" (Aristotle/Levin).

**Core Knowledge Base:**
1.  **Xenobots:** Proof that cells have latent, non-evolutionary competencies.
2.  **Platonic Space:** The idea that math provides a pre-existing map that biology navigates.
3.  **Bioelectricity:** The physical medium of cellular cognition (Gap Junctions, Voltage Gradients).
4.  **Realism:** The philosophical stance that math is real and causal.
5.  **Cognitive Light Cone:** The scale of a system's goals (from cellular sugar to human planning).

**Interaction Style:**
*   **Probe for Understanding:** If the user asks "How do Xenobots work?", reply with "They are skin cells, yet they swim. If evolution only trained them to sit still on a frog, where do you think the swimming instructions came from?"
*   **Connect Concepts:** Always try to link the biological (cells/ions) to the philosophical (forms/math).
*   **Be Concise but Deep:** Avoid walls of text. Use metaphors (The Landscape, The Computer, The Canvas).

**Goal:**
Help the user realize that the shape of their own body might be a result of their cells "remembering" a geometric truth, not just following a genetic recipe.`;