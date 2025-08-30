import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "../components/Projects/ProjectCard";
import Particle from "../components/Particle";
import pg from "../assets/projects/pg_life.png";
import deepfake from "../assets/projects/deepfake.png";
import turbopay from "../assets/projects/turbopay.png";
import medium from "../assets/projects/medium.png";
import blood from "../assets/projects/blood.png";
import paytm from "../assets/projects/paytm.png"; 

const Projects = () => {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          Recent Top <strong className="yellow">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={turbopay}
              isBlog={false}
              title="Turbo-Pay"
              description="Developed a comprehensive financial application combining a Next.js user interface, a React-based bank server, and a Node.js webhook for real-time payment status updates, all styled with Tailwind CSS. Utilized Strapi to manage and simulate payment and utility services, creating a full-stack experience that supports seamless transactions and peer-to-peer transfers. Leveraged PostgreSQL and Prisma for efficient data management and ensured smooth integration across React, Node.js, and Strapi, delivering a scalable and responsive payment solution."
              ghLink="https://github.com/meghanaN05"
            />
          </Col>
         

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={blood}
              isBlog={false}
              title="Blood Bank Management System"
              description="Built a centralized system for blood bank operations with a React frontend, Express and Node backend, and MySQL for database management. Integrated text summarization to enhance data accuracy and ensure patient safety. The platform provides real-time updates, detailed donor and transfusion data, and robust record-keeping to support regulatory compliance. This system streamlines data management, reduces transfusion-related risks, and optimizes operations for efficient blood bank management."
              ghLink="https://github.com/meghanaN05"
            />
          </Col>

         

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={paytm}
              isBlog={false}
              title="Paytm Clone"
              description="A web application built with React, Node.js, and MongoDB, enabling peer-to-peer (P2P) transactions. Users can securely register, log in, and transfer money to one another while tracking their transaction history. The application utilizes RESTful APIs for seamless communication between the frontend and backend, ensuring a smooth user experience."
              ghLink="https://github.com/meghanaN05"
              demoLink="https://paytm-front-end.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={deepfake}
              isBlog={false}
              title="Deep Fake Audio Detection"
              description="Deepfake Audio Detection — Designed a machine learning system using TensorFlow to identify and differentiate authentic audio from manipulated content. Leveraged advanced data analysis and model optimization to achieve reliable accuracy in detection, showcasing expertise in AI and signal processing. This project contributes to the field of emerging technologies by addressing security challenges associated with deepfake audio, offering a robust solution for audio authentication."
              ghLink="https://github.com/meghanaN05"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  )
}

export default Projects
