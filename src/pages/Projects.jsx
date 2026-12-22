import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "../components/Projects/ProjectCard";
import Particle from "../components/Particle";

const groups = [
  {
    title: "Networking",
    projects: [
      { title: "Site-to-Site VPN", repo: "site-to-site-vpn", tags: ["VPN", "Security"] },
      { title: "University Network Design", repo: "University-Network-design", tags: ["Network Design"] },
      { title: "Coffee Shop Network", repo: "coffee-shop-network-packet-tracer", tags: ["Packet Tracer"] },
    ],
  },
  {
    title: "DevOps & Other",
    projects: [
      { title: "Kubernetes Practice", repo: "Kubernetes-Practice-project", tags: ["Kubernetes"] },
      { title: "mangoMan", repo: "mangoMan", tags: [] },
    ],
  },
];

const Projects = () => (
  <Container fluid className="project-section">
    <Particle />
    <Container>
      <h1 className="project-heading text-center mb-3">
        My <strong className="yellow">Projects</strong>
      </h1>
      <p style={{ color: "white" }} className="text-center mb-5">
        Networking labs and designs first, plus a few other things I have built.
      </p>

      {groups.map((group) => (
        <div key={group.title} className="mb-5">
          <h2 className="project-group-title">{group.title}</h2>
          <Row className="g-4 justify-content-center">
            {group.projects.map((project) => (
              <Col md={6} lg={4} key={project.repo}>
                <ProjectCard {...project} />
              </Col>
            ))}
          </Row>
        </div>
      ))}
    </Container>
  </Container>
);

export default Projects;
