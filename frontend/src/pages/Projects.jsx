import React from "react";
import ProjectsCard from "../components/ProjectsCard";

const Projects = () => {
  const projects = [
    {
      image: "https://www.webcitz.com/wp-content/uploads/2022/08/synthesia-v1.jpg",
      title: "Business Website",
      description:
        "A modern business website built with React, Node.js, and Tailwind CSS.",
      link: "https://kaleemshahg.github.io/job-application-tracker/",
    },
    {
      image: "https://nextgeninvent.com/wp-content/uploads/2024/02/Cross-platform-mobile-app-development.jpg.webp",
      title: "Mobile App",
      description:
        "Cross-platform mobile app with a smooth UI/UX experience.",
      link: "https://kaleemshahg.github.io/Modren-Weather-Dashboard/",
    },
    {
      image: "https://colorlib.com/wp/wp-content/uploads/sites/2/best-free-bootstrap-admin-dashboard-templates.jpg.avif",
      title: "Admin Dashboard",
      description:
        "Interactive and secure admin dashboard with analytics and management tools.",
      link: "https://kaleemshahg.github.io/Freelance-Dashboard/",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-gray-50 via-white to-gray-100 py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Our Projects
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Explore some of the amazing projects we’ve built — crafted with precision, 
          performance, and scalability to help businesses grow digitally.
        </p>

        {/* Grid Cards */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectsCard
              key={index}
              image={project.image}
              title={project.title}
              description={project.description}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
