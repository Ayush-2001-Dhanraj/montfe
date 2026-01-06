import { useSection } from "../state/useSection";
import { useEffect, useState } from "react";

const SECTION_TEXT = [
  "Hi, I'm Ayush — Software Engineer & XR Enthusiast (dhanrajaayush123@gmail.com)", // 0 About Me
  "I have 3+ years of experience in Web & cross-platform Mobile app development", // 1 Experience
  "Skilled in React, React Native, FastAPI, Three.js, AI & Automation", // 2 Skills
  "Check out my Resume or Github for projects!!", // 3 Projects (GitHub)
];

export default function SectionText() {
  const { section } = useSection();
  const [text, setText] = useState(SECTION_TEXT[0]);

  useEffect(() => {
    setText(SECTION_TEXT[section]);
  }, [section]);

  const isGithubSection = section === 3;

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          color: "#fff",
          fontSize: "2rem",
          maxWidth: "80vw",
          fontFamily: "sans-serif",
          zIndex: 5,
          pointerEvents: "auto",
          cursor: isGithubSection ? "pointer" : "default",
        }}
        onClick={() => {
          if (isGithubSection) {
            window.open("https://github.com/Ayush-2001-Dhanraj", "_blank");
          }
        }}
      >
        {text}
      </div>
    </>
  );
}
