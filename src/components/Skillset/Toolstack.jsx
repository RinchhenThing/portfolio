import React from "react";
import { Col, Row } from "react-bootstrap";
import { FaWindows } from "react-icons/fa";
import { SiCisco, SiWireshark, SiLinux, SiVisualstudiocode, SiDocker, SiGithub } from "react-icons/si";

const items = [
  { name: "Cisco Packet Tracer", Icon: SiCisco },
  { name: "Wireshark", Icon: SiWireshark },
  { name: "Windows", Icon: FaWindows },
  { name: "Linux", Icon: SiLinux },
  { name: "VS Code", Icon: SiVisualstudiocode },
  { name: "GitHub", Icon: SiGithub },
  { name: "Docker", Icon: SiDocker },
];

const Toolstack = () => (
  <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
    {items.map(({ name, Icon }) => (
      <Col xs={4} md={2} className="tech-icons" key={name}>
        <Icon />
        <p style={{ fontSize: "12px", marginTop: "5px" }}>{name}</p>
      </Col>
    ))}
  </Row>
);

export default Toolstack;
