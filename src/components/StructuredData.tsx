import { Helmet } from 'react-helmet-async';

interface PersonSchemaProps {
  name: string;
  jobTitle: string;
  description: string;
  url: string;
  image?: string;
  sameAs?: string[];
}

interface FAQSchemaProps {
  questions: Array<{
    question: string;
    answer: string;
  }>;
}

interface WebPageSchemaProps {
  name: string;
  description: string;
  url: string;
  dateModified?: string;
}

// Dr. Kaufman's own public profiles. Brand sites are organizations he founded, not profiles.
export const KAUFMAN_PROFILES = [
  "https://www.linkedin.com/in/c-erick-kaufman-md-32a76b26",
  "https://www.doximity.com/pub/c-erick-kaufman-md",
  "https://www.youtube.com/@drerickkaufman",
  "https://npiregistry.cms.hhs.gov/provider-view/1013955400",
  "https://docsofcannabis.com/about/dr-erick-kaufman",
  "https://holisticallyrx.com/health-blog/author/c-erick-kaufman-md",
];

// Person Schema — one shared identity across pages
export const PersonSchema = ({ name, jobTitle, description, url, image, sameAs = KAUFMAN_PROFILES }: PersonSchemaProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://drerickkaufman.com/#person",
    "name": name,
    "jobTitle": jobTitle,
    "description": description,
    "url": url,
    "image": image,
    "sameAs": sameAs,
    "knowsAbout": [
      "Integrative Medicine",
      "Alternative Medicine", 
      "Medical Cannabis",
      "Holistic Healthcare",
      "Telehealth",
      "Functional Medicine"
    ],
    "alumniOf": [
      { "@type": "CollegeOrUniversity", "name": "University of Oklahoma College of Medicine" },
      { "@type": "CollegeOrUniversity", "name": "Oklahoma State University" }
    ],
    "founder": [
      { "@id": "https://holisticallyrx.com/#organization" },
      { "@id": "https://docsofcannabis.com/#organization" }
    ]
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

// FAQ Schema for AI Optimization
export const FAQSchema = ({ questions }: FAQSchemaProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": questions.map(q => ({
      "@type": "Question",
      "name": q.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": q.answer
      }
    }))
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

// WebPage Schema
export const WebPageSchema = ({ name, description, url, dateModified }: WebPageSchemaProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    "name": name,
    "description": description,
    "url": url,
    "dateModified": dateModified || new Date().toISOString(),
    "inLanguage": "en-US",
    "isPartOf": {
      "@type": "WebSite",
      "@id": "https://drerickkaufman.com/#website",
      "name": "Dr. Erick Kaufman, MD",
      "url": "https://drerickkaufman.com"
    }
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

// WebSite Schema with Search Action
export const WebSiteSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://drerickkaufman.com/#website",
    "name": "Dr. Erick Kaufman, MD",
    "description": "Education and authority hub for functional medicine, integrative care, and medical cannabis. Care is delivered by independent licensed providers.",
    "url": "https://drerickkaufman.com",
    "inLanguage": "en-US",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://drerickkaufman.com/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    "publisher": {
      "@type": "Person",
      "@id": "https://drerickkaufman.com/#person",
      "name": "Dr. Erick Kaufman, MD"
    }
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};