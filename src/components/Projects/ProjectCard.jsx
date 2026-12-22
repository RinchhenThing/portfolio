import React, { useEffect, useState } from "react";
import { Card, Button, Spinner } from "react-bootstrap";
import { AiFillGithub } from "react-icons/ai";
import "./ProjectCard.css";

const USER = "RinchhenThing";
const FALLBACK = "Open the repository on GitHub for details.";

// Turn README markdown into a short plain-text preview
const toPreview = (markdown) => {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*#.*$/gm, " ")
    .replace(/[*`>|]|-{3,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= 160) return text || FALLBACK;
  return text.slice(0, 160).replace(/\s+\S*$/, "") + "…";
};

const ProjectCard = ({ title, repo, tags, demoLink }) => {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    fetch(`https://raw.githubusercontent.com/${USER}/${repo}/HEAD/README.md`)
      .then((res) => {
        if (!res.ok) throw new Error("No README");
        return res.text();
      })
      .then((text) => setPreview(toPreview(text)))
      .catch(() => setPreview(FALLBACK));
  }, [repo]);

  return (
    <Card className="project-card-view h-100">
      <Card.Body className="d-flex flex-column text-start text-white p-4">
        <Card.Title className="fw-bold mb-3">{title}</Card.Title>

        <div className="mb-3">
          {tags.map((tag) => (
            <span key={tag} className="project-tag">{tag}</span>
          ))}
        </div>

        <Card.Text>
          {preview === null ? <Spinner animation="border" size="sm" /> : preview}
        </Card.Text>

        <div className="mt-auto pt-2">
          <Button
            variant="outline-light"
            href={`https://github.com/${USER}/${repo}`}
            target="_blank"
            rel="noreferrer"
          >
            <AiFillGithub /> View code
          </Button>
          {demoLink && (
            <Button variant="outline-light" href={demoLink} target="_blank" rel="noreferrer" className="ms-2">
              Demo
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProjectCard;
