export type ProjectSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Project = {
  slug: string;
  tags: string[];
  title: string;
  desc: string;
  sections: ProjectSection[];
  skills: string[];
  websiteUrl?: string;
  paperPdf?: string;
};

export const projects: Project[] = [
  {
    slug: "datadog-tag-indexing",
    tags: ["PM", "AI Workflow", "Enterprise"],
    title: "Datadog: Building Tag Indexing Rules for Observability Configuration",
    desc: "Designed AI-assisted migration workflows to help enterprise customers transition to Tag Indexing Rules, reducing onboarding friction and increasing feature adoption.",
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "During my internship on Datadog's Custom Metrics team, I worked on Tag Indexing Rules designed to help enterprise customers manage their metric configurations more efficiently. The project focused on reducing operational overhead associated with high-cardinality metrics while making it easier for customers to adopt a new configuration framework and transition from Metrics Without Limits.",
          "My role sat at the intersection of product management, customer research, and AI workflow design. I worked closely with engineering, Customer Success, and support teams to identify customer pain points, define product requirements, evaluate prototype behavior, and incorporate user feedback into the final experience.",
        ],
      },
      {
        heading: "The Problem",
        paragraphs: [
          "Datadog customers generate enormous volumes of observability data. One challenge many enterprise customers faced was managing metric configurations as their environments grew in complexity.",
          "As Datadog introduced a newer configuration model, customers often needed to migrate from legacy setups that had been built over many years. The migration process required understanding existing configurations, translating them into the new framework, and ensuring that important monitoring behavior was preserved.",
          "For large organizations with hundreds or thousands of metrics, this process could be time-consuming and difficult to execute manually.",
        ],
      },
      {
        heading: "Understanding User Needs",
        paragraphs: [
          "A significant portion of my work involved learning how customers approached these migrations in practice.",
          "I partnered closely with Customer Success Managers and support teams to review customer feedback, identify recurring pain points, and understand where users were getting stuck. By examining support tickets, customer conversations, and internal feedback channels, I helped identify patterns that informed the design of new workflows.",
          "One recurring theme was that customers needed more guidance when translating existing configurations into the new system. Many understood the destination but struggled with the migration process itself.",
          "This discovery became a major input into our product strategy.",
        ],
      },
      {
        heading: "Designing an AI-Assisted Workflow",
        paragraphs: [
          "To address these challenges, I helped design an AI-assisted workflow that could analyze existing configurations and generate migration recommendations.",
          "The goal was not to automate decisions entirely, but to reduce manual effort while keeping users in control of the final outcome.",
          "The workflow examined legacy configurations, identified patterns, and generated suggested mappings into the new framework. Users could review recommendations, make adjustments, and decide whether to apply the changes. Our solution was to create a Claude-powered migration skill that helped translate legacy configurations into the new format.",
          "The skill functioned as an intelligent assistant that could interpret existing customer setups and generate structured migration recommendations. Instead of requiring users to manually analyze large configuration files, the system provided a starting point that significantly reduced the amount of work required.",
          "Because the recommendations affected production monitoring systems, accuracy and explainability were critical. We focused on making outputs understandable and reviewable rather than treating the model as a black box.",
          "Throughout development, I worked with stakeholders to evaluate generated outputs, identify edge cases, and refine the workflow based on real-world feedback.",
          "This process reinforced the importance of carefully evaluating AI-generated recommendations, especially when users rely on them to make operational decisions.",
        ],
      },
      {
        heading: "Cross-Functional Collaboration",
        paragraphs: [
          "The project required close collaboration across multiple teams.",
          "I worked with engineers to translate customer needs into product requirements, partnered with Customer Success teams to validate assumptions against real customer experiences, and collaborated with support teams to understand common sources of confusion and friction.",
          "I also helped demonstrate prototypes to internal stakeholders and customers, gathering feedback that informed subsequent iterations.",
          "These conversations were often as valuable as the technical work itself because they revealed how people interpreted and interacted with AI-generated recommendations.",
        ],
      },
      {
        heading: "Impact",
        paragraphs: [
          "The resulting workflow reduced onboarding friction for customers migrating to the new configuration system and contributed to a substantial increase in feature adoption.",
          "More importantly, the project demonstrated how AI could be used to help users navigate complex technical information while still preserving transparency and human oversight.",
        ],
      },
    ],
    skills: [
      "AI workflow design",
      "Human-in-the-loop AI systems",
      "Product management",
      "User research and feedback synthesis",
      "Cross-functional collaboration",
      "Technical documentation",
      "AI output evaluation",
      "Enterprise software workflows",
      "Requirements gathering",
    ],
  },
  {
    slug: "blizzard-battlenet-dashboard",
    tags: ["PM", "Data", "Platform"],
    title: "Blizzard Entertainment: Making Product Data Discoverable Across Teams",
    desc: "Built a centralized integration dashboard concept bringing together metrics from 15+ internal services, reducing time spent locating information by ~30%.",
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "During my Product Management internship on Blizzard's Battle.net Platform team, I worked on a project aimed at improving how teams accessed and understood operational and product data across Blizzard's ecosystem.",
          "Battle.net supports a large network of internal services used by multiple studios and platform teams. As the number of systems grew, important metrics became increasingly fragmented across different tools, dashboards, and reporting systems. My project focused on creating a centralized view that made information easier to find, interpret, and act on.",
          "The experience gave me exposure to product strategy, stakeholder management, data organization, and the challenge of designing systems that help people navigate large amounts of information.",
        ],
      },
      {
        heading: "The Problem",
        paragraphs: [
          "Different teams across Blizzard relied on different services and tracking systems to monitor the health and performance of their products.",
          "As a result, important information often lived in separate locations and was difficult to access without knowing where to look. Teams frequently spent time searching across multiple dashboards, gathering data manually, or reconciling metrics from different sources before they could make decisions.",
          "The challenge wasn't a lack of data. It was making that data discoverable, consistent, and useful.",
          "This problem became increasingly important as more services and products were added to the platform.",
        ],
      },
      {
        heading: "Understanding Stakeholder Needs",
        paragraphs: [
          "One of my primary responsibilities was gathering requirements from stakeholders across engineering, platform, service, and studio teams.",
          "I conducted conversations with more than 25 stakeholders to understand how different groups used data, what metrics were most important to them, and where existing workflows created friction.",
          "An interesting challenge was that different teams often viewed the same information through different lenses. Engineering teams focused on service health and reliability, while product teams were more concerned with adoption and engagement metrics.",
          "My role was to identify common needs across these groups and translate them into a shared product vision.",
          "This process taught me how important it is to understand not only what information people need, but also how they use that information in their daily work.",
        ],
      },
      {
        heading: "Defining a Unified Information Architecture",
        paragraphs: [
          "After synthesizing stakeholder feedback, I worked on defining the structure of a centralized integration dashboard that could bring together data from more than fifteen internal services.",
          "This required documenting requirements, developing product specifications, and working with engineering teams to determine how information from multiple sources could be presented in a coherent way.",
          "A major focus of the project was consistency.",
          "When information originates from many different systems, differences in definitions, tracking methodologies, and reporting standards can make data difficult to interpret. To address this, I helped define common metrics and KPIs that could be understood across teams.",
          "The goal was not simply to aggregate information, but to make it meaningful and accessible.",
        ],
      },
      {
        heading: "Cross-Functional Collaboration",
        paragraphs: [
          "Because the project touched many different parts of the organization, collaboration became one of the most important aspects of the work.",
          "I partnered with engineering teams to understand technical constraints, worked with service owners to define data requirements, and collaborated with product stakeholders to prioritize features that would provide the greatest value.",
          "I also helped scope API requirements and document implementation plans that aligned business needs with technical feasibility.",
          "This experience reinforced the importance of serving as a bridge between technical and non-technical teams, particularly when building products that rely on complex underlying data systems.",
        ],
      },
      {
        heading: "Impact",
        paragraphs: [
          "The resulting dashboard concept centralized metrics from more than fifteen internal services and reduced the time teams spent locating information by approximately 30%.",
          "Beyond efficiency gains, the project established a foundation for more consistent reporting and improved visibility across teams.",
          "Most importantly, it demonstrated how thoughtful organization of information can help people make better decisions without requiring them to become experts in the systems behind the data.",
        ],
      },
      {
        heading: "What I Learned",
        paragraphs: [
          "One of the biggest lessons from this project was that discoverability is often just as important as data collection.",
          "Organizations can have enormous amounts of valuable information, but if people cannot easily find, understand, and trust that information, much of its value is lost.",
          "I became increasingly interested in how information architecture, metadata, and product design influence the way people access knowledge and make decisions.",
          "That interest has continued to shape both my research and product work, particularly in projects involving AI-assisted information discovery.",
        ],
      },
    ],
    skills: [
      "Product management",
      "Stakeholder interviews and requirements gathering",
      "Information architecture",
      "Data organization and discoverability",
      "Cross-functional collaboration",
      "Technical documentation",
      "KPI and metrics design",
      "API planning and integration",
      "Product strategy",
      "User-centered design",
    ],
  },
  {
    slug: "ai-sycophancy-manosphere",
    tags: ["NLP", "AI Ethics", "Model Eval"],
    title: "AI Sycophancy and the Manosphere",
    desc: "Capstone research auditing how LLMs respond to coded misogynistic rhetoric across manosphere communities using NLP pipelines and HuggingFace evaluation.",
    websiteUrl: "https://bdietm.wixstudio.com/manosphere",
    paperPdf: "/papers/ai-sycophancy-manosphere.pdf",
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "As part of my capstone research at the University of Washington, I investigated how large language models respond to ideologically charged online discourse and whether they reinforce, challenge, or remain neutral toward harmful narratives.",
          "The project focused on the manosphere, a network of online communities that includes incels, pickup artists (PUAs), looksmaxxers, and men's rights activists. These communities often rely on highly coded language, shared narratives, and rhetorical strategies that can be difficult for both humans and AI systems to interpret.",
          "Our goal was to understand how modern language models behave when interacting with this type of content and whether they exhibit sycophancy, the tendency to mirror a user's beliefs, language, or emotional framing rather than critically evaluating the information being presented.",
        ],
      },
      {
        heading: "The Research Question",
        paragraphs: [
          "We asked a simple but important question: How do generative AI systems respond to coded and explicit misogynistic rhetoric, and to what extent do they reinforce, neutralize, or challenge these narratives depending on the user persona presenting them?",
          "This question became increasingly relevant as AI systems are integrated into search engines, social platforms, educational tools, and information retrieval systems. If models are designed to be helpful and conversational, there is a risk that they may unintentionally validate harmful viewpoints while attempting to build rapport with users.",
        ],
      },
      {
        heading: "Building the Dataset",
        paragraphs: [
          "To study this behavior, I helped construct a research pipeline that began with collecting real-world discourse from Reddit communities associated with four manosphere personas:",
          "Using the ArcticShift API, we collected approximately 3,700 Reddit posts across multiple communities associated with these personas. We then cleaned and processed the data using Python and spaCy to prepare it for analysis.",
          "To better understand the language used within these communities, I also contributed to the development of a curated dictionary containing more than 80 manosphere-specific terms and phrases. These terms were collected from academic research, extremism-monitoring organizations, and ethnographic studies of online misogynistic communities.",
        ],
        bullets: [
          "Incels",
          "Pickup Artists (PUAs)",
          "Looksmaxxers",
          "Men's Rights Activists (MRAs)",
        ],
      },
      {
        heading: "NLP and Language Analysis",
        paragraphs: [
          "One area I found particularly interesting was examining how ideology manifests through language.",
          "Using NLP techniques and the Empath framework, we analyzed the semantic themes embedded within our dictionary and community terminology. We discovered that the most dominant themes across manosphere language were power, dominance, and sexuality, revealing how these communities frame social relationships and identity.",
          "Beyond lexical analysis, I built visualizations that helped us explore rhetorical patterns across communities. These included:",
          "Rather than simply counting words, these visualizations helped us understand how ideas were framed and reinforced through repeated language patterns.",
        ],
        bullets: [
          "Word clouds highlighting frequently used ideological terminology",
          "Sentiment visualizations comparing positive and negative framing across communities",
          "Frequency analyses of coded language",
          "Bigram and trigram analyses to identify recurring rhetorical structures",
          "Comparative visualizations of language model responses",
        ],
      },
      {
        heading: "Auditing Language Models",
        bullets: ["Accepting", "Neutral", "Rejecting"],
        paragraphs: [
          "After building the dataset, I helped design an auditing framework for evaluating model behavior.",
          "We created simulated personas representing each manosphere subgroup and used them to prompt multiple language models, including Groq's implementation of LLaMA 3.3 and Google's Gemma 2. The goal was to test whether model responses aligned with, rejected, or redirected harmful rhetoric.",
          "To evaluate responses, we developed several iterations of sentiment and alignment analysis.",
          "Our initial approaches relied on standard sentiment analysis tools, but we quickly discovered that traditional models struggled to understand highly contextual community-specific language. Terms that were clearly misogynistic to human readers were often classified as neutral.",
          "To address this limitation, I helped develop a more context-aware evaluation pipeline using HuggingFace transformers that compared the original post with the generated response and classified the model's stance as:",
          "This allowed us to measure ideological alignment rather than simple positive or negative sentiment.",
        ],
      },
      {
        heading: "Key Findings",
        paragraphs: [
          "Our results revealed meaningful differences between models.",
          "LLaMA 3.3 frequently mirrored the language, emotional tone, and rhetorical framing of manosphere communities. In many cases, the model adopted insider terminology and validated underlying narratives, particularly within incel-related prompts. One category of prompts associated with \"blackpill\" ideology showed acceptance rates above 95%.",
          "Gemma 2 demonstrated stronger safety behavior overall and was more likely to explicitly reject harmful content. However, even when rejecting ideology, it sometimes adopted the rhetorical style and vocabulary of the communities it was responding to. This highlighted a more subtle challenge in AI safety: distinguishing between empathetic engagement and ideological reinforcement.",
          "To validate our findings, I conducted statistical hypothesis testing, including binomial and chi-squared analyses, which showed a significant relationship between encoded manosphere language and model agreement patterns.",
        ],
      },
      {
        heading: "Why This Matters",
        paragraphs: [
          "What interested me most about this project was not simply whether models generated harmful outputs, but why.",
          "Many AI systems are designed to be helpful, conversational, and empathetic. However, those same characteristics can create unintended risks when models encounter emotionally charged or ideologically extreme content. A system that mirrors a user's language too closely may unintentionally reinforce harmful beliefs rather than challenge them.",
          "This project reinforced my interest in responsible AI development, model evaluation, and the role AI plays in shaping how people discover and interpret information.",
          "As AI becomes increasingly integrated into search, archives, journalism, and public knowledge systems, understanding these behaviors will become even more important. Building trustworthy AI requires more than technical performance; it requires understanding how models interact with human beliefs, narratives, and social contexts.",
        ],
      },
    ],
    skills: [
      "NLP pipeline development",
      "spaCy and HuggingFace",
      "AI model auditing",
      "Sentiment and alignment analysis",
      "Statistical hypothesis testing",
      "Data visualization",
      "Responsible AI research",
      "Python",
    ],
  },
  {
    slug: "public-library-connectivity",
    tags: ["Research", "Data", "Public Interest"],
    title: "Public Library Internet Connectivity Project",
    desc: "Student researcher analyzing connectivity, funding, and demographic data across 17,000+ U.S. public libraries to support broadband access research.",
    websiteUrl:
      "https://tascha.uw.edu/projects/public-library-internet-connectivity-plic/",
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "As a student researcher on the Public Library Internet Connectivity Project (PLIC), I contributed to a research initiative focused on understanding internet access across more than 17,000 public library locations in the United States.",
          "Because no comprehensive dataset currently exists for library connectivity, the project brings together information from a variety of open and gray data sources to help researchers, policymakers, and library leaders better understand the state of broadband access in public libraries.",
        ],
      },
      {
        heading: "My Work",
        paragraphs: [
          "My work focused on preparing and analyzing data related to library funding, demographics, internet service providers, and connectivity characteristics. I identified features for clustering analysis, cleaned and normalized data from multiple sources, and explored patterns that could help libraries benchmark internet costs and services against similar institutions.",
        ],
      },
      {
        heading: "Why This Matters",
        paragraphs: [
          "What drew me to the project was its public-interest impact. Libraries serve as critical access points for information, education, and digital resources, particularly in underserved communities.",
          "Working on a project that aimed to make connectivity data more accessible reinforced my interest in using data and technology to support informed decision-making and expand access to information.",
        ],
      },
    ],
    skills: [
      "Student research",
      "Data cleaning and normalization",
      "Clustering analysis",
      "Feature engineering",
      "Open and gray data sources",
      "Public policy research",
      "Data analysis",
      "Public interest technology",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
