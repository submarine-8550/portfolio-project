import React from "react";
import Section from "../components/Section";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Home() {
  return (
    <>
      {/* About section */}
      <Section id="about" title="About Me">
        <p>
          Hi, I’m <strong>Abhishek Bhaskar</strong> — a passionate frontend
          developer focused on building responsive, dynamic, and user-friendly
          web applications. I love working with <em>React</em>, <em>TypeScript</em>,
          and modern UI frameworks.
        </p>
      </Section>

      {/* Projects section */}
      <Section id="projects" title="Projects">
        <div className="project-grid">
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </Section>

      {/* Contact section */}
      <Section id="contact" title="Contact">
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:abhishek@example.com">abhishek@example.com</a>
        </p>
        <p>
          <strong>LinkedIn:</strong>{" "}
          <a
            href="https://linkedin.com/in/abhishek"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/abhishek
          </a>
        </p>
        <p>
          <strong>GitHub:</strong>{" "}
          <a
            href="https://github.com/abhishek"
            target="_blank"
            rel="noreferrer"
          >
            github.com/abhishek
          </a>
        </p>
        <p>
          <strong>Coursework:</strong> B.Tech in Computer Science,Mangalore Institute of Technology & Engineering
        </p>
      </Section>
    </>
  );
}
