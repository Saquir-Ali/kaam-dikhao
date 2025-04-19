import Header from "./components/Header";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Footer from "./components/Footer";

const defaultData = {
  fullName: "Mosin Shaikh",
  title: "Creative Designer",
  bio: "Passionate about building beautiful and functional UIs.",
  email: "mosin@email.com",
  skills: ["React", "Tailwind", "Node.js"],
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
