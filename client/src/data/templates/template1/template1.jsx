import Header from "./src/components/Header";
import Hero from "./src/components/Hero";
import Skills from "./src/components/Skills";
import Projects from "./src/components/Projects";
import Experience from "./src/components/Experience";
import Footer from "./src/components/Footer";

const defaultData = {
  fullName: "Mosin Shaikh",
  title: "Creative Designer",
  bio: "Passionate about building beautiful and functional UIs.",
  email: "mosin@email.com",
  skills: [
    { name: "AWS", level: 70 },
    { name: "Node.js", level: 85 },
    { name: "TypeScript", level: 80 },
    { name: "GraphQL", level: 75 },
    { name: "AWS", level: 70 },
    { name: "Docker", level: 65 },
  ],
  projects: [
    { title: "My Site", description: "Awesome site!", link: "#" },
    { title: "Todo App", description: "With Firebase", link: "#" },
  ],
  experience: [{ role: "Frontend Dev", company: "Tech Co", time: "2021-2023" }],
  social: {
    github: "https://github.com/mosin",
    linkedin: "https://linkedin.com/in/mosin",
    email: "mosin@email.com",
  },
};

export default function Template1({ data = {} }) {
  const finalData = { ...defaultData, ...data };
  return (
    <>
      <Header name={finalData.fullName} title={finalData.title} />
      <Hero
        name={finalData.fullName}
        title={finalData.title}
        bio={finalData.bio}
      />
      <Skills skills={finalData.skills} />
      <Projects projects={finalData.projects} />
      <Experience experience={finalData.experience} />
      <Footer social={finalData.social} />
    </>
  );
}
