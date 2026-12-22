import React from "react";
import { Col, Row } from "react-bootstrap";
import { FaNetworkWired, FaRoute, FaProjectDiagram, FaShieldAlt, FaTools, FaServer } from "react-icons/fa";
import { SiDocker, SiGithubactions } from "react-icons/si";

const items = [
  { name: "Networking", Icon: FaNetworkWired },
  { name: "Routing & Switching", Icon: FaRoute },
  { name: "TCP/IP & Subnetting", Icon: FaProjectDiagram },
  { name: "Network Security", Icon: FaShieldAlt },
  { name: "Troubleshooting", Icon: FaTools },
  { name: "Server Basics", Icon: FaServer },
  { name: "Docker", Icon: SiDocker },
  { name: "GitHub Actions", Icon: SiGithubactions },
];

const Techstack = () => (
  <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
    {items.map(({ name, Icon }) => (
      <Col xs={4} md={2} className="tech-icons" key={name}>
        <Icon />
        <p style={{ fontSize: "12px", marginTop: "5px" }}>{name}</p>
      </Col>
    ))}
  </Row>
);

export default Techstack;
