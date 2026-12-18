import { aiSearchBlog, aiSearchBlogArticle } from "@/data/ai-search-blog";
import { cloudServicesBlog, cloudServicesBlogArticle } from "@/data/cloud-services-blog";
import { websiteAuditsBlog, websiteAuditsBlogArticle } from "@/data/website-audits-blog";
import {
  multiCloudHybridCloudBlog,
  multiCloudHybridCloudBlogArticle,
} from "@/data/multi-cloud-hybrid-cloud-blog";
import {
  managedServicesBlog,
  managedServicesBlogArticle,
} from "@/data/managed-services-blog";

export const latestBlogSection = {
  eyebrow: "LATEST INSIGHTS",
  title: "Our Latest Blog",
  subtitle: "Stay updated with the latest technology and digital growth insights.",
  viewAllLabel: "View All Blogs",
  viewAllHref: "/blogs/",
} as const;

export type BlogArticleTable = {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
};

export type BlogArticleFaq = {
  question: string;
  answer: string;
};

export type BlogArticleSubsection = {
  heading: string;
  body?: string;
  bullets?: readonly string[];
  subsections?: readonly BlogArticleSubsection[];
};

export type BlogArticleSection = {
  heading: string;
  body?: string;
  bullets?: readonly string[];
  subsections?: readonly BlogArticleSubsection[];
  table?: BlogArticleTable;
};

export const featuredBlog = {
  slug: "digital-marketing-key-to-online-business-growth",
  category: "Digital Marketing",
  title: "Digital Marketing: The Key to Online Business Growth",
  subtitle: "Why Some Businesses Grow Faster Online Than Others",
  excerpt:
    "In the digital-ages of today, customers use online channels to discover a business, to compare services and to make decisions before they purchase. They start their journey online when they search on Google, visit websites or scroll through social media. That's why digital marketing is one of the most effective ways for companies to boost visibility, draw in customers, and ensure sustainable growth.",
  image: "/images/blog/digital-marketing-growth.jpg",
  imageAlt:
    "Digital marketing featured graphic showing analytics dashboards, a marketing strategy notebook, and growth pillars including visibility, audience targeting, measurable results, and sustainable growth",
  publishedAt: "June 11, 2026",
  readTime: "6 min read",
  href: "/blogs/digital-marketing-key-to-online-business-growth/",
  readMoreLabel: "Read More",
} as const;

export const featuredBlogArticle = {
  ...featuredBlog,
  showTableOfContents: true,
  lastUpdated: "December 18, 2026",
  quickAnswer:
    "Digital marketing uses online channels (search, social, email, content) to attract, engage, and convert customers. It outperforms traditional marketing by enabling precise audience targeting, real-time analytics, and measurable ROI. The four core pillars are SEO, website development, content writing, and social media marketing.",
  intro:
    "In the digital-ages of today, customers use online channels to discover a business, to compare services and to make decisions before they purchase. They start their journey online when they search on Google, visit websites or scroll through social media. That's why digital marketing is one of the most effective ways for companies to boost visibility, draw in customers, and ensure sustainable growth.",
  sections: [
    {
      heading: "The Digital Shift Every Business Must Understand",
      body: "Digital marketing is the marketing of products, services or brands using one or more electronic media, including mobile and search engines, websites, social media and digital content. It provides several advantages over traditional marketing methods, such as the ability to target specific audiences, track results in real-time, and adjust strategies for improved performance and return.",
    },
    {
      heading: "Why Businesses Are Investing in Digital Marketing",
      bullets: [
        "Improved online presence",
        "Improved audience segmentation",
        "Measurable outcomes and analytics",
      ],
    },
    {
      heading: "Why Some Businesses Grow Faster Online Than Others",
      body: "Today's consumers research online before making decisions. Having a robust online presence can help businesses establish trust, attract new customers, and remain competitive in an overcrowded market. With a digital marketing budget, businesses can see an increased number of leads, enhance their customer engagement, and achieve sustainable growth.",
    },
    {
      heading: "How It Creates Business Growth",
      bullets: [
        "Builds trust and credibility",
        "Generates quality leads",
        "Supports business growth",
      ],
    },
    {
      heading: "The Four Core Components",
      subsections: [
        {
          heading: "1. Search Engine Optimization (SEO)",
          body: "SEO can improve your website's placement on search engines such as Google, which makes it easier for your customers to find you online. By adapting the right SEO strategy, you can enhance your visibility, drive organic traffic to your website, and boost the likelihood of converting visitors into customers.",
          subsections: [
            {
              heading: "What Makes SEO Powerful?",
              bullets: [
                "Keyword optimization",
                "Technical SEO",
                "Quality content",
                "Link building",
                "User experience",
              ],
            },
          ],
        },
        {
          heading: "2. Website Development",
          body: "The website is the backbone of a business. It should be quick, responsive, secure and user-friendly. A professional site design improves customer experience, promotes trust and helps with all other online marketing activities.",
          subsections: [
            {
              heading: "What Every High-Performing Website Needs:",
              bullets: [
                "Mobile responsiveness",
                "Fast loading speed",
                "Secure architecture",
                "User-friendly design",
                "Conversion-focused structure",
              ],
            },
          ],
        },
        {
          heading: "3. Content Writing",
          body: "Content writing is used to help your business convey a message, educate your customers, and build your reputation in your field. Quality writing increases engagement, helps with SEO, and prompts users to take action.",
          subsections: [
            {
              heading: "Why Great Content Delivers Results:",
              bullets: [
                "Website content",
                "Blog writing",
                "Service pages",
                "SEO optimization",
                "Brand messaging",
              ],
            },
          ],
        },
        {
          heading: "4. Social Media Marketing",
          body: "Social media marketing allows businesses to reach and engage their customers directly, establish brand recognition, and create customer relationships. Businesses can boost their visibility and keep a solid online presence with consistent and engaging content.",
          subsections: [
            {
              heading: "How Social Media Strengthens Your Brand",
              bullets: [
                "Audience engagement",
                "Brand awareness",
                "Content promotion",
                "Community building",
                "Customer interaction",
              ],
            },
          ],
        },
      ],
    },
    {
      heading: "Key Takeaways",
      bullets: [
        "SEO boosts search visibility and enhances organic traffic.",
        "A professional website gains good impression and facilitates conversion.",
        "Good content creates trust and authority and it engages customers.",
        "Social media marketing helps build brand visibility and engagement with customers.",
      ],
    },
  ] satisfies readonly BlogArticleSection[],
  faqs: [
    {
      question: "What is digital marketing?",
      answer:
        "Digital marketing is the promotion of products, services, or brands using online channels such as search engines, social media, email, websites, and mobile apps. It enables precise targeting, real-time measurement, and data-driven optimization.",
    },
    {
      question: "Why is digital marketing important for business growth?",
      answer:
        "Most customers start their buying journey online. Digital marketing meets them where they are, builds trust through valuable content, and converts interest into leads and sales with measurable ROI.",
    },
    {
      question: "What are the main types of digital marketing?",
      answer:
        "The four core pillars are SEO (search visibility), website development (conversion foundation), content writing (trust and authority), and social media marketing (engagement and brand awareness).",
    },
    {
      question: "How long does SEO take to show results?",
      answer:
        "SEO typically takes 3-6 months for meaningful results, depending on competition, site authority, and technical health. It's a long-term investment that compounds over time.",
    },
    {
      question: "Do I need a website for digital marketing?",
      answer:
        "Yes. Your website is the central hub where all digital marketing channels drive traffic. It must be fast, secure, mobile-friendly, and conversion-optimized to maximize ROI.",
    },
    {
      question: "How much should I budget for digital marketing?",
      answer:
        "Budgets vary by industry and goals. B2B companies often spend 5-10% of revenue; B2C can be higher. Start with clear goals, test channels, and scale what works based on cost-per-acquisition.",
    },
    {
      question: "Can I do digital marketing myself?",
      answer:
        "You can start with basics (Google Business Profile, social profiles, content). For competitive results, most businesses benefit from specialist expertise in SEO, paid ads, and conversion optimization.",
    },
  ],
  relatedLinks: [
    { label: "Five 15-Minute Audits That Reveal Why Your Website Is Losing Customers", href: "/blogs/five-15-minute-audits-website-losing-customers/" },
    { label: "Multi-Cloud vs Hybrid Cloud: Which Strategy Is Right for Your Business?", href: "/blogs/multi-cloud-vs-hybrid-cloud-2026/" },
    { label: "Byte Infomedia Digital Marketing Services", href: "/digital-marketing/" },
  ],
  sources: [
    { label: "Google Search Central - SEO Starter Guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide", date: "2026" },
    { label: "HubSpot State of Marketing Report", url: "https://www.hubspot.com/state-of-marketing", date: "2026" },
    { label: "Content Marketing Institute - Annual Research", url: "https://contentmarketinginstitute.com/research/", date: "2026" },
    { label: "Statista - Digital Advertising Market", url: "https://www.statista.com/markets/415/digital-advertising/", date: "2026" },
  ],
} as const;

export const blogPosts = [
  websiteAuditsBlog,
  featuredBlog,
  cloudServicesBlog,
  aiSearchBlog,
  multiCloudHybridCloudBlog,
  managedServicesBlog,
] as const;
export const blogArticles = {
  [websiteAuditsBlog.slug]: websiteAuditsBlogArticle,
  [featuredBlog.slug]: featuredBlogArticle,
  [cloudServicesBlog.slug]: cloudServicesBlogArticle,
  [aiSearchBlog.slug]: aiSearchBlogArticle,
  [multiCloudHybridCloudBlog.slug]: multiCloudHybridCloudBlogArticle,
  [managedServicesBlog.slug]: managedServicesBlogArticle,
} as const;

export function getBlogNavigation(slug: string) {
  const index = blogPosts.findIndex((post) => post.slug === slug);

  return {
    previous: index > 0 ? blogPosts[index - 1] : null,
    next: index >= 0 && index < blogPosts.length - 1 ? blogPosts[index + 1] : null,
  };
}

export type BlogPost = (typeof blogPosts)[number];
export type BlogArticle = (typeof blogArticles)[keyof typeof blogArticles];

export { aiSearchBlog, aiSearchBlogArticle } from "@/data/ai-search-blog";
export { cloudServicesBlog, cloudServicesBlogArticle } from "@/data/cloud-services-blog";
export { websiteAuditsBlog, websiteAuditsBlogArticle } from "@/data/website-audits-blog";
export {
  multiCloudHybridCloudBlog,
  multiCloudHybridCloudBlogArticle,
} from "@/data/multi-cloud-hybrid-cloud-blog";
export {
  managedServicesBlog,
  managedServicesBlogArticle,
} from "@/data/managed-services-blog";