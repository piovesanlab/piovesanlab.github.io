export const databaseResources = [
  {
    id: "mobidb",
    name: "MobiDB",
    description:
      "A community database bringing together experimental annotations, predictions and information about intrinsically disordered proteins and their dynamic states.",
    links: [
      { label: "Open MobiDB", href: "https://mobidb.org/", type: "website" },
      { label: "2027 paper", href: "https://doi.org/10.1093/nar/gkag1204", type: "publication" },
    ],
  },
  {
    id: "phytotypedb",
    name: "PhytoTypeDB",
    previous: true,
    description:
      "A database of plant protein variability across cultivars, bringing together sequence variation, structural features and functional annotations.",
    roleNote: "A previous database contribution; I am no longer involved in its maintenance.",
    links: [
      { label: "Open PhytoTypeDB", href: "http://phytotypedb.bio.unipd.it/", type: "website" },
      { label: "PhytoTypeDB paper", href: "https://doi.org/10.1093/database/bay125", type: "publication" },
    ],
  },
  {
    id: "ped",
    name: "Protein Ensemble Database (PED)",
    previous: true,
    description:
      "An open repository of experimentally derived and computationally predicted structural ensembles for intrinsically disordered proteins and regions.",
    roleNote: "I have contributed to PED, but I am no longer a maintainer.",
    links: [
      { label: "Open PED", href: "https://proteinensemble.org/", type: "website" },
      { label: "2021 PED paper", href: "https://doi.org/10.1002/cpz1.192", type: "publication" },
    ],
  },
  {
    id: "repeatsdb",
    name: "RepeatsDB",
    previous: true,
    description: "A database of annotated tandem-repeat protein structures, with curated classifications and predicted annotations.",
    roleNote: "I contributed to this resource previously and am no longer a maintainer.",
    links: [
      { label: "Open RepeatsDB", href: "https://repeatsdb.org/", type: "website" },
      { label: "RepeatsDB 2021 paper", href: "https://doi.org/10.1093/nar/gkaa1097", type: "publication" },
    ],
  },
  {
    id: "vhldb",
    name: "VHLdb",
    previous: true,
    description: "A database of von Hippel–Lindau protein interactors and mutation effects.",
    roleNote: "I contributed to this resource previously and am no longer a maintainer.",
    links: [
      { label: "Open VHLdb", href: "http://vhldb.bio.unipd.it/", type: "website" },
      { label: "VHLdb paper", href: "https://doi.org/10.1038/srep31128", type: "publication" },
    ],
  },
  {
    id: "disprot",
    name: "DisProt",
    previous: true,
    description:
      "An expert-curated database of experimentally supported intrinsic disorder and its structural and functional roles.",
    roleNote: "I have contributed to DisProt, but I am no longer a maintainer.",
    links: [
      { label: "Open DisProt", href: "https://disprot.org/", type: "website" },
      { label: "2026 paper", href: "https://doi.org/10.1093/nar/gkaf1175", type: "publication" },
    ],
  },
  {
    id: "apicuron",
    name: "APICURON",
    previous: true,
    description: "A platform for documenting and recognizing biocuration work across community databases.",
    roleNote: "A previous collaboration.",
    links: [
      { label: "Open APICURON", href: "https://apicuron.org/", type: "website" },
      { label: "APICURON paper", href: "https://doi.org/10.1093/database/baab019", type: "publication" },
    ],
  },
];

export const benchmarkResources = [
  {
    id: "caid",
    name: "CAID",
    description:
      "I maintain the CAID website for the benchmark and challenge. The separate CAID Prediction Portal lets researchers explore prediction methods and submit sequences. CAID assessment is synchronized with CASP.",
    links: [
      { label: "CAID website", href: "https://caid.idpcentral.org/", type: "website" },
      { label: "CAID Prediction Portal", href: "https://caid.idpcentral.org/portal", type: "website" },
      { label: "Challenge", href: "https://caid.idpcentral.org/challenge", type: "website" },
      { label: "Assessment software", href: "https://github.com/BioComputingUP/CAID", type: "github" },
      { label: "CAID reference data", href: "https://github.com/BioComputingUP/caid-reference", type: "github" },
      { label: "CAID 2 reference data", href: "https://github.com/BioComputingUP/caid2-reference", type: "github" },
      { label: "CAID 3 paper", href: "https://doi.org/10.1002/prot.70045", type: "publication" },
    ],
  },
  {
    id: "cafa",
    name: "CAFA",
    description:
      "The Critical Assessment of protein Function Annotation evaluates computational function predictions against later experimental annotations. The challenge also engages the machine-learning community through Kaggle.",
    links: [
      { label: "CAFA website", href: "https://biofunctionprediction.org/cafa/", type: "website" },
      { label: "CAFA-evaluator", href: "https://github.com/BioComputingUP/CAFA-evaluator", type: "github" },
      { label: "CAFA 5 · Kaggle", href: "https://www.kaggle.com/competitions/cafa-5-protein-function-prediction", type: "website" },
      { label: "CAFA 6 · Kaggle", href: "https://www.kaggle.com/competitions/cafa-6-protein-function-prediction", type: "website" },
      { label: "CAFA-evaluator paper", href: "https://doi.org/10.1093/bioadv/vbae043", type: "publication" },
    ],
  },
];

// Keep these role labels in sync with the Research page's contribution summary.
export const ledSoftware = [
  { label: "MobiDB-lite", href: "https://github.com/BioComputingUP/MobiDB-lite", type: "github" },
  { label: "CAFA-evaluator", href: "https://github.com/BioComputingUP/CAFA-evaluator", type: "github" },
  { label: "GeomeTRe", href: "https://github.com/BioComputingUP/GeomeTRe", type: "github" },
  { label: "AlphaFold-disorder", href: "https://github.com/BioComputingUP/AlphaFold-disorder", type: "github" },
  { label: "FLIPPER", href: "https://github.com/BioComputingUP/FLIPPER", type: "github" },
  { label: "LIPNet", href: "https://github.com/BioComputingUP/LIPNet", type: "github" },
  { label: "RING-PyMOL", href: "https://github.com/BioComputingUP/ring-pymol", type: "github" },
  { label: "INGA", href: "https://inga.bio.unipd.it/", type: "website" },
  { label: "Bluues2", href: "https://bluues.biocomputingup.it/", type: "website" },
  { label: "FELLS", href: "https://protein.bio.unipd.it/fells/", type: "website" },
];

export const contributedSoftware = [
  { label: "STRPsearch", href: "https://github.com/BioComputingUP/STRPsearch", type: "github" },
  { label: "ProSeqViewer", href: "https://github.com/BioComputingUP/ProSeqViewer", type: "github" },
  { label: "SODA", href: "https://protein.bio.unipd.it/soda/", type: "website" },
  { label: "RepeatsDB-lite", href: "https://protein.bio.unipd.it/repeatsdb-lite", type: "website" },
];

export const softwareDescriptions: Record<string, {
  description: string;
  paper?: { label: string; href: string };
  links?: Array<{ label: string; href: string; type: string }>;
}> = {
  "MobiDB-lite": {
    description: "A consensus predictor of long intrinsically disordered regions, used for large-scale protein annotation.",
    paper: { label: "MobiDB-lite 4.0 paper", href: "https://doi.org/10.1093/bioinformatics/btaf297" },
  },
  "CAFA-evaluator": {
    description: "A Python package for evaluating hierarchical protein function predictions, including Gene Ontology benchmarks.",
    paper: { label: "CAFA-evaluator paper", href: "https://doi.org/10.1093/bioadv/vbae043" },
  },
  GeomeTRe: {
    description: "A tool for calculating geometric descriptors of tandem-repeat protein structures.",
    paper: { label: "GeomeTRe paper", href: "https://doi.org/10.1093/bioinformatics/btaf395" },
  },
  LIPNet: {
    description: "A deep-learning method for predicting binding positions in intrinsically disordered regions, developed with collaborators.",
  },
  "AlphaFold-disorder": {
    description: "Methods for analysing disorder and disordered binding regions in AlphaFold-predicted structures.",
  },
  FLIPPER: {
    description: "Predicts linear interacting peptides and characterizes mobile residues in protein structures and ensembles.",
    paper: { label: "FLIPPER paper", href: "https://doi.org/10.1016/j.jmb.2021.166900" },
  },
  "RING-PyMOL": {
    description: "A PyMOL plugin for viewing residue interaction networks in structures, ensembles and molecular dynamics.",
    paper: { label: "RING-PyMOL paper", href: "https://doi.org/10.1093/bioinformatics/btad260" },
  },
  STRPsearch: {
    description: "Rapidly detects, classifies and maps structured tandem repeats in protein structures.",
    paper: { label: "STRPsearch paper", href: "https://doi.org/10.1093/bioinformatics/btae690" },
  },
  ProSeqViewer: {
    description: "A TypeScript library for displaying annotations on protein sequences and multiple sequence alignments.",
    paper: { label: "ProSeqViewer paper", href: "https://doi.org/10.1093/bioinformatics/btab764" },
  },
  INGA: {
    description: "A protein function prediction web server combining sequence similarity, domain architectures and interaction networks.",
    paper: { label: "INGA paper", href: "https://doi.org/10.1093/nar/gkv523" },
  },
  Bluues2: {
    description: "A web server for fast electrostatic analysis of proteins and protein complexes, including surface potentials, pKa values and binding interfaces.",
    paper: { label: "Bluues2 paper", href: "https://doi.org/10.1002/pro.70815" },
    links: [
      { label: "bluues2 source code", href: "https://github.com/federico-fogolari/bluues2", type: "github" },
      { label: "bluues_cplx source code", href: "https://github.com/federico-fogolari/bluues_cplx", type: "github" },
    ],
  },
  "PhytoTypeDB": {
    description: "A database of plant protein inter-cultivar variability and function.",
    paper: { label: "PhytoTypeDB paper", href: "https://doi.org/10.1093/database/bay125" },
  },
  SODA: {
    description: "A web server for estimating protein solubility from sequence variation, disorder and aggregation propensities.",
    paper: { label: "SODA paper", href: "https://doi.org/10.1093/nar/gkx412" },
  },
  FELLS: {
    description: "A web server for visualizing protein sequence features, including disorder, aggregation, low complexity and local structural propensities.",
    paper: { label: "FELLS paper", href: "https://doi.org/10.1093/bioinformatics/btx085" },
  },
  "RepeatsDB-lite": {
    description: "A web server for predicting and annotating repeat units in tandem-repeat protein structures.",
    paper: { label: "RepeatsDB-lite paper", href: "https://doi.org/10.1093/nar/gky360" },
  },
};

export const publicationLinkedSoftware = [
  {
    id: "feature-viewer",
    name: "The Feature Viewer",
    description: "A TypeScript library for visualizing positional annotations on biological sequences.",
    role: "Publication-linked collaboration",
    links: [
      { label: "GitHub repository", href: "https://github.com/Lisanna/feature-viewer-typescript", type: "github" },
      { label: "Documentation and examples", href: "https://biocomputingup.github.io/FeatureViewerTypeScript-documentation/", type: "website" },
      { label: "Feature Viewer paper", href: "https://doi.org/10.1093/bioinformatics/btaa055", type: "publication" },
    ],
  },
  {
    id: "drmaatic",
    name: "DRMAAtic",
    description: "A REST API for submitting and managing computational jobs on distributed resource managers such as SLURM.",
    role: "Publication-linked collaboration",
    links: [
      { label: "GitHub repository", href: "https://github.com/BioComputingUP/DRMAAtic", type: "github" },
      { label: "API service", href: "https://drmaatic.biocomputingup.it/", type: "website" },
      { label: "Documentation", href: "https://biocomputingup.github.io/DRMAAtic/", type: "website" },
      { label: "DRMAAtic paper", href: "https://doi.org/10.1093/bioadv/vbaf112", type: "publication" },
    ],
  },
  {
    id: "victor",
    name: "Victor",
    description: "An open-source C++ library for protein sequence and structure representation and manipulation.",
    role: "Publication-linked collaboration",
    links: [
      { label: "GitHub repository", href: "https://github.com/BioComputingUP/Victor", type: "github" },
      { label: "Online documentation", href: "https://biocomputingup.it/victor_doxygen", type: "website" },
      { label: "Victor library paper", href: "https://doi.org/10.1093/bioinformatics/btu773", type: "publication" },
    ],
  },
];
