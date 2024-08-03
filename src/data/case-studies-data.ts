import { nanoid } from "nanoid";
import { caseStudyTypes } from "@/types/all-types";

const caseStudy1: caseStudyTypes = {
    id: 1,
    bannerImg: "/case-studies-banner/casestudy-1.jpg",
    resultImage: "/case-studies-result/result-1.png",
    headings: [
      {
        title: "About Health and Wellness Coaching Platform",
        description: {
          simple: "I worked with a health and wellness coaching platform that connected health coaches and wellness experts with individuals seeking personal health improvements and lifestyle changes. The company was based in the UK, and the platform was active globally. They offered a monthly subscription plan and one-on-one coaching sessions."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "Grow Subscribers",
          bold: "My major objectives were to increase the number of subscribers as well as increase subscriber retention."
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "Poor UX/UI",
            "No marketing strategy in place",
            "No active social media accounts",
            "No ad assets"
          ]
        }
      },
      {
        title: "My Approach",
        description: {
          simple: "I approached the problem from the root cause and started working on the customer experience. I improved the navigation of the platform by revamping the design of the website."
        },
        subHeadings: [
          {
            title: "Steps of Implementation",
            description: {
              bullet: [
                "Setting up social media and ad accounts",
                "Creating ad assets (videos, banners)",
                "Setting up tracking",
                "Creating landing pages",
                "Creating lead magnets",
                "Crafting and setting up email campaigns"
              ]
            }
          },
          {
            title: "Initiation and Testing",
            description: {
              bullet: [
                "Testing various ad platforms and identifying which worked best for the platform.",
                "Testing different ad types and identifying which worked best.",
                "Testing various audiences and finding the ones that got the best results.",
                "Testing various ad content and identifying the winners."
              ]
            }
          }
        ]
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Awareness: The focus at this stage was to generate awareness for the platform, using site traffic and various awareness campaigns to attract the maximum number of visitors.",
            "Interest: Once the visitors showed interest in the platform, I used retargeting ads to further kindle their interest.",
            "Intent: After the interest phase, I offered visitors the chance to download the lead magnet and provide their email IDs to become a lead, allowing me to contact them further on a more personalized level, i.e., via emails.",
            "Purchase: Once I started getting email IDs, I used email campaigns and automation to turn leads into paying customers.",
            "Loyalty/Retention: Email campaigns in newsletter formats, webinars, and excellent customer support ensured customer loyalty and retention."
          ]
        }
      },
      {
        title: "Results — I Achieved",
        description: {
          bullet: [
            "Subscribers in 1st Month: 1,800",
            "Subscribers in 2nd Month: 4,500",
            "Subscribers in 3rd Month: 8,700",
            "Subscribers in 4th Month: 18,791"
          ]
        }
      }
    ]
  }

const caseStudy2: caseStudyTypes = {
    id: 2,
    bannerImg: "/case-studies-banner/casestudy-2.jpg",
    resultImage: "/case-studies-result/result-2.png",
    headings: [
      {
        title: "About Email Marketing Tool",
        description: {
          simple: "I worked with an email marketing tool designed to help businesses create, send, and analyze email campaigns. The company was based in the UK and served clients worldwide. The tool offered features such as email templates, automation, analytics, and subscriber management, with both monthly and annual subscription plans."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "Grow Subscribers",
          bold: "My major objectives were to increase the number of subscribers as well as increase subscriber retention."
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "Poor UX/UI",
            "No marketing strategy in place",
            "No active social media accounts",
            "No ad assets"
          ]
        }
      },
      {
        title: "My Approach",
        description: {
          simple: "I approached the problem from the root cause and started working on the customer experience. I improved the navigation of the tool by revamping the design of the website."
        },
        subHeadings: [
          {
            title: "Steps of Implementation",
            description: {
              bullet: [
                "Setting up social media and ad accounts",
                "Creating ad assets (videos, banners)",
                "Setting up tracking",
                "Creating landing pages",
                "Creating lead magnets",
                "Crafting and setting up email campaigns"
              ]
            }
          },
          {
            title: "Initiation and Testing",
            description: {
              bullet: [
                "Testing various ad platforms and identifying which worked best for the tool.",
                "Testing different ad types and identifying which worked best.",
                "Testing various audiences and finding the ones that got the best results.",
                "Testing various ad content and identifying the winners."
              ]
            }
          }
        ]
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Awareness: The focus at this stage was to generate awareness for the email marketing tool, using site traffic and various awareness campaigns to attract the maximum number of visitors.",
            "Interest: Once the visitors showed interest in the tool, I used retargeting ads to further kindle their interest.",
            "Intent: After the interest phase, I offered visitors the chance to download the lead magnet and provide their email IDs to become a lead, allowing me to contact them further on a more personalized level, i.e., via emails.",
            "Purchase: Once I started getting email IDs, I used email campaigns and automation to turn leads into paying subscribers.",
            "Loyalty/Retention: Email campaigns in newsletter formats, special offers, and excellent customer support ensured customer loyalty and retention."
          ]
        }
      },
      {
        title: "Results — I Achieved",
        description: {
          bullet: [
            "Subscribers in 1st Month: 1,800",
            "Subscribers in 2nd Month: 4,500",
            "Subscribers in 3rd Month: 8,700",
            "Subscribers in 4th Month: 18,791"
          ]
        }
      }
    ]
  }
   const caseStudy3: caseStudyTypes = {
    id: 3,
    bannerImg: "/case-studies-banner/casestudy-3.jpg",
    resultImage: "/case-studies-result/result-3.png",
    headings: [
      {
        title: "Cosmetic Brand",
        description: {
          simple: "The client was a cosmetic brand that wanted to generate a consistent stream of online sales. They didn’t have a website or any previous data."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "Create & Increase Online Sales",
          bold: "The major objectives were to bring the conventional market to the online store, increase the number of sales, and ensure buyer retention."
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "No prior website or any online presence",
            "No pixel or any other data",
            "No ad accounts",
            "No strategy in place",
            "No ads or ad assets",
            "No email automation in place",
            "No testing and optimization procedure",
            "Get results within a 3-month campaign"
          ]
        }
      },
      {
        title: "My Approach",
        description: {
          simple: "My initial step was to come up with a complete marketing strategy. For that to happen, I began a comprehensive market search. After going through the websites of various cosmetic brands and competitors, I crafted a marketing strategy for the client."
        },
        subHeadings: [
          {
            title: "Steps of Implementation",
            description: {
              bullet: [
                "Designing the complete website",
                "Better navigation and buying experience using video tracking heat maps, etc.",
                "Implementation of Facebook pixel, mouse flow, GTM, etc.",
                "Setting up cart abandonment emails",
                "Setting up website abandonment banners",
                "Modification in ad targeting by creating and using audience personas",
                "Use of Lookalike (LAL) audiences",
                "Setting up retargeting and dynamic retargeting",
                "Proper setting up of campaigns by modifying frequency and relevance"
              ]
            }
          },
          {
            title: "Initiation & Testing",
            description: {
              bullet: [
                "Testing various ad platforms and identifying which worked best for the marketplace.",
                "Testing different ad types and identifying which worked best.",
                "Testing various audiences and finding the ones that got the best results.",
                "Testing various ad content and identifying the winners."
              ]
            }
          }
        ]
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Awareness/Top of Funnel: The focus at this stage was to generate awareness. For that purpose, I used site traffic, different awareness campaigns, lookalike audiences, and dynamic retargeting ads to reach maximum customers at the right time.",
            "Interest: Once the visitors showed interest in the platform, I used retargeting ads to further kindle their interest.",
            "Intent: After the interest phase, I offered visitors the chance to download the lead magnet and provide their email IDs to become a lead, allowing me to contact them further on a more personalized level, i.e., via emails.",
            "Purchase: Once I started getting email IDs, I used email campaigns and automation to turn leads into paying customers.",
            "Loyalty/Retention: Email campaigns in newsletter formats, webinars, and excellent customer support ensured customer loyalty and retention."
          ]
        }
      }
    ]
  }
  const caseStudy4: caseStudyTypes = {
    id: 4,
    bannerImg: "/case-studies-banner/casestudy-4.jpg",
    resultImage: "/case-studies-result/result-4.png",
    headings: [
      {
        title: "Client: E-Commerce Fashion Store",
        description: {
          simple: "The client had an e-commerce fashion store and wanted to increase the open rates of their emails from 10% to 20%. They aimed to generate 30% of their total revenue from email campaigns. They were using Klaviyo for their email marketing and automation efforts."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "The objectives were:",
          bullet: [
            "Increase email open rate",
            "Increase email click rate",
            "Get more ROI from email initiatives",
            "Identify the sweet spot for timings and frequency",
            "Get 30% of the total revenue from email marketing"
          ]
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "No segmentation",
            "No proper flows",
            "No list cleaning",
            "No email content strategy",
            "No style/design guide",
            "No clear customer personas",
            "No lead magnets",
            "No landing pages",
            "No ad account",
            "No pixel or tracking setup",
            "No optimization"
          ]
        }
      },
      {
        title: "Steps of Implementation",
        description: {
          bullet: [
            "Email automation setup",
            "Creation and updating of flows",
            "Modification and testing of frequency, relevance, etc.",
            "Segmentation",
            "List cleaning",
            "Content strategy re-creation",
            "Creation of customer personas",
            "Content creation",
            "Properly branded designing",
            "Creation of personalized email campaigns",
            "Messaging emails for each major segment"
          ]
        }
      },
      {
        title: "Initiation & Testing",
        description: {
          bullet: [
            "List gathering: opt-in page, forms, offers or campaigns",
            "Landing pages: specifically for email-driven clicks",
            "Newsletter Template",
            "“Blast” template – offer campaign",
            "Autoresponder or triggered campaigns",
            "Transactional notices",
            "Subject line or “from” name test",
            "Mobile test",
            "Social test"
          ]
        }
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Segmentation: I created a separate list for each major audience segment.",
            "Personalization: I crafted personalized content for each major segment.",
            "Feedback: I modified my segments and content according to the response I received.",
            "Testing: I tested various times, frequencies, subject lines, and content types."
          ]
        }
      }
    ]
  }
  const caseStudy5: caseStudyTypes = {
    id: 5,
    bannerImg: "/case-studies-banner/casestudy-5.jpg",
    resultImage: "/case-studies-result/result-5.png",
    headings: [
      {
        title: "Client: Education Platform",
        description: {
          simple: "The client had an online education platform and wanted to build an email list of potential students via lead generation. After that, they aimed to convert this email list into paying students. The client was expecting a decrease in cost per lead and an increase in conversion rate within 5 months."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "Generate More Leads and Convert Them into Students",
          bold: "The major objectives were to increase the number of leads and convert them into students."
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "No funnel was set up",
            "No ad accounts",
            "No market research",
            "No marketing strategy",
            "No upsells/downsells were set up",
            "Results within 3 months of the campaign"
          ]
        }
      },
      {
        title: "My Approach",
        description: {
          simple: "I revamped the website and designed it for the purpose of lead generation. I created landing pages that had lead magnets to capture leads. I studied and created the attributes of the target audience, designed the buyer personas, crafted the marketing campaigns, studied the ad assets of competitors, and developed a comprehensive marketing strategy."
        },
        subHeadings: [
          {
            title: "Steps of Implementation",
            description: {
              bullet: [
                "Setting up social media and ad accounts",
                "Creating ad assets (videos, banners)",
                "Setting up tracking",
                "Creating landing pages",
                "Creating lead magnets",
                "Crafting and setting up email campaigns"
              ]
            }
          },
          {
            title: "Initiation & Testing",
            description: {
              bullet: [
                "Testing various ad platforms and identifying which worked best for the client",
                "Testing different ad types and identifying which worked best",
                "Testing various audiences and finding the ones that got the best results",
                "Testing various ad content and identifying the winners that could give the desired results"
              ]
            }
          }
        ]
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Awareness: The focus at this stage was to generate awareness. For that purpose, I used paid traffic ads and different awareness campaigns to get the maximum number of visitors and eyeballs to the site.",
            "Interest: Once the visitors showed interest in the platform, I used retargeting ads to further kindle their interest.",
            "Intent: After the interest phase, I offered the visitors the opportunity to download my lead magnet and provide their email IDs to become a lead, so I could contact them further on a more personalized level, i.e., via emails.",
            "Purchase: Once I started getting email IDs, I used email campaigns and automation to turn leads into paying students.",
            "Loyalty/Retention: Email campaigns in newsletter formats, webinars, and good customer support ensured customer loyalty and retention."
          ]
        }
      }
    ]
  }
  const caseStudy6: caseStudyTypes = {
    id: 6,
    bannerImg: "/case-studies-banner/casestudy-6.jpg",
    resultImage: "/case-studies-result/result-6.png",
    headings: [
      {
        title: "Client: Men's Fashion Clothing Brand",
        description: {
          simple: "The client was a men’s fashion clothing brand looking to increase their online sales and generate more ROI from their marketing spend."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "Generate More Sales & ROI",
          bold: "The major objectives were to increase the number of sales as well as increase buyer retention."
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "The website wasn’t optimized for maximum conversions.",
            "Results within two weeks of the campaign.",
            "Dynamic retargeting wasn’t set up.",
            "Initial targeting wasn’t effective.",
            "There was no testing procedure.",
            "There was no ad optimization.",
            "There were no email marketing initiatives.",
            "They had confusing navigation on the website."
          ]
        }
      },
      {
        title: "My Approach",
        description: {
          simple: "I began the process by testing various audience segments, ad creatives, and copies. I used the Facebook pixel to create various lookalike audiences and custom audiences and began the ad optimization process. Additionally, I started setting up email marketing initiatives."
        },
        subHeadings: [
          {
            title: "Steps of Implementation",
            description: {
              bullet: [
                "Researching and identifying relevant audience segments.",
                "Creating lookalike audiences.",
                "Setting up and starting retargeting ads.",
                "Modification in ad targeting by using audience personas.",
                "Setting up cart abandonment emails.",
                "Use of lookalike audiences.",
                "Setting up dynamic retargeting.",
                "Proper setting up of campaigns by modifying frequency and relevance."
              ]
            }
          },
          {
            title: "Initiation & Testing",
            description: {
              bullet: [
                "Testing various ad creatives and copies.",
                "Testing different ad types and identifying which worked best.",
                "Testing various audiences and finding the ones that got the best results.",
                "Testing various emails for timing and frequency."
              ]
            }
          }
        ]
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Awareness: The focus at this stage was to generate sales and for that purpose, I used paid ads, different awareness campaigns, lookalike audiences, and dynamic retargeting ads to reach maximum customers at the right time to increase sales and profitability of the business.",
            "Interest: Once the visitors showed interest in the e-commerce store, I used retargeting ads to further kindle their interest.",
            "Intent: After the interest phase, I targeted the visitors to buy the product and get their contact information (i.e., email IDs) and become a customer so that I could contact them further on a more personalized level, i.e., via emails.",
            "Purchase: Once I started getting contact information, I used email campaigns, automation, and retargeting ads to turn them into recurring paying customers to increase the ROI.",
            "Loyalty/Retention: Email campaigns, retargeting, and good customer support ensured customer loyalty and retention."
          ]
        }
      }
    ]
  }
  const caseStudy7: caseStudyTypes = {
    id: 7,
    bannerImg: "/case-studies-banner/casestudy-7.jpg",
    resultImage: "/case-studies-result/result-7.png",
    headings: [
      {
        title: "Client: Real Estate – Client Acquisition",
        description: {
          simple: "The client intended to promote their real estate services. This required grabbing customers’ attention to lead them to a landing page. On the landing page, their goal was to have potential clients either book a call with them or download a PDF. They needed to run an ad campaign to communicate with individuals interested in buying or investing in real estate."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "The core objectives were:",
          bullet: [
            "Generate leads",
            "Convert the maximum number of leads into clients",
            "Retain these clients"
          ]
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "No strategy",
            "No ad accounts",
            "No history of marketing data",
            "No advertisements",
            "No setup for tracking"
          ]
        }
      },
      {
        title: "My Approach",
        description: {
          simple: "I examined and assessed the needs and challenges of the target audience, studied the previous marketing assets, analyzed the marketing initiatives of competitors, and designed a clear marketing strategy to transform potential prospects into leads."
        },
        subHeadings: [
          {
            title: "Steps of Implementation",
            description: {
              bullet: [
                "Designed landing pages",
                "Created lead magnets for the landing pages",
                "Commenced ad campaigns using LinkedIn and other platforms",
                "Ads attracted the target audience",
                "The target audience was redirected to the landing page",
                "From there, they provided their contact information to get lead magnets (e-book, free trial)",
                "Afterwards, I started email campaigns and nurturing tactics"
              ]
            }
          },
          {
            title: "Testing",
            description: {
              bullet: [
                "Different social media platforms to determine which worked best for this particular product.",
                "Various ads to see which provided the most engagement.",
                "Different target audiences to identify which specific audience required the product.",
                "Different landing pages and lead magnets."
              ]
            }
          }
        ]
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Awareness: At this stage, I used paid traffic advertisements and various awareness initiatives to attract as many visitors and eyes as possible to the website.",
            "Interest: Once visitors showed interest in the marketplace, I used retargeting ads to further kindle their interest.",
            "Intent: After the interest phase, I offered the site visitors the option to become leads by downloading my lead magnet, providing me with their email IDs, and becoming a lead. This allowed me to communicate with them in the future on a more personalized basis, specifically through email.",
            "Purchase: After receiving their email IDs, I turned leads into clients by using email campaigns.",
            "Loyalty/Retention: Customer loyalty and retention were ensured by email marketing campaigns presented in newsletter formats, webinars, and providing excellent support to customers."
          ]
        }
      }
    ]
  }
  const caseStudy8: caseStudyTypes = {
    id: 8,
    bannerImg: "/case-studies-banner/casestudy-8.jpg",
    resultImage: "/case-studies-result/result-8.png",
    headings: [
      {
        title: "Client: Agency",
        description: {
          simple: "I wanted to build an email list of potential members through lead generation and then convert this list into paying gym members."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "Generate More Leads and Convert Them into Members",
          bold: "The primary objectives were to increase ROI on ad spend, show results within 5 months, increase the number of leads, increase conversion rate, create landing pages for conversion, create landing pages for awareness."
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "No lead magnets",
            "No landing pages",
            "No ad account",
            "No pixel or tracking setup",
            "No optimization",
            "Unclear buyers' persona"
          ]
        }
      },
      {
        title: "My Approach",
        description: {
          simple: "I developed a strategy to attract more leads by revamping the website and creating effective landing pages. Changes were made to bring in more leads and convert them into high-paying gym members."
        },
        subHeadings: [
          {
            title: "Steps of Implementation",
            description: {
              bullet: [
                "Targeted traffic campaigns using lead magnets to collect contact information of potential members.",
                "Addition of Google Ads search campaigns to the marketing mix.",
                "Design and delivery of email marketing campaigns in newsletter formats.",
                "Modification of ad targeting by creating and using audience personas.",
                "Setting up re-targeting.",
                "Proper setup of campaigns by adjusting frequency, relevance, etc."
              ]
            }
          },
          {
            title: "Initiation & Testing",
            description: {
              bullet: [
                "Identifying and testing ad platforms to see which worked best for my gym niche.",
                "Testing different ad types and determining which ones performed best.",
                "Testing various audiences to find the ones that delivered the best results.",
                "Testing various ad content to identify which ads brought the desired results."
              ]
            }
          }
        ]
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Awareness: Ran Google search ads, Facebook traffic ads, and used lead magnets to collect contact information of potential members.",
            "Interest: Used retargeting ads to further engage visitors who showed interest in the lead magnets.",
            "Intent: Added visitors who downloaded lead magnets to my email marketing automation sequences to nurture them into becoming members.",
            "Loyalty/Retention: Ensured customer loyalty and retention through email campaigns, webinars, automation, and excellent customer support."
          ]
        }
      }
    ]
  }
  const caseStudy9: caseStudyTypes = {
    id: 9,
    bannerImg: "/case-studies-banner/casestudy-9.jpg",
    resultImage: "/case-studies-result/result-9.png",
    headings: [
      {
        title: "Client: SaaS Tool",
        description: {
          simple: "I operated a SaaS platform that provided a specific function or service. The platform, based in the UK, served users worldwide. It offered a subscription-based model with monthly plans and transaction-based fees."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "The primary aims were to increase the number of subscribers, improve subscriber retention rates, enhance ROI, generate revenue within three months, and sustain long-term success."
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "Poor UX/UI",
            "Lack of a marketing strategy",
            "Absence of social media and ad accounts",
            "No existing ads",
            "No previous marketing data",
            "Lack of tracking setup",
            "No defined customer personas"
          ]
        }
      },
      {
        title: "My Approach",
        description: {
          simple: "To generate leads, I focused on attracting potential clients through targeted advertising campaigns. I created landing pages with lead magnets to capture leads and conducted thorough research to define the target demographic, develop a buyer persona, and formulate a comprehensive marketing strategy."
        },
        subHeadings: [
          {
            title: "Steps of Implementation",
            description: {
              bullet: [
                "Launching LinkedIn ad campaigns",
                "Designing landing pages",
                "Creating lead magnets for the landing pages",
                "Producing ad assets (Video Banners)",
                "Directing ads to attract the target audience to the landing page",
                "Collecting contact information from visitors",
                "Providing lead magnets",
                "Initiating email marketing campaigns"
              ]
            }
          },
          {
            title: "Testing",
            description: {
              bullet: [
                "Evaluating the target audience",
                "Using various social media platforms",
                "Testing content to identify what triggered more engagement",
                "Focusing on content that attracted more customers"
              ]
            }
          }
        ]
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Awareness: Used paid traffic advertisements to attract potential customers to the landing page.",
            "Interest: Employed re-targeting ads to maintain visitor interest.",
            "Intent: Collected email addresses and contact information from interested visitors. Provided lead magnets and used the collected emails for further communication.",
            "Purchase: Used email campaigns to keep customers updated and convert leads into paying subscribers.",
            "Loyalty/Retention: Retained customers through newsletter email campaigns, webinars, and excellent customer support."
          ]
        }
      }
    ]
  }
  const caseStudy10: caseStudyTypes = {
    id: 10,
    bannerImg: "/case-studies-banner/casestudy-10.jpg",
    resultImage: "/case-studies-result/result-10.png",
    headings: [
      {
        title: "Client: HVAC Service",
        description: {
          simple: "With the HVAC service established, the client needed an effective way to market their offerings, which range from maintenance services to system installations. They sought to attract the attention of property managers and business owners but lacked a comprehensive marketing strategy, ad assets, landing pages, lead magnets, ad account setup, and tracking."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "The primary objectives were to develop a steady stream of leads, achieve the minimum cost per lead, and increase the conversion rate (i.e., turning leads into paying clients)."
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "Lack of a marketing strategy",
            "Absence of social media outreach",
            "No ads setup",
            "Need for a structured marketing plan",
            "No prior marketing data",
            "No defined customer personas",
            "Lack of tracking setup"
          ]
        }
      },
      {
        title: "My Approach",
        description: {
          simple: "I assessed the needs and challenges of the target audience, developed buyer personas, researched the competition’s advertising assets, evaluated existing ad accounts, and formulated a thorough marketing strategy."
        },
        subHeadings: [
          {
            title: "Steps of Implementation",
            description: {
              bullet: [
                "Highly customized landing pages",
                "Lead magnets for the landing pages",
                "LinkedIn and other social media ad campaigns",
                "Email campaigns and automation sequences"
              ]
            }
          },
          {
            title: "Process",
            description: {
              bullet: [
                "LinkedIn ads attracted the target audience.",
                "The audience was directed to the landing pages.",
                "Visitors provided their contact information in exchange for lead magnets.",
                "Initiated email marketing campaigns for nurturing and conversions."
              ]
            }
          },
          {
            title: "Testing",
            description: {
              bullet: [
                "Different social media platforms",
                "Various audience segments",
                "Ad content (i.e., creatives, copy, etc.)",
                "Different landing pages and lead magnets"
              ]
            }
          }
        ]
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Awareness: Initiated a traffic campaign to direct the target audience to the landing page.",
            "Interest: Used retargeting ads to further engage visitors who showed interest in the lead magnets.",
            "Intent: Collected email addresses in exchange for lead magnets and added visitors to email marketing automation sequences to nurture them towards making a purchase.",
            "Purchase: Utilized email campaigns, webinars, automation, and excellent customer support to ensure customer loyalty and retention after the purchase."
          ]
        }
      }
    ]
  }
  const caseStudy11: caseStudyTypes = {
    id: 11,
    bannerImg: "/case-studies-banner/casestudy-11.jpg",
    resultImage: "/case-studies-result/result-11.png",
    headings: [
      {
        title: "Client: eCommerce Store",
        description: {
          simple: "The client operates an eCommerce store specializing in a variety of products. They sought to enhance their sales and customer engagement through targeted email marketing campaigns using Mailchimp."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "The primary goals were to generate more leads, increase sales and conversions for the eCommerce store, and enhance customer engagement and retention."
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "No marketing strategy",
            "No ads setup",
            "No prior marketing data",
            "No buyer personas",
            "No tracking setup"
          ]
        }
      },
      {
        title: "My Approach",
        description: {
          simple: "To attract potential customers and drive sales, I implemented a strategy involving targeted ads to direct users to a dedicated landing page. This page featured lead magnets (e.g., free e-books or discounts) to capture contact information. Using this data, I executed email marketing campaigns through Mailchimp to nurture leads and boost sales."
        },
        subHeadings: [
          {
            title: "Steps of Implementation",
            description: {
              bullet: [
                "Designed and developed highly customized landing pages",
                "Created lead magnets to be featured on the landing pages",
                "Initiated social media ad campaigns on platforms such as Facebook, Instagram, YouTube, and Google",
                "Directed ads to attract interested customers",
                "Led them to the landing page via ad links",
                "Collected contact information (e.g., email addresses) from the landing page",
                "Used collected emails to launch targeted email marketing campaigns through Mailchimp"
              ]
            }
          },
          {
            title: "Testing",
            description: {
              bullet: [
                "Different social media platforms",
                "Various audience segments",
                "Ad content (e.g., creatives, copy)",
                "Different landing pages and lead magnets"
              ]
            }
          }
        ]
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Awareness: Launched traffic campaigns to drive potential customers to the landing page.",
            "Interest: Used retargeting ads to engage visitors who showed interest in the lead magnets.",
            "Intent: Collected email addresses from visitors who downloaded lead magnets and added them to Mailchimp automation sequences to nurture leads towards making a purchase.",
            "Purchase: Implemented email campaigns, automated sequences, and provided excellent customer support to convert leads into paying customers and ensure customer retention.",
            "Loyalty/Retention: Ensured ongoing customer loyalty through email newsletters, special offers, and consistent support."
          ]
        }
      }
    ]
  }
  const caseStudy12: caseStudyTypes = {
    id: 12,
    bannerImg: "/case-studies-banner/casestudy-12.jpg",
    resultImage: "/case-studies-result/result-12.png",
    headings: [
      {
        title: "Client: E-Learning Web Portal",
        description: {
          simple: "The client provides online courses for aspiring marketers and entrepreneurs. These online lectures, taught by professional instructors, aim to offer a comprehensive learning experience for students."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "The primary goals were to generate more leads, increase course enrollments and conversions, and enhance student engagement and retention."
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "No marketing strategy",
            "No ads setup",
            "No prior marketing data",
            "No buyer personas",
            "No tracking setup"
          ]
        }
      },
      {
        title: "My Approach",
        description: {
          simple: "To attract students and drive enrollments, I implemented a strategy involving targeted ads to direct users to a dedicated landing page. This page featured lead magnets (e.g., free e-books or course previews) to capture contact information. Using this data, I executed email marketing campaigns through Mailchimp to nurture leads and convert them into students."
        },
        subHeadings: [
          {
            title: "Steps of Implementation",
            description: {
              bullet: [
                "Designed and developed highly customized landing pages",
                "Created lead magnets to be featured on the landing pages",
                "Launched social media ad campaigns on platforms such as Facebook, Instagram, YouTube, and Google",
                "Directed ads to attract potential students",
                "Led them to the landing page via ad links",
                "Collected contact information (e.g., email addresses) from the landing page",
                "Used collected emails to launch targeted email marketing campaigns through Mailchimp"
              ]
            }
          },
          {
            title: "Testing",
            description: {
              bullet: [
                "Different social media platforms",
                "Various audience segments",
                "Ad content (e.g., creatives, copy)",
                "Different landing pages and lead magnets"
              ]
            }
          }
        ]
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Awareness: Launched traffic campaigns to drive potential students to the landing page.",
            "Interest: Used retargeting ads to engage visitors who showed interest in the lead magnets.",
            "Intent: Collected email addresses from visitors who downloaded lead magnets and added them to Mailchimp automation sequences to nurture leads towards course enrollment.",
            "Purchase: Implemented email campaigns, automated sequences, and provided excellent customer support to convert leads into paying students and ensure continued engagement.",
            "Loyalty/Retention: Ensured ongoing student loyalty through email newsletters, special offers, and consistent support."
          ]
        }
      }
    ]
  }
  const caseStudy13: caseStudyTypes = {
    id: 13,
    bannerImg: "/case-studies-banner/casestudy-13.jpg",
    resultImage: "/case-studies-result/result-13.png",
    headings: [
      {
        title: "Client: Restaurant",
        description: {
          simple: "The client operates a restaurant specializing in a diverse menu of gourmet dishes. They aimed to increase their customer base, boost reservations, and enhance overall engagement through effective email marketing campaigns using Klaviyo."
        }
      },
      {
        title: "Objective",
        description: {
          simple: "The primary goals were to generate more leads, increase restaurant reservations and sales, and enhance customer engagement and retention."
        }
      },
      {
        title: "Challenges",
        description: {
          bullet: [
            "No marketing strategy",
            "No ads setup",
            "No prior marketing data",
            "No customer personas",
            "No tracking setup"
          ]
        }
      },
      {
        title: "My Approach",
        description: {
          simple: "To attract potential diners and drive reservations, I implemented a strategy involving targeted ads to direct users to a dedicated landing page. This page featured lead magnets (e.g., special offers or discount vouchers) to capture contact information. Using this data, I executed email marketing campaigns through Klaviyo to nurture leads and convert them into customers."
        },
        subHeadings: [
          {
            title: "Steps of Implementation",
            description: {
              bullet: [
                "Designed and developed highly customized landing pages",
                "Created lead magnets (e.g., discount vouchers, special offers) to be featured on the landing pages",
                "Launched social media ad campaigns on platforms such as Facebook, Instagram, and Google",
                "Directed ads to attract potential diners",
                "Led them to the landing page via ad links",
                "Collected contact information (e.g., email addresses) from the landing page",
                "Used collected emails to launch targeted email marketing campaigns through Klaviyo"
              ]
            }
          },
          {
            title: "Testing",
            description: {
              bullet: [
                "Different social media platforms",
                "Various audience segments",
                "Ad content (e.g., creatives, copy)",
                "Different landing pages and lead magnets"
              ]
            }
          }
        ]
      },
      {
        title: "The Implementation Process",
        description: {
          bullet: [
            "Awareness: Launched traffic campaigns to drive potential diners to the landing page.",
            "Interest: Used retargeting ads to engage visitors who showed interest in the lead magnets.",
            "Intent: Collected email addresses from visitors who downloaded lead magnets and added them to Klaviyo automation sequences to nurture leads towards making a reservation.",
            "Purchase: Implemented email campaigns, automated sequences, and provided excellent customer support to convert leads into paying customers and encourage repeat visits.",
            "Loyalty/Retention: Ensured ongoing customer loyalty through Klaviyo email newsletters, special offers, and consistent engagement."
          ]
        }
      }
    ]
  }
  

export const caseStudyData:caseStudyTypes[] = [
    caseStudy1,
    caseStudy2,
    caseStudy3,
    caseStudy4,
    caseStudy5,
    caseStudy6,
    caseStudy7,
    caseStudy8,
    caseStudy9,
    caseStudy10,
    caseStudy11,
    caseStudy12,
    caseStudy13,
   
]