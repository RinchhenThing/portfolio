import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import LaptopImg from "../../assets/home-main.png";
// import LaptopImg from "../../assets/home-main.svg?url";
import { AiFillGithub, AiOutlineTwitter } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

const About = () => {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="yellow"> INTRODUCE </span> MYSELF
            </h1>

            <p className="home-about-body">
              Hi, I’m <span className="yellow">Rinchhen Thing</span>, a graduate in{" "}
              <b className="yellow">Computer Networking and IT Security</b> from{" "}
              <span className="yellow">Islington College, Nepal</span>.
              <br />
              <br />
              My focus is on <b className="yellow">Networking</b> and{" "}
              <b className="yellow">IT / Technical support</b>: setting up and maintaining networks,
              troubleshooting problems, and helping people get their technology working.
              <br />
              <br />
              I’m currently pursuing my <b className="yellow">CCNA certification</b> to strengthen my
              skills in networking technologies and infrastructure.
              <br />
              <br />
              I’m looking to grow as a <b className="yellow">Network Engineer</b>, with attention to
              security, reliability, and performance.
            </p>
          </Col>

          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={LaptopImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>

        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="yellow">connect</span> with me or check out my work!
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/RinchhenThing"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  aria-label="github"
                >
                  <AiFillGithub />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://x.com/RinchhenT61256"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  aria-label="twitter"
                >
                  <AiOutlineTwitter />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/rinchhen-thing-764814311/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  aria-label="linkedin"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
};

export default About;
