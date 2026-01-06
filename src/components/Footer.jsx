import React from "react";

function Footer() {
  return (
    <>
      <footer
        style={{
          position: "fixed",
          bottom: 10,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "1.5rem",
          fontSize: "1rem",
          color: "#fff",
          fontFamily: "sans-serif",
          zIndex: 5,
        }}
      >
        <a
          href="mailto:dhanrajaayush123@gmail.com"
          style={{ color: "#fff", textDecoration: "underline" }}
        >
          Email
        </a>
        <a
          href="https://drive.google.com/file/d/1Ss6sXMfJX70s31uCmtJd25rZtGTaduvO/view?usp=sharing"
          target="_blank"
          style={{ color: "#fff", textDecoration: "underline" }}
        >
          Resume
        </a>
        <a
          href="https://github.com/Ayush-2001-Dhanraj"
          target="_blank"
          style={{ color: "#fff", textDecoration: "underline" }}
        >
          GitHub
        </a>
      </footer>
    </>
  );
}

export default Footer;
