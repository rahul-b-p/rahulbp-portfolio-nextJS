"use client";

import { useState } from "react";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/Button";
import data, { PortfolioCategories } from "@/constants/portfolio";
import ProjectCard from "./ProjectCard";

export default function Portfolio() {
  const [filter, setFilter] = useState<string>(PortfolioCategories.ALL);

  const categories = Object.values(PortfolioCategories);

  const projects = data.projectSet;

  const filteredProjects =
    filter === PortfolioCategories.ALL
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <Section id="portfolio" title={data.title} subTitle={data.subTitle}>
      <div className="flex flex-wrap justify-center gap-2 mt-8 mb-12">
        {categories.map((category) => (
          <Button
            key={category}
            variant={filter === category ? "default" : "outline"}
            onClick={() => setFilter(category)}
            className="rounded-md"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
