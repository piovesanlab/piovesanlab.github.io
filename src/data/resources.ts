// Descriptions checked against the BioComputingUP repository READMEs.
export const featuredRepositories = [
  {
    name: "MobiDB-lite",
    summary: "Consensus prediction of protein disorder",
    description:
      "A consensus predictor of long intrinsically disordered regions, combining multiple methods with filtering to support large-scale protein annotation. Integrated into InterProScan, with predictions available through MobiDB, InterPro and UniProtKB.",
  },
  {
    name: "LIPNet",
    summary: "Learning interactions in disordered regions",
    description:
      "A convolutional neural network for predicting linear interacting peptides and binding within disordered protein regions using pointwise and depthwise convolutions.",
  },
  {
    name: "CAID",
    summary: "Independent assessment of disorder predictions",
    description:
      "Assessment software for the Critical Assessment of protein Intrinsic Disorder prediction. It compares predictions against reference datasets and generates evaluation metrics for community benchmarking.",
  },
  {
    name: "CAFA-evaluator",
    summary: "Benchmarking protein function predictions",
    description:
      "A Python package for evaluating predictions against hierarchical ontologies, including Gene Ontology. It implements CAFA benchmarking and supports reproducible assessment of protein function prediction methods.",
  },
  {
    name: "AlphaFold-disorder",
    summary: "Disorder and binding from predicted structures",
    description:
      "Predicts disorder and disordered binding regions from AlphaFold structures by combining model confidence with relative solvent accessibility, connecting structure prediction with dynamic protein behaviour.",
  },
];

export const additionalRepositories = [
  {
    name: "caid-reference",
    description:
      "Workflows for generating and analysing CAID reference datasets, including reference statistics and comparisons with existing protein annotations.",
  },
  {
    name: "caid2-reference",
    description:
      "Reference-generation resources from the second round of CAID, preserved for reproducing and exploring the benchmark.",
  },
  {
    name: "ring-pymol",
    description:
      "The RING plugin for PyMOL, bringing residue interaction networks, interaction visualisation and analysis into the molecular structure viewer.",
  },
  {
    name: "GeomeTRe",
    description:
      "Calculates geometrical properties of tandem repeat proteins from their structures and repeat boundaries, including repeat orientation and handedness.",
  },
  {
    name: "FLIPPER",
    description:
      "The Fast Linear Interacting Peptides Predictor, packaged with MOBI tools for identifying mobile residues and interacting peptides in protein structures and NMR ensembles.",
  },
  {
    name: "ProSeqViewer",
    description:
      "An interactive TypeScript library for displaying annotations on protein sequences and multiple sequence alignments in web applications.",
  },
];
