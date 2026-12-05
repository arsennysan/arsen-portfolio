import type { BrainViewTarget } from "@/components/SmoothBrainStage";

export type ProjectCategory = "all" | "bioinformatics" | "ai-edtech";

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  year: string;
  stack: string[];
  liveUrl?: string;
  displayUrl: string;
  githubUrl?: string;
  isPrivate?: boolean;
  previewImage: string;
  metric?: string;
  brainTarget: BrainViewTarget;
}

export const PROJECTS: Project[] = [
  {
    id: "gene-dossier",
    index: "01",
    title: "Gene Dossier",
    tagline: "Eight genomic databases unified on one research page.",
    description:
      "A unified bioinformatics workspace pulling live data from AlphaFold, ClinVar, GTEx, STRING-DB, UniProt, and Ensembl, paired with trilingual AI synthesis in English, Russian, and Kazakh.",
    highlights: [
      "Live aggregation across 8 public genomics & proteomics databases",
      "Protein structure, clinical significance, tissue expression, and PPIs",
      "Trilingual Gemini research summaries (EN / RU / KZ)",
    ],
    category: "bioinformatics",
    categoryLabel: "Bioinformatics",
    year: "2026",
    stack: ["JavaScript", "AlphaFold", "ClinVar", "GTEx", "UniProt", "Gemini"],
    liveUrl: "https://gene-dossier.vercel.app",
    displayUrl: "gene-dossier.vercel.app",
    githubUrl: "https://github.com/arsennysan/gene-dossier",
    previewImage: "/previews/gene-dossier.png",
    metric: "8 Databases",
    brainTarget: {
      name: "Prefrontal Cortex",
      tx: 6.5,
      ty: 4.5,
      scale: 1.24,
    },
  },
  {
    id: "oncotype-expr",
    index: "02",
    title: "Oncotype-Expr",
    tagline: "Pan-cancer tissue-of-origin classifier on TCGA RNA-seq.",
    description:
      "Leakage-safe machine learning pipeline classifying 32 distinct cancer types from TCGA gene expression profiles, reaching 0.95 macro-F1 with SHAP biomarker interpretation and external cohort validation.",
    highlights: [
      "32 TCGA cancer cohorts evaluated under strict leakage-safe splits",
      "0.95 macro-F1 with SHAP gene importance and UMAP latent exploration",
      "Validated on external CPTAC-3 and MET500 metastatic mixtures",
    ],
    category: "bioinformatics",
    categoryLabel: "Bioinformatics",
    year: "2026",
    stack: ["Python", "scikit-learn", "TCGA RNA-seq", "SHAP", "UMAP"],
    displayUrl: "github.com/arsennysan/oncotype-expr",
    githubUrl: "https://github.com/arsennysan/oncotype-expr",
    previewImage: "/previews/oncotype-expr.png",
    metric: "0.95 Macro-F1",
    brainTarget: {
      name: "Temporal Sulcus",
      tx: -7.0,
      ty: -5.0,
      scale: 1.32,
    },
  },
  {
    id: "plates",
    index: "03",
    title: "Plates",
    tagline: "Turn biological tables into publication-ready figures.",
    description:
      "A statistical visualization web service for biologists. Upload DESeq2, edgeR, or limma differential expression tables to produce crisp Volcano plots, MA plots, p-value histograms, and significant gene tables.",
    highlights: [
      "Native support for DESeq2, edgeR, and limma result tables",
      "Publication-grade Volcano plots, MA plots, and diagnostics",
      "Clean statistical workflow from raw CSV to manuscript figures",
    ],
    category: "bioinformatics",
    categoryLabel: "Bioinformatics",
    year: "2026",
    stack: ["Python", "Bio-Statistics", "DESeq2 / edgeR", "Visualization"],
    displayUrl: "plates · local bio-stat suite",
    isPrivate: true,
    previewImage: "/previews/plates.png",
    metric: "Publication Figures",
    brainTarget: {
      name: "Parietal Gyrus",
      tx: 2.0,
      ty: 7.0,
      scale: 1.28,
    },
  },
  {
    id: "enu-academai",
    index: "04",
    title: "ENU AcademAI",
    tagline: "Kazakh RAG tutor & research supervisor for L.N. Gumilyov ENU.",
    description:
      "A retrieval-augmented academic advisor designed for students and researchers at L.N. Gumilyov Eurasian National University, supporting grounded academic writing and Kazakh-first supervision.",
    highlights: [
      "Grounded RAG retrieval pipeline for university research guidance",
      "Kazakh-first multilingual tutoring and thesis supervision",
      "Built on TypeScript and modern full-stack web architecture",
    ],
    category: "ai-edtech",
    categoryLabel: "AI & Education",
    year: "2026",
    stack: ["TypeScript", "Next.js", "RAG", "LLM"],
    liveUrl: "https://enu-academai.vercel.app",
    displayUrl: "enu-academai.vercel.app",
    isPrivate: true,
    previewImage: "/previews/enu-academai.png",
    metric: "RAG Tutor",
    brainTarget: {
      name: "Broca’s Area",
      tx: 8.0,
      ty: -4.0,
      scale: 1.36,
    },
  },
  {
    id: "bioreact-plus",
    index: "05",
    title: "Bioreact Plus",
    tagline: "University biology platform with 100 lectures and virtual labs.",
    description:
      "A bilingual (Kazakh / English) higher-education biology platform spanning 10 modules, 100 interactive lectures with assessments, and browser-based virtual laboratory work.",
    highlights: [
      "10 structured university modules × 10 interactive lectures",
      "Interactive browser-based virtual laboratory experiments",
      "Full bilingual Kazakh and English curriculum",
    ],
    category: "ai-edtech",
    categoryLabel: "AI & Education",
    year: "2026",
    stack: ["JavaScript", "Virtual Labs", "EdTech", "KZ / EN"],
    liveUrl: "https://bioreact-plus.vercel.app",
    displayUrl: "bioreact-plus.vercel.app",
    isPrivate: true,
    previewImage: "/previews/bioreact-plus.png",
    metric: "100 Lectures",
    brainTarget: {
      name: "Central Fissure",
      tx: 0.0,
      ty: 0.0,
      scale: 1.4,
    },
  },
  {
    id: "sanaly",
    index: "06",
    title: "Sanaly",
    tagline: "Course space for Chemistry, Biology & Mathematical Literacy.",
    description:
      "An educational course platform built with Next.js 16 App Router and TypeScript, powering structured lessons and bilingual preparation in chemistry, biology, and mathematical literacy.",
    highlights: [
      "Next.js 16 App Router with strict TypeScript architecture",
      "Dedicated curricula for Chemistry, Biology, and Math Literacy",
      "Calm, distraction-free student reading experience",
    ],
    category: "ai-edtech",
    categoryLabel: "AI & Education",
    year: "2026",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://himklass-v2.vercel.app",
    displayUrl: "himklass-v2.vercel.app",
    isPrivate: true,
    previewImage: "/previews/sanaly.png",
    metric: "Next.js 16",
    brainTarget: {
      name: "Occipital Cortex",
      tx: -8.0,
      ty: 5.5,
      scale: 1.3,
    },
  },
];

export const CAPABILITIES = [
  {
    title: "Computational Biology",
    items: [
      "TCGA RNA-seq & pan-cancer ML",
      "Differential expression (DESeq2 / edgeR)",
      "Genomic APIs (AlphaFold, ClinVar, GTEx, UniProt)",
      "Publication-grade statistical graphics",
    ],
  },
  {
    title: "Software & Web Engineering",
    items: [
      "TypeScript, Next.js & React",
      "Interactive data & scientific visualization",
      "High-frame-rate motion & camera choreography",
      "Supabase, PostgreSQL & Vercel deployments",
    ],
  },
  {
    title: "Applied AI & Education",
    items: [
      "Domain-grounded RAG systems",
      "Multilingual research assistants (EN / RU / KZ)",
      "Virtual science laboratories",
      "Bilingual ed-tech platforms",
    ],
  },
];
