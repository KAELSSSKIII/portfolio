import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, GithubLogo } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const techStackRef = useRef<HTMLDivElement>(null);
  const techGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });

    tl.fromTo(titleRef.current,
      { opacity: 0, y: 50, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power2.out' }
    )
      .fromTo(projectsRef.current?.children || [],
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out'
        }, '-=0.5'
      );

    // Tech Stack Animation
    const techTl = gsap.timeline({
      scrollTrigger: {
        trigger: techStackRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });

    techTl.fromTo(techStackRef.current?.querySelector('h3'),
      { opacity: 0, y: 50, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power2.out' }
    )
      .fromTo(techStackRef.current?.querySelector('p'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5'
      )
      .fromTo(techGridRef.current?.children || [],
        { opacity: 0, y: 30, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out'
        }, '-=0.3'
      );

    return () => {
      tl.kill();
      techTl.kill();
    };
  }, []);

  const projects = [
    {
      title: "FOLDER CREATION AND SUBTASK AUTOMATION",
      description: "No response, quoted and finished automation system with complex workflow paths for task management and folder organization. Eliminates manual work and reduces task setup time by 90%.",
      image: "/lovable-uploads/25ffaaed-e26a-4aea-8caa-68ef368de615.png",
      tech: ["Zapier", "Automation", "Workflows", "ASANA", "No-Code"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Google Form Responses Automation with Thank you feedback",
      description: "Automated workflow that captures Google Form responses, creates spreadsheet entries, and sends personalized thank you emails for seamless data collection and customer engagement. Increases response quality and customer satisfaction.",
      image: "/lovable-uploads/82c63777-7eef-4b26-8ef5-1bd2f30a3a98.png",
      tech: ["Zapier", "Google Forms", "Gmail", "Automation"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Lead Enrichment",
      description: "Automated lead enrichment system that gathers contact information, enriches data using Snov.io API, and distributes insights via Slack and Google Sheets. Reduces manual research time by 95% and improves lead qualification accuracy.",
      image: "/lovable-uploads/cdb50cd1-656d-4454-9f8e-077c802881bb.png",
      tech: ["Snov.io API", "Slack", "Webhooks", "Zapier", "Google Sheets", "ChatGPT"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Automated Export Account Transaction from Xero Upload Csv file to Asana",
      description: "Streamlined automation that exports account transactions from Xero, processes them through Google Sheets, and automatically uploads the formatted CSV data to Asana for seamless financial project management and tracking. Saves 10+ hours weekly on manual data entry.",
      image: "/lovable-uploads/2dba9961-cc4a-4d8a-b3a8-45d09e297999.png",
      tech: ["Make.com", "Google Sheets", "Xero", "Asana", "Automation"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Auto Sort Gmail Attachments on Drive",
      description: "Intelligent automation that monitors Gmail for attachments, uses ChatGPT to analyze and categorize them, then automatically organizes files into appropriate Google Drive folders with metadata tracking in Google Sheets. Eliminates manual file management completely.",
      image: "/lovable-uploads/f8718b5d-ac48-472b-9139-c3436305300d.png",
      tech: ["Make.com", "ChatGPT", "Gmail", "Google Drive", "Google Sheets"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Automated Content Repurposing using Zapier + AI",
      description: "Streamlines the process of turning video content into multi-platform digital assets through automation. Automatically transcribes videos using OpenAI, transforms transcripts into structured blog posts, and distributes content to multiple social media platforms like LinkedIn and Instagram. Increases content output by 500% with minimal effort.",
      image: "/lovable-uploads/0e18a67e-b1d5-411c-876d-e57549f097b1.png",
      tech: ["Zapier", "OpenAI", "Google Drive", "Social Media", "Automation"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Lead Generation Agent",
      description: "Intelligent lead generation workflow built with N8N that automates business data collection, email address discovery, and personalized outreach campaigns. Integrates Apify for web scraping, OpenAI for content generation, and Google Sheets for data management. Generates 1000+ qualified leads monthly with zero manual work.",
      image: "/lovable-uploads/88ff6d3f-2d37-48d6-bac8-de7142c35e18.png",
      tech: ["N8N", "Apify", "OpenAI", "Google Sheets", "Lead Generation"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Automated Booking and Reservation System",
      description: "Comprehensive resort booking automation system built with Lovable, N8N, and Supabase. Handles booking data processing, price computation, payment link generation, automated confirmations, payment reminders, and booking cancellations for seamless resort management. Reduces booking processing time from hours to seconds.",
      image: "/lovable-uploads/booking-system-workflow.png",
      tech: ["Lovable", "N8N", "Supabase", "Automation", "Payment Processing"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Law Offices of Nazanin Mazgani — Attorney Landing Page",
      description: "Professional landing page for a trusted California immigration, Social Security disability, and personal injury attorney with 15+ years of experience. Features service area cards, Google review badges, 98%+ success rate stats, attorney profile section, and multi-CTA layout (Schedule Consultation, Call 24/7, Email). Built for maximum lead conversion.",
      image: "/teams/NAZPROJECT.jpg",
      tech: ["Landing Page", "Web Design", "UI/UX", "Conversion Optimization"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Peptide-Masters",
      description: "Modern landing page for peptide amino acid products featuring a clean design, optimized user experience, and seamless product showcasing for health and wellness supplements. Built with modern web technologies for maximum performance and conversion rates.",
      image: "/lovable-uploads/Peptide-Masters.png",
      tech: ["Visual Studio Code", "Supabase"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Streaming Platform",
      description: "Advanced streaming platform with real-time capabilities, user management, and seamless content delivery. Features responsive design and optimized performance for an exceptional viewing experience across all devices.",
      image: "/lovable-uploads/streaming.png",
      tech: ["Visual Studio Code", "Supabase", "React"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "HVAC Service Business Automation Suite",
      description: "Multi-client automation suite built for 3 HVAC companies (AC AIR CARE, Fuller Services, SALT CO) connecting ServiceTitan field service CRM with WhatConverts lead tracking. Handles customer lookups, quote estimation, sold estimate processing, and bi-directional sales value synchronization. Deployed in production for active HVAC businesses.",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "ServiceTitan", "WhatConverts", "CRM Integration", "HVAC"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Automated Weekly HVAC Campaign Reporting",
      description: "Automated weekly performance reporting system for 5 HVAC service companies. Pulls data from CallRail phone tracking, Google Ads, Local Services Ads (LSA), and WhatConverts to generate comprehensive reports — with separate tracking for PPC vs LSA channels. Eliminates 8+ hours of manual reporting weekly per client.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "CallRail", "Google Ads", "WhatConverts", "Automation"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Website & WordPress QA Automation",
      description: "Comprehensive web and WordPress quality assurance automation built with N8N and Supabase. Features webhook-triggered testing, automated page validation, project/page tracking in PostgreSQL, rerun capabilities, and status monitoring. Enables continuous QA at scale without manual effort.",
      image: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&w=800&q=80",
      tech: ["N8N", "Supabase", "PostgreSQL", "WordPress", "QA Automation"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "2FA Security Code Extraction & Team Distribution",
      description: "Security automation workflow that monitors Gmail and SMS webhooks for incoming 2FA authentication codes, extracts codes using regex pattern matching via JavaScript, and automatically posts them to ClickUp with full metadata (sender, timestamp, contact). Eliminates manual code sharing and speeds up team access management.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
      tech: ["N8N", "Gmail", "ClickUp", "JavaScript", "Security Automation"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Google Ads Search Term Analyzer v2.0",
      description: "Advanced N8N workflow for Google Ads campaign management that analyzes search term reports, identifies high-performing keywords, flags irrelevant search terms, and automates campaign optimization recommendations — specifically tuned for HVAC service company ad accounts to maximize lead quality and minimize wasted spend.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      tech: ["N8N", "Google Ads", "Analytics", "HVAC", "PPC Optimization"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Website QA Automation with Supabase",
      description: "Standalone website QA automation powered by Supabase as the backend database. Accepts webhook triggers to start or rerun QA tests, normalizes project and page data, logs results into a Postgres database, and exposes a status-check endpoint — giving teams a fully automated, queryable QA pipeline.",
      image: "https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?auto=format&fit=crop&w=800&q=80",
      tech: ["N8N", "Supabase", "PostgreSQL", "Webhooks", "QA"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "WhatConverts & ServiceTitan Integration — AC AIR CARE",
      description: "Live bi-directional integration for AC AIR CARE connecting ServiceTitan field service CRM with WhatConverts lead tracking platform. Syncs customer records, quote values, and sales data in real time — ensuring marketing attribution and revenue reporting are always accurate and up to date.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "ServiceTitan", "WhatConverts", "CRM", "HVAC"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "WhatConverts & ServiceTitan Integration — Fuller Services",
      description: "Production integration for Fuller Services linking ServiceTitan's job management data to WhatConverts lead analytics. Automates lead attribution, quote syncing, and closed-deal reporting so the marketing team always knows which campaigns are generating real revenue.",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "ServiceTitan", "WhatConverts", "CRM", "HVAC"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "WhatConverts & ServiceTitan Integration — SALT CO",
      description: "Ready-to-deploy WhatConverts and ServiceTitan integration built for SALT CO. Handles full lead lifecycle — from initial customer lookup to quote creation to closed-deal reporting — bridging the gap between field service operations and digital marketing attribution.",
      image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "ServiceTitan", "WhatConverts", "Automation", "HVAC"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Weekly Campaign Report — Kinder in the Keys",
      description: "Automated weekly campaign performance report for Kinder in the Keys using CallRail phone tracking data. Features a critical fix separating Google Ads and Local Services Ads (LSA) metrics into distinct reporting channels — preventing data blending that was previously skewing ROI calculations.",
      image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "CallRail", "Google Ads", "LSA", "Reporting"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Weekly Campaign Report — We Love Junk",
      description: "Automated weekly performance reporting for We Love Junk integrating CallRail call tracking with Google Ads and LSA data. Implements the Google Ads / LSA separation fix to deliver clean, channel-specific performance data every week with zero manual effort.",
      image: "https://images.unsplash.com/photo-1543286386-2e659306cd6c?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "CallRail", "Google Ads", "LSA", "Reporting"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Weekly Campaign Report — Fuller Services",
      description: "Weekly automated campaign reporting for Fuller Services built without WhatConverts dependency. Pulls Google Ads and LSA data with proper channel separation, delivering a clean weekly snapshot of paid media performance directly to the team — saving 3–4 hours of manual reporting per week.",
      image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "Google Ads", "LSA", "Automation", "Reporting"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Weekly Campaign Report — Non-Stop Air Conditioning",
      description: "Fully automated weekly campaign report for Non-Stop Air Conditioning. Built without WhatConverts, pulling Google Ads and LSA performance data with the fixed channel-separation logic — ensuring accurate PPC vs LSA attribution reporting delivered automatically every week.",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "Google Ads", "LSA", "HVAC", "Reporting"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Weekly Campaign Report — SALT Service Co",
      description: "Automated weekly campaign performance report for SALT Service Co integrating WhatConverts lead data with Google Ads and LSA metrics. Delivers a comprehensive, channel-separated view of campaign ROI weekly — combining paid ad spend data with actual lead quality from WhatConverts.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "WhatConverts", "Google Ads", "LSA", "Reporting"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "ServiceTitan Customer Lookup Adapter",
      description: "Make.com automation that triggers on incoming lead events and performs real-time customer lookups in ServiceTitan CRM. Matches leads to existing customer records by phone or name, enriches the lead data with CRM history, and passes verified records downstream — deployed live for AC AIR CARE, Fuller Services, and SALT CO.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "ServiceTitan", "CRM", "Lead Matching", "HVAC"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Quote Estimate Adapter — Multi-Client",
      description: "Reusable Make.com blueprint that intercepts quote estimate events from ServiceTitan and reformats the payload for downstream systems. Standardizes quote data structure across 3 HVAC clients (AC AIR CARE, Fuller Services, SALT CO) enabling consistent reporting and CRM sync without per-client custom logic.",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "ServiceTitan", "API", "Data Mapping", "HVAC"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "Sold Estimate Adapter — Multi-Client",
      description: "Make.com automation that fires when a ServiceTitan estimate is marked as sold. Extracts deal value, job type, and customer data, then pushes a structured payload to WhatConverts and reporting tools. Deployed for 3 HVAC companies — ensuring every closed deal is automatically tracked without any manual entry.",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "ServiceTitan", "WhatConverts", "Sales Tracking", "HVAC"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "WhatConverts Quote Value Sync Adapter",
      description: "Make.com blueprint that automatically updates WhatConverts lead records with quote values pulled from ServiceTitan. Bridges the gap between field service quoting and marketing attribution — giving marketing teams accurate revenue-per-lead data. Runs live for AC AIR CARE, Fuller Services, and SALT CO.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "WhatConverts", "ServiceTitan", "Attribution", "HVAC"],
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      title: "WhatConverts Sales Value Sync Adapter",
      description: "Make.com automation that pushes final closed-deal sales values from ServiceTitan back into WhatConverts — completing the revenue attribution loop. Allows HVAC marketing teams to see true cost-per-acquisition and revenue-per-campaign data. Active across 3 client accounts.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      tech: ["Make.com", "WhatConverts", "ServiceTitan", "Revenue Tracking", "HVAC"],
      demoUrl: "#",
      codeUrl: "#"
    }
  ];

  return (
    <section id="projects" ref={sectionRef} className="py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-extralight mb-6">
            Recent <span className="gradient-text">Success Stories</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcasing innovative automation solutions and creative implementations
            that drive business growth and efficiency.
          </p>
        </div>

        <div ref={projectsRef} className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-card group cursor-pointer hover:scale-105 transition-all duration-500"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-40 sm:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Overlay Actions */}
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.demoUrl}
                    className="p-2 glass-card rounded-lg hover:bg-primary/20 transition-colors"
                  >
                    <ArrowUpRight size={16} className="text-primary" />
                  </a>
                  <a
                    href={project.codeUrl}
                    className="p-2 glass-card rounded-lg hover:bg-primary/20 transition-colors"
                  >
                    <GithubLogo size={16} className="text-primary" />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 text-foreground leading-tight">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 sm:px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Section */}
        <div ref={techStackRef} className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-extralight mb-4">
              <span className="gradient-text">Tech Stack</span>
            </h3>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Automation tools and platforms I use to build efficient workflows
            </p>
          </div>

          <div ref={techGridRef} className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-6">
            {[
              { name: "N8N", logo: "🔗" },
              { name: "Lovable", logo: "💜" },
              { name: "Supabase", logo: "🗄️" },
              { name: "Cursor", logo: "🎯" },
              { name: "Visual Studio Code", logo: "💻" },
              { name: "AI Integration", logo: "🤖" },
              { name: "API Integration", logo: "🔌" },
              { name: "Zapier", logo: "⚡" },
              { name: "Make.com", logo: "🔗" },
              { name: "Airtable", logo: "📊" },
              { name: "Google Workspace", logo: "📱" },
              { name: "Slack", logo: "💬" },
              { name: "Notion", logo: "📝" },
              { name: "Webflow", logo: "🌐" },
              { name: "ASANA", logo: "✅" },
              { name: "Typeform", logo: "📋" },
              { name: "Mailchimp", logo: "📧" },
              { name: "HubSpot", logo: "🎯" },
              { name: "Calendly", logo: "📅" },
              { name: "Monday.com", logo: "📋" },
              { name: "Trello", logo: "📌" },
              { name: "Discord", logo: "🎮" },
              { name: "Microsoft Teams", logo: "👥" },
              { name: "Salesforce", logo: "☁️" },
              { name: "Pipedrive", logo: "📈" },
              { name: "ActiveCampaign", logo: "📬" },
              { name: "ConvertKit", logo: "📧" },
              { name: "Stripe", logo: "💳" },
              { name: "PayPal", logo: "💰" },
              { name: "Shopify", logo: "🛒" },
              { name: "WooCommerce", logo: "🛍️" },
              { name: "GitHub", logo: "👨‍💻" },
              { name: "GitLab", logo: "🦊" },
              { name: "Jira", logo: "🔧" },
              { name: "Confluence", logo: "📄" },
              { name: "Telegram", logo: "💬" },
              { name: "WhatsApp", logo: "📱" },
              { name: "ServiceTitan", logo: "🔧" },
              { name: "WhatConverts", logo: "📊" },
              { name: "CallRail", logo: "📞" },
              { name: "Google Ads", logo: "🎯" },
              { name: "ClickUp", logo: "✅" }
            ].map((tech, index) => (
              <div
                key={index}
                className="glass-card p-2 sm:p-3 md:p-4 text-center hover:scale-105 transition-all duration-300 hover:bg-primary/5"
              >
                <div className="text-lg sm:text-xl md:text-2xl mb-1 sm:mb-2">{tech.logo}</div>
                <div className="text-xs sm:text-sm font-medium text-foreground leading-tight">{tech.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;