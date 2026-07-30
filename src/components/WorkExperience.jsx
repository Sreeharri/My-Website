import React from "react";
import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Database,
  MapPin,
  Scale,
  Sparkles,
  Workflow,
} from "lucide-react";

const responsibilities = [
  "Building an end-to-end legal monitoring system that collects regulatory and legislative data from European and German sources, including EUR-Lex and Gesetze im Internet.",
  "Developing data ingestion pipelines using APIs and web scraping, followed by cleaning, filtering, deduplication, and relevance ranking.",
  "Designing classification and agentic reasoning workflows to understand legal updates, amendments, and their potential business impact.",
  "Generating grounded summaries and actionable tasks whenever relevant regulations or source documents change.",
  "Building an integrated Retrieval-Augmented Generation (RAG) system from scratch to support reliable search, retrieval, and context-aware analysis.",
  "Applying data science, machine learning, LLM, AI, and MLOps practices to create a scalable and maintainable production solution.",
];

const technologies = [
  "Python",
  "Data Science",
  "Machine Learning",
  "NLP",
  "LLMs",
  "RAG",
  "Agentic AI",
  "Web Scraping",
  "Data Pipelines",
  "Classification",
  "Vector Search",
  "MLOps",
];

const WorkExperience = () => {
  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Work <span className="text-primary">Experience</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Applying data science and artificial intelligence to solve complex,
          real-world business challenges.
        </p>

        <article className="gradient-border bg-card/80 backdrop-blur-sm p-6 md:p-8 card-hover text-left">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/10 shrink-0">
                <BriefcaseBusiness className="h-7 w-7 text-primary" />
              </div>

              <div>
                <p className="text-sm font-medium text-primary mb-1">
                  Working Student · Data Science
                </p>
                <h3 className="text-2xl md:text-3xl font-bold">Max Bögl</h3>
                <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary" />
                    Corporate Legal Monitoring Project
                  </span>
                  <span className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-primary" />
                    Present
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    Germany
                  </span>
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              End-to-End AI System
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Scale className="h-5 w-5 text-primary" />
                Legal Monitoring Platform
              </h4>

              <p className="text-muted-foreground leading-relaxed mb-6">
                I am developing a complete legal intelligence and monitoring
                platform that tracks changes across European and German legal
                sources, identifies relevant updates, explains their meaning,
                and converts them into clear summaries and actionable tasks for
                the company.
              </p>

              <ul className="space-y-4">
                {responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-primary shrink-0" />
                    <span className="text-foreground/85 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="space-y-6">
              <div className="rounded-xl border border-border bg-background/50 p-5">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Database className="h-5 w-5 text-primary" />
                  Data Sources
                </h4>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>EUR-Lex</p>
                  <p>Gesetze im Internet</p>
                  <p>European and German regulatory portals</p>
                  <p>API and web-scraped sources</p>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-background/50 p-5">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <Workflow className="h-5 w-5 text-primary" />
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((technology) => (
                    <span
                      key={technology}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
};

export default WorkExperience;
