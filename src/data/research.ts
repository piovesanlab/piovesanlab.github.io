export const pillars = [
  {
    id: "dynamic-states",
    title: "Protein disorder and interactions",
    question:
      "How does a protein sequence encode an ensemble of functional states?",
    description:
      "We investigate intrinsically disordered regions, conditional folding, conformational heterogeneity and interaction-dependent structural transitions. Our goal is to understand how protein dynamics contributes to regulation and function.",
    tags: "Disorder · Ensembles · Interactions",
    questions: [
      "Which sequence features govern the balance between disorder and conditional folding?",
      "How do interactions and cellular context reshape functional protein states?",
    ],
  },
  {
    id: "evidence",
    title: "Protein data and prediction assessment",
    question: "How do we know what computational models have actually learned?",
    description:
      "We develop approaches for integrating heterogeneous experimental evidence, building high-quality biological datasets and critically assessing predictive methods. Community resources, standards and benchmarking through CAID and CAFA are central to this work.",
    tags: "Experimental evidence · Standards · Benchmarking",
    questions: [
      "How can heterogeneous experiments be integrated without losing their biological context?",
      "Which benchmarks distinguish biological understanding from dataset bias?",
    ],
  },
  {
    id: "disease",
    title: "Sequence variation and disease",
    question: "How do changes in sequence alter protein behaviour?",
    description:
      "Cancer is a major focus of my research. I investigate how sequence variation and intrinsically disordered regions alter protein states, interactions and function in cancer, with particular interest in childhood malignancies and leukemia. I use machine learning and large-scale protein data to study these disease-associated changes.",
    tags: "Machine learning · Sequence variation · Disease",
    questions: [
      "When does a sequence variant perturb dynamic protein states enough to change function?",
    ],
  },
] as const;
