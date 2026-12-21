/**
 * Per-page SEO, copied from the live site (capture/content/<page>.json and
 * capture/content/_structured-data.json) for the 15 English main pages.
 * BaseLayout reads this automatically from its `page` prop.
 *
 * - og:image / twitter:image point at self-hosted copies in public/og/.
 * - jsonLd is the VALID JSON-LD found on the live page (only /, /college,
 *   /preview-day and /visit have any). The broken blog-post template
 *   placeholders ({{QfWtZvkAd | unsafeRaw}}) were deliberately not copied.
 * - The live pages are also tagged robots "max-image-preview:large" and have
 *   hreflang links to /es/... (BaseLayout adds those).
 */
export interface PageSeo {
  title: string;
  description: string;
  canonical: string;
  /** Only set when different from title */
  ogTitle?: string;
  /** Only set when different from description */
  ogDescription?: string;
  ogType: string;
  /** Site-relative path to the share image (made absolute by BaseLayout) */
  ogImage: string;
  twitterCard: string;
  robots: string;
  jsonLd: Record<string, unknown>[];
}

export const seo = {
  "/": {
    "title": "Dreamer's Church | Non-Denominational Church in Austin, TX",
    "description": "Non-denominational church in Austin, TX. Join us Sundays at 9:30 & 11:30 AM, 10700 Anderson Mill Rd. Live Spanish translation at 11:30.",
    "canonical": "https://dreamerschurch.com/",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Church",
        "@id": "https://dreamerschurch.com/#church",
        "name": "Dreamer's Church",
        "url": "https://dreamerschurch.com/",
        "description": "Non-denominational church in Austin, TX. Sunday services at 9:30 and 11:30 AM with live Spanish translation at 11:30 AM.",
        "telephone": "+1-512-537-5871",
        "email": "admin@dreamers.church",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "10700 Anderson Mill Rd",
          "addressLocality": "Austin",
          "addressRegion": "TX",
          "postalCode": "78750",
          "addressCountry": "US"
        },
        "areaServed": "Austin, TX",
        "knowsLanguage": [
          "en",
          "es"
        ],
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Sunday",
            "opens": "08:45",
            "closes": "13:00"
          }
        ],
        "subOrganization": {
          "@id": "https://dreamerschurch.com/college#bible-college"
        },
        "sameAs": [
          "https://www.facebook.com/dreamerschurchatx",
          "https://www.instagram.com/dreamerschurchatx/",
          "https://www.youtube.com/@DreamersChurch"
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is a service like at Dreamer's Church?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can expect a welcoming environment, meaningful worship, and a practical message from the Bible. There’s no pressure to “have it all together.” Just come as you are, and our team will help you feel at home. Most services last about 90 minutes."
            }
          },
          {
            "@type": "Question",
            "name": "What should I wear?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Most people wear jeans at our church, including the pastors. We encourage you to dress as you feel most comfortable."
            }
          },
          {
            "@type": "Question",
            "name": "Do you have a kids' ministry?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, they're going to LOVE our Dreamer's Kids Ministry! We have a safe and creative environment created so your children will have an amazing time of worship, an age-distinctive message, with fun and games."
            }
          },
          {
            "@type": "Question",
            "name": "What kind of music do you play?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our worship songs are current, upbeat, and celebratory in nature. We like to sing praise and worship to glorify God. Some of the music is written by members of the Dreamer's Church band."
            }
          },
          {
            "@type": "Question",
            "name": "Do you have prayer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We have two options for prayer; First, we gather at 8:45 AM for all-church prayer to collectively pray all things Dreamer's Church. Second, we have personal prayer available for you during the worship time at both services."
            }
          },
          {
            "@type": "Question",
            "name": "Hay servicio en español?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ofrecemos traducción al español en vivo y reuniones en español bisemanales. Si el español es más cómodo para ti o tu familia, serás bienvenido y acompañado desde el momento en que llegues."
            }
          }
        ]
      }
    ]
  },
  "/beliefs": {
    "title": "What We Believe | Dreamer's Church Austin",
    "description": "Our core beliefs: the Bible, Jesus Christ, the Trinity, the Holy Spirit, baptism, and the church. Learn what Dreamer's Church in Austin believes.",
    "canonical": "https://dreamerschurch.com/beliefs",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": []
  },
  "/give": {
    "title": "Give Online | Dreamer's Church Austin",
    "description": "Give securely online or in our app, set up recurring gifts, or donate stock. Your generosity helps Dreamer's Church reach Austin and beyond.",
    "canonical": "https://dreamerschurch.com/give",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": []
  },
  "/prayer-and-fasting": {
    "title": "Prayer & Fasting | Dreamer's Church Austin",
    "description": "Join Dreamer's Church in Austin for seasons of prayer and fasting. Find devotionals, guides, and schedules to seek God together.",
    "canonical": "https://dreamerschurch.com/prayer-and-fasting",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": []
  },
  "/worship": {
    "title": "Worship | Dreamer's Church Austin",
    "description": "Experience Spirit-filled worship at Dreamer's Church in Austin and learn how to join the worship community.",
    "canonical": "https://dreamerschurch.com/worship",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": []
  },
  "/small-groups": {
    "title": "Small Groups in Austin | Dreamer's Church",
    "description": "Join a small group at Dreamer's Church in Austin. Build real friendships and grow through a two-year discipleship pathway. Sign up online.",
    "canonical": "https://dreamerschurch.com/small-groups",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": []
  },
  "/events": {
    "title": "Upcoming Events | Dreamer's Church Austin",
    "description": "See upcoming events at Dreamer's Church in Austin, including small groups, water baptism, Encounter Day, and youth camp. Register online.",
    "canonical": "https://dreamerschurch.com/events",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": []
  },
  "/spanish": {
    "title": "Iglesia Cristiana en Austin | Dreamer's Church en Español",
    "description": "Bienvenido a Dreamer's Church en Austin, TX. Traducción en vivo al español los domingos a las 11:30 AM en 10700 Anderson Mill Rd.",
    "canonical": "https://dreamerschurch.com/spanish",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": []
  },
  "/college": {
    "title": "Dreamer's Bible College | Austin, TX",
    "description": "Dreamer's Bible College in Austin offers 1, 2, and 4-year programs to grow in the Word, discover your calling, and serve in the local church.",
    "canonical": "https://dreamerschurch.com/college",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "EducationalOrganization",
        "@id": "https://dreamerschurch.com/college#bible-college",
        "name": "Dreamer's Bible College",
        "alternateName": "Dreamers Bible College",
        "url": "https://dreamerschurch.com/college",
        "description": "Dreamer's Bible College in Austin, Texas is a 1, 2 and 4 year program that helps students grow in the Word, discover their calling, and get hands-on experience serving in the local church, including two ministry trips within the United States.",
        "parentOrganization": {
          "@type": "Church",
          "name": "Dreamer's Church",
          "url": "https://dreamerschurch.com/"
        },
        "telephone": "+1-512-537-5871",
        "email": "admin@dreamers.church",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "10700 Anderson Mill Rd",
          "addressLocality": "Austin",
          "addressRegion": "TX",
          "postalCode": "78750",
          "addressCountry": "US"
        },
        "areaServed": "Austin, TX"
      }
    ]
  },
  "/blog": {
    "title": "Blog | Dreamer's Church Austin",
    "description": "Messages, church updates, and faith resources from Dreamer's Church in Austin, Texas. Grow in your faith throughout the week.",
    "canonical": "https://dreamerschurch.com/blog",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": []
  },
  "/media": {
    "title": "Sermons & Media | Dreamer's Church Austin",
    "description": "Watch recent sermons, listen to worship music, and catch up on message series from Dreamer's Church in Austin, Texas.",
    "canonical": "https://dreamerschurch.com/media",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": []
  },
  "/next-steps": {
    "title": "Next Steps: Get Connected | Dreamer's Church Austin",
    "description": "New to Dreamer's Church? Next Steps helps you know God, find community, discover purpose, and make a difference through serving.",
    "canonical": "https://dreamerschurch.com/next-steps",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": []
  },
  "/preview-day": {
    "title": "Bible College Preview Day | Dreamer's Church Austin",
    "description": "Free Bible College Preview Day on Feb 15 in Austin. Sit in on classes, meet teachers and students, and ask questions. Ages 16+. Register now.",
    "canonical": "https://dreamerschurch.com/preview-day",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Event",
        "name": "Dreamer's Bible College Preview Day",
        "description": "A free full-day experience of Bible College life at Dreamer's Church in Austin. Sit in on classes, meet teachers and current students, spend time with the leadership team, and ask your questions. Open to anyone age 16 and up. Registration is required and space is limited.",
        "startDate": "2027-02-15T09:00:00-06:00",
        "endDate": "2027-02-15T15:00:00-06:00",
        "eventStatus": "https://schema.org/EventScheduled",
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "isAccessibleForFree": true,
        "typicalAgeRange": "16-",
        "url": "https://dreamerschurch.com/preview-day",
        "location": {
          "@type": "Place",
          "name": "Dreamer's Church",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "10700 Anderson Mill Rd",
            "addressLocality": "Austin",
            "addressRegion": "TX",
            "postalCode": "78750",
            "addressCountry": "US"
          }
        },
        "organizer": {
          "@type": "Church",
          "name": "Dreamer's Church",
          "url": "https://dreamerschurch.com/"
        },
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": "https://dreamerschurch.com/preview-day"
        }
      }
    ]
  },
  "/visit": {
    "title": "Visit Dreamer's Church | Sunday Times & What to Expect",
    "description": "Planning your first visit? Sunday services at 9:30 & 11:30 AM, free coffee, kids' ministry, and what to wear. 10700 Anderson Mill Rd, Austin.",
    "canonical": "https://dreamerschurch.com/visit",
    "ogType": "website",
    "ogImage": "/og/mSlIM9SOBxUbkT4u6RLcNGFlk.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What should I wear?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Most people at our church, including the pastors, wear jeans. Please dress however you feel most comfortable."
            }
          },
          {
            "@type": "Question",
            "name": "Do you serve coffee?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We've got espresso, breakfast tacos, and great drip coffee! Grab a free cup before heading into the auditorium."
            }
          },
          {
            "@type": "Question",
            "name": "What about my kids?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Your kids will love Dreamer's Kids! It's a safe, fun space featuring high-energy worship, games, and lessons tailored just for them."
            }
          },
          {
            "@type": "Question",
            "name": "Do you have small groups?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sign up for a year-round small group at the Connect Center or click SMALL GROUPS."
            }
          },
          {
            "@type": "Question",
            "name": "How do I meet people?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Discover your church home at Next Steps! Sundays, right after both services (about 30 minutes). Childcare included."
            }
          },
          {
            "@type": "Question",
            "name": "What kind of music do you play?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We praise God through modern, celebratory worship, including original music written by the Dreamer's Church band."
            }
          },
          {
            "@type": "Question",
            "name": "How long is the service?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Services are 90 minutes. Join us for coffee and fellowship at 9:00 AM or 11:00 AM before our 9:30 and 11:30 AM services!"
            }
          },
          {
            "@type": "Question",
            "name": "Do you have prayer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Join our all-church prayer at 8:45 AM, or receive personal prayer during worship at either service."
            }
          },
          {
            "@type": "Question",
            "name": "Can I learn more about the church?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Join Next Steps right after both services (about 30 minutes) to hear our vision, meet our pastors, and ask questions. Snacks and childcare provided!"
            }
          }
        ]
      }
    ]
  },
  "/privacy-policy": {
    "title": "Privacy Policy | Dreamer's Church Austin",
    "description": "How Dreamer's Church in Austin, TX collects and uses information on dreamerschurch.com, including cookies and analytics tools.",
    "canonical": "https://dreamerschurch.com/privacy-policy",
    "ogType": "website",
    "ogImage": "/og/8V6XHMJ0rLwlRqu7C56nL72FdB4.webp",
    "twitterCard": "summary_large_image",
    "robots": "max-image-preview:large",
    "jsonLd": []
  }
} satisfies Record<string, PageSeo>;

export type PagePath = keyof typeof seo;

export function getSeo(path: string): PageSeo | undefined {
  return (seo as Record<string, PageSeo>)[path];
}
