import React from "react";

type ProjectProps = {
  title: string;
  desc: string;
  href?: string;
  tags?: string[];
};

export default function ProjectCard({ title, desc, href, tags = [] }: ProjectProps) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{desc}</p>
      {tags.length > 0 && (
        <ul className="tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
      {href && (
        <a href={href} target="_blank" rel="noreferrer">
          View Project
        </a>
      )}
    </div>
  );
}
