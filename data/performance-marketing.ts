import {
  Target,
  TrendingUp,
  Search,
  ShoppingCart,
  Share2,
  BarChart3,
} from "lucide-react";

export const performanceMarketingPage = {
  hero: {
    title: "Performance Marketing That Delivers Measurable ROI",
    description:
      "Data-driven campaigns across Google, Meta, and programmatic channels — built to lower cost per acquisition and scale what actually converts.",
    image: "/images/performance-marketing-hero.jpg",
    highlights: ["Pay-for-Performance Mindset", "Data-Backed Optimization", "Full-Funnel Tracking"],
    primaryCta: "Request a Growth Audit",
    secondaryCta: "Get a Free Quote",
  },

  services: {
    title: "Performance Marketing Services We Offer",
    items: [
      {
        icon: Search,
        title: "Search Engine Marketing (SEM)",
        description: "High-intent Google & Bing Ads campaigns engineered to capture ready-to-buy traffic.",
      },
      {
        icon: Share2,
        title: "Paid Social Advertising",
        description: "Meta, Instagram, LinkedIn ad campaigns tuned for engagement and conversions.",
      },
      {
        icon: ShoppingCart,
        title: "E-commerce & Shopping Ads",
        description: "Google Shopping and catalog-based campaigns that drive qualified purchase traffic.",
      },
      {
        icon: Target,
        title: "Retargeting & Remarketing",
        description: "Re-engage warm audiences across display and social to recover lost conversions.",
      },
      {
        icon: BarChart3,
        title: "Conversion Rate Optimization",
        description: "Landing page and funnel testing that turns more clicks into paying customers.",
      },
      {
        icon: TrendingUp,
        title: "Affiliate & Programmatic Ads",
        description: "Performance-based partnerships and programmatic buys that scale efficiently.",
      },
    ],
  }, 

  whyPerformance: {
    title: "Why Performance Marketing Matters ? ",
    items: [
      { title: "Pay for Results", description: "Budget tied directly to measurable outcomes, not just impressions." },
      { title: "Real-Time Optimization", description: "Campaigns adjusted continuously based on live performance data." },
      { title: "Lower Acquisition Costs", description: "Smarter targeting reduces wasted spend and improves ROAS." },
      { title: "Clear ROI Tracking", description: "Track campaign performance through leads, purchases, revenue, CPA, ROAS, and other meaningful conversion metrics." }      ],
  },

  process: {
    title: "From Strategy to Scaled Results",
    steps: [
      { title: "Audit", description: "Account & Market Analysis" },
      { title: "Strategy", description: "Channel & Budget Planning" },
      { title: "Launch", description: "Campaign Setup & Targeting" },
      { title: "Optimize", description: "A/B Testing & Bid Management" },
      { title: "Scale", description: "Budget Reallocation to Winners" },
      { title: "Report", description: "Transparent Performance Tracking" },
    ],
  },

  funnelStages: {
    title: "Campaigns for Every Stage of the Funnel",
    stages: [
      {
        stage: "Awareness",
        items: ["Display Ads", "Social Prospecting", "Video Ads (YouTube/Reels)"],
      },
      {
        stage: "Consideration",
        items: ["Retargeting Campaigns", "Lead Gen Ads", "Comparison Landing Pages"],
      },
      {
        stage: "Conversion",
        items: ["Search Ads (High-Intent)", "Shopping Campaigns", "Cart Abandonment Ads"],
      },
    ],
  },

  whyChoose: {
    title: "Why Choose Byte Infomedia ?",
    features: [
      "Google & Meta Ads Experts",
      "Transparent, Real-Time Reporting Dashboards",
      "ROI-Focused Budget Management",
      "Industry-Specific Campaign Strategy",
      "Continuous A/B Testing & Optimization",
      "Dedicated Account Manager",
    ],
    illustration: "/images/performance-marketing-team.jpeg",
    illustrationAlt: "Performance marketing team reviewing campaign analytics",
  },

  faqs: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "How is performance marketing different from traditional advertising?",
        answer:
          "Traditional advertising is paid for regardless of results. Performance marketing ties spend directly to measurable actions like clicks, leads, or sales, so budget goes toward what's proven to work.",
      },
      {
        question: "How do you measure success?",
        answer:
          "We track KPIs, conversion rate, and share transparent, real-time reporting so you always know exactly how your budget is performing.",
      },
      {
        question: "What budget do I need to get started?",
        answer:
          "Budgets vary by industry and goals. During your initial audit, we recommend a starting budget based on your market, competition, and target CPA.",
      },
      {
        question: "What performance marketing services do you provide?",
        answer:
          "We provide Google Ads, Meta Ads, paid search, social advertising, conversion optimization, landing page strategy, and performance reporting to drive qualified leads and revenue.",
      },
      {
        question: "Which platforms do you advertise on?",
        answer:
          "We run campaigns across Google Search, Google Display, Meta (Facebook/Instagram), LinkedIn, and other performance channels based on your audience and goals.",
      },
    ],
  },

  cta: {
    title: "Ready to Turn Ad Spend Into Revenue?",
    description:
      "Let our performance marketing team build data-driven campaigns that lower your acquisition costs and scale your growth.",
    primaryLabel: "Get Started Today",
    secondaryLabel: "Talk to a Performance Expert",
  },
};
