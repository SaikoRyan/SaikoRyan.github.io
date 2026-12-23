export const siteMeta = {
  title: "Ruihan Lin",
  description:
    "Ruihan Lin is a postdoctoral researcher at Oxford's Big Data Institute and CeBAM, working on dynamic decision making and stochastic modelling."
};

export const profile = {
  name: "Ruihan Lin",
  role: "Postdoctoral Researcher",
  institution: "Big Data Institute, University of Oxford",
  email: "ruihan.lin@bdi.ox.ac.uk",
  photo: "/photo.jpg",
  bio: [
    "I am a postdoctoral researcher at the Big Data Institute, University of Oxford, and a member of the Oxford–GSK Centre for Biostatistics and AI in Medicine (CeBAM). I received my PhD in Industrial Engineering and Decision Analytics from the Hong Kong University of Science and Technology under the supervision of Professor Jiheng Zhang. Before my PhD, I studied financial engineering at HKUST and worked on quantitative trading research.",
    "I work in operations research, with a focus on dynamic decision making and stochastic modelling. I use queueing theory, stochastic control, optimisation and online learning to study how to allocate limited resources and update decisions as new information becomes available. My previous work includes resource allocation in AI systems with limited computing capacity or human review time, as well as dynamic pricing.",
    "At CeBAM, I work with GSK on dynamic site portfolio management for multi-site clinical trials. I use stochastic models and optimisation to study which sites to activate initially and whether, when and where to open additional sites as enrolment data become available. I am also interested in AI-enabled clinical trial design and control."
  ]
};

export const teaching = {
  summary:
    "At HKUST I was a teaching assistant from 2022 to 2025 and coordinated the teaching assistants for the postgraduate programs in 2023–2024.",
  courses: [
    {
      code: "MFIT5005",
      title: "Foundations of FinTech",
      level: "Postgraduate",
      description:
        "A survey of financial technology: peer-to-peer lending and crowdfunding, mobile payments, robo-advisors, cryptocurrencies, InsurTech and RegTech."
    },
    {
      code: "EEMT5550",
      title: "Blockchain and Financial Technologies",
      level: "Postgraduate",
      description:
        "Blockchain from the protocol up: consensus mechanism design, cryptocurrencies, ERC-20 tokens and smart contract programming."
    },
    {
      code: "IEDA2540",
      title: "Statistics for Engineers",
      level: "Undergraduate",
      description:
        "Estimation, hypothesis testing and linear regression, with hands-on data analysis in R or Python."
    }
  ]
};

export const papers = [
  {
    sketch: "queues",
    title:
      "Large-Scale LLM Inference with Heterogeneous Workloads: Prefill-Decode Contention and Asymptotically Optimal Control",
    authors: "Ruihan Lin, Zean Han, Zezhen Ding, and Jiheng Zhang",
    venue: "Major revision, Management Science",
    href: "https://arxiv.org/abs/2602.02987",
    insight:
      "Prefill and decode compete for the same GPUs; a fluid-LP gate-and-route policy is asymptotically optimal in the many-GPU limit."
  },
  {
    sketch: "paths",
    title:
      "Dynamic Pricing under Revenue-Based Financing: Global Stability versus Local Inefficiency",
    authors: "Ruihan Lin, Yunrui Ling, and Jiheng Zhang",
    venue: "",
    href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6237799",
    insight:
      "Revenue-based financing distorts pricing locally but stabilizes the firm globally, unlike conventional debt."
  },
  {
    sketch: "tent",
    title:
      "When Should AI Review Precede Human Approval of Agent-Generated Code?",
    authors: "Ruihan Lin and Jiheng Zhang",
    venue: "Major revision, M&SOM",
    href: "https://arxiv.org/abs/2603.13870",
    insight:
      "How much AI review to use is a staffing decision: the optimal intensity moves through phases as the bottleneck shifts."
  },
  {
    sketch: "ellipse",
    title:
      "Direction-Aware Offline-to-Online Learning in Linear Contextual Bandits",
    authors: "Zean Han, Ruihan Lin, Zezhen Ding, and Jiheng Zhang",
    venue: "NeurIPS 2026",
    href: "https://arxiv.org/abs/2604.24016",
    insight:
      "Uses biased offline data only along directions where it provably helps, avoiding harm from model mismatch."
  },
  {
    sketch: "censored",
    title:
      "Nonparametric Contextual Pricing and Inventory Learning under Censored Demand",
    authors: "Zean Han, Jing Liang, Ruihan Lin, Zezhen Ding, and Jiheng Zhang",
    venue: "ICLR 2027",
    href: "https://arxiv.org/abs/2608.30944",
    insight:
      "A kernel-UCB method learns pricing and stocking jointly from censored sales, with minimax-optimal rates."
  },
  {
    sketch: "tail",
    title: "The Price of Tail Safety in Heavy-tailed Bandits",
    authors: "Zean Han, Ruihan Lin, Zezhen Ding, and Jiheng Zhang",
    venue: "ICLR 2027",
    href: "",
    insight:
      "Matching bounds show what an expected-regret budget buys in tail protection under heavy-tailed rewards; Budget-Calibrated Robust Racing attains the optimal trade-off."
  },
  {
    sketch: "drafts",
    title:
      "CORE-DRAFT: Cost-Reward Modeling for Draft Length Routing in Batched Speculative Decoding",
    authors: "Zezhen Ding, Zean Han, Ruihan Lin, and Jiheng Zhang",
    venue: "arXiv preprint",
    href: "https://arxiv.org/abs/2612.06332",
    insight:
      "In large batches, draft length becomes a batch-level cost-reward choice; routing draft lengths by solving a fractional program raises throughput by 12–45% over fixed 16-token drafts."
  }
];
