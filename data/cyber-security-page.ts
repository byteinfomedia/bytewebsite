import type { FaqItem } from "@/data/service-page-types";

export type CyberSecurityCard = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const cyberImages = {
  hero: "/images/cyber/hero-cyber.jpg",
  threatDetection: "/images/cyber/threat-detection.jpg",
  vulnerabilityAssessment: "/images/cyber/vulnerability-assessment.jpg",
  soc: "/images/cyber/soc.jpg",
  compliance: "/images/cyber/compliance.jpg",
  cloudSecurity: "/images/cyber/cloud-security.jpg",
  penetrationTesting: "/images/cyber/penetration-testing.jpg",
} as const;

export const cyberSecurityPageData = {
  badge: "Enterprise Security",
  hero: {
    title: "Enterprise Cyber Security",
    description:
      "Threat detection, vulnerability management, SOC operations, and compliance programs for cloud-first enterprises.",
    image: cyberImages.hero,
    imageAlt: "Cybersecurity operations center with threat monitoring dashboards",
  },
  services: [
    {
      title: "Threat Detection",
      description:
        "Continuous monitoring, SIEM correlation, and automated alerting to surface attacks before impact.",
      image: cyberImages.threatDetection,
      imageAlt: "Security analyst reviewing real-time threat detection alerts",
    },
    {
      title: "Vulnerability Assessment",
      description:
        "Structured scanning, risk prioritization, and remediation tracking across cloud and on-prem assets.",
      image: cyberImages.vulnerabilityAssessment,
      imageAlt: "Vulnerability assessment dashboard with prioritized security findings",
    },
    {
      title: "Security Operations Center",
      description:
        "24×7 SOC coverage with playbooks, escalation paths, and integrated cloud-native security tooling.",
      image: cyberImages.soc,
      imageAlt: "Security operations center with multi-screen SOC monitoring",
    },
    {
      title: "Compliance Management",
      description:
        "Control mapping, evidence collection, and audit readiness for ISO, SOC 2, and industry frameworks.",
      image: cyberImages.compliance,
      imageAlt: "Compliance management analytics and governance reporting",
    },
    {
      title: "Cloud Security",
      description:
        "AWS and Microsoft Azure hardening, IAM governance, GuardDuty, and workload protection at scale.",
      image: cyberImages.cloudSecurity,
      imageAlt: "Cloud security architecture and multi-cloud protection controls",
    },
    {
      title: "Penetration Testing",
      description:
        "Controlled offensive testing of applications, APIs, and infrastructure with executive reporting.",
      image: cyberImages.penetrationTesting,
      imageAlt: "Penetration testing and ethical hacking security assessment",
    },
  ] satisfies CyberSecurityCard[],
  cta: {
    title: "Ready to Strengthen Your Cyber Security?",
    description:
      "Protect your business with proactive security solutions, compliance, and threat management.",
    primaryLabel: "Get Free Consultation",
    secondaryLabel: "Talk to an Expert",
  },
  faqs: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "Do you perform penetration testing?",
        answer:
          "Yes — controlled offensive testing of applications, APIs, and infrastructure with executive reporting.",
      },
      {
        question: "Can you help with VAPT compliance?",
        answer:
          "We support VAPT-oriented assessments and remediation aligned to regulatory requirements.",
      },
      {
        question: "Do you provide 24×7 SOC monitoring?",
        answer:
          "Yes — 24×7 SOC coverage with playbooks, escalation paths, and integrated cloud-native security tooling.",
      },
      {
        question: "Which compliance frameworks do you support?",
        answer:
          "ISO 27001, SOC 2, PCI, and other industry frameworks with control mapping and audit readiness.",
      },
      {
        question: "What cybersecurity services do you provide?",
        answer:
          "We provide threat detection, vulnerability assessment, security operations, compliance management, cloud security hardening, and penetration testing.",
      },
    ] satisfies FaqItem[],
  },
};
