import pic from './assets/avi pic.jpeg';

function Home() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>

      {/* HEADER SECTION */}
      <div style={{
        background: "#437950",
        height: "30vh",
        display: "flex",
        width: "100%",
        alignItems: "center",
        justifyContent: "space-between",
        color: "white",
        padding: "0 30px"
      }}>

        {/* IMAGE (Uncomment if needed) */}
        {/* <img src={pic} alt="Profile" style={{ width: "150px", height: "160px", borderRadius: "50%", border: "5px solid white" }} /> */}

        <div>
          <h1 style={{ fontSize: "32px" }}>
            AEBUSHI  AVINASH
          </h1>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontWeight: "normal" }}>
          <p><i class="fa-solid fa-phone"></i> +91 9502147922</p>

          <a href="mailto:aavinash7143@gmail.com" style={{ color: 'inherit' }}>
            <i class="fa-solid fa-envelope"></i> aavinash7143@gmail.com
          </a>

          <a href="https://www.linkedin.com/in/aavinash-7-b402b9336/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
            <i class="fa-brands fa-linkedin"></i> linkedin/aavinash-7
          </a>


           <a href="https://github.com/aavinash-7" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
            <i class="fa-brands fa-github"></i> github/aavinash-7
          </a>

          <p><i class="fa-solid fa-location-dot"></i> Hyderabad, India</p>
        </div>
      </div>

      {/* OBJECTIVE */}
      <section>
        <h2 style={{ marginTop: "30px", color: "#437950" }}>OBJECTIVE</h2>
        <hr style={{ height: "3px", backgroundColor: "#437950" }} />

        <p style={{ padding: "10px", background: "#F0FFF4", lineHeight: "1.6" }}>
          Creative and dedicated Front-End Developer skilled in modern UI design,
          responsive web development, and Java fundamentals, with a strong foundation in
          HTML, CSS, JavaScript, and React. A fast learner with strong problem-solving
          abilities, passionate about innovation and delivering user-focused solutions.
        </p>
      </section>

      {/* EDUCATION */}
      <section>
        <h2 style={{ marginTop: "30px", color: "#437950" }}>EDUCATION</h2>
        <hr style={{ height: "3px", backgroundColor: "#437950" }} />

        <div style={{
          background: "#F0FFF4", margin: "10px",
          padding: "10px", borderLeft: "5px solid #437950"
        }}>
          <h3>B.Tech in Computer Science Engineering (AIML)</h3>
          <p>Guru Nanak Institutions Technical Campus, Hyderabad</p>
          <p>2023 - Ongoing</p>
          <p><b>CGPA: 66%</b></p>
        </div>

        <div style={{
          background: "#F0FFF4", margin: "10px",
          padding: "10px", borderLeft: "5px solid #437950"
        }}>
          <h3>Diploma in Civil Engineering</h3>
          <p>Nawab Shah Alam Khan College of Engineering and Technology, Hyderabad</p>
          <p>2020 - 2023</p>
          <p><b>CGPA: 67%</b></p>
        </div>
      </section>

      {/* PROJECTS */}
      <section>
        <h2 style={{ marginTop: "30px", color: "#437950" }}>PROJECTS</h2>
        <hr style={{ height: "3px", backgroundColor: "#437950" }} />

        <div style={{ background: "#F0FFF4", margin: "10px", padding: "10px" }}>
          <h3>Popwave – Custom Toast Notification Library</h3>
          <p>Lightweight toast notification library with animations & TypeScript support.</p>
          <a href="https://aavinash-7.github.io/Popwave/" target="_blank" rel="noopener noreferrer">➤ PopWave</a>
        </div>

        <div style={{ background: "#F0FFF4", margin: "10px", padding: "10px" }}>
          <h3>Browser-UI – Mini Frontend Component Library</h3>
          <p>Reusable UI components like modals, toasts, animations & responsive layouts.</p>
          <a href="https://aavinash-7.github.io/browser-uii/" target="_blank" rel="noopener noreferrer">➤ Browser-UI</a>
        </div>

        <div style={{ background: "#F0FFF4", margin: "10px", padding: "10px" }}>
          <h3>FAQ-Accordion — Responsive FAQ Component</h3>
          <p>Expandable/collapsible FAQ interface for clean UI/UX.</p>
          <a href="https://aavinash-7.github.io/Faq-accordion/" target="_blank" rel="noopener noreferrer">➤ FAQ-Accordion</a>
        </div>
      </section>

      {/* SKILLS */}
      <section>
        <h2 style={{ marginTop: "30px", color: "#437950" }}>SKILLS</h2>
        <hr style={{ height: "3px", backgroundColor: "#437950" }} />

        <div style={{
          display: "flex",
          justifyContent: "space-around",
          background: "#F0FFF4",
          padding: "10px",
          marginTop: "20px"
        }}>
          <div>
            <p><b>Programming Languages</b></p>
            <p><b>Web Technologies</b></p>
            <p><b>Databases</b></p>
            <p><b>Core Engineering Skills</b></p>
            <p><b>Developer Tools</b></p>
            <p><b>Soft Skills</b></p>
          </div>

          <div>
            <p>: Java, SQL, JavaScript, TypeScript, Python, C(Basic)</p>
            <p>: React, Node.js, Express.js, HTML5, CSS3, REST APIs</p>
            <p>: MySQL, MongoDB, PostgreSQL</p>
            <p>: DSA, OOP, DBMS, OS, Computer Networks</p>
            <p>: Git, GitHub, Docker, AWS (Basics)</p>
            <p>: Communication, Teamwork, Problem Solving</p>
          </div>
        </div>
      </section>

      {/* CERTIFICATION */}
      <section>
        <h2 style={{ marginTop: "30px", color: "#437950" }}>CERTIFICATIONS</h2>
        <hr style={{ height: "3px", backgroundColor: "#437950" }} />

        <p style={{ padding: "10px 20px", background: "#F0FFF4" }}>
          ✦ Data Analytics Job Simulation - Deloitte, 2025
        </p>
      </section>

      {/* ADDITIONAL STRENGTHS */}
      <section>
        <h2 style={{ marginTop: "30px", color: "#437950" }}>ADDITIONAL STRENGTH</h2>
        <hr style={{ height: "3px", backgroundColor: "#437950" }} />

        <div style={{
          padding: "10px 20px",
          background: "#F0FFF4",
          display: "flex",
          flexDirection: "column",
          gap: "8px"
        }}>
          <p>• Passionate about building real-world technology solutions.</p>
          <p>• Good communication and teamwork skills.</p>
          <p>• Quick learner with strong curiosity.</p>
          <p>• Familiar with Agile & sprint-based development.</p>
        </div>
      </section>

    </div>
  );
}

export default Home;
