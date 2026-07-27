import EmailIcon from "@mui/icons-material/Email";
import CallIcon from "@mui/icons-material/Call";
import GitHubIcon from "@mui/icons-material/GitHub";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SchoolIcon from "@mui/icons-material/School";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

const SKILLS = [
  { label: "Languages", value: "JavaScript, TypeScript, HTML5, CSS3" },
  { label: "Frontend", value: "React.js, Next.js" },
  { label: "Backend", value: "Node.js, Express.js" },
  { label: "Database", value: "MongoDB" },
  { label: "Tools", value: "Git, GitHub, REST APIs, Automation Scripting, n8n" },
  { label: "Soft Skills", value: "English Communication, Problem Solving, Team Collaboration" },
];

const PROJECTS = [
  { name: "Neuroculas Portfolio", stack: "Next.js" },
  { name: "3D Portfolio", stack: "Three.js / WebGL" },
  { name: "Card Generator", stack: "HTML/CSS/JS" },
  { name: "My Chatbot", stack: "Node.js" },
  { name: "Solar System Sim", stack: "JavaScript" },
  { name: "LCBA News Portal", stack: "Firebase" },
];

const ACHIEVEMENTS = [
  "Independently built and published multiple full-stack and creative web projects on GitHub.",
  "Secured 2nd Runner-Up in an Intra-University Programming Contest.",
];

export default function Founder() {
  return (
    <section id="founder" className="section-tight">
      <div className="wrap">
        <div className="section-head" style={{ marginBottom: "28px" }}>
          <div className="eyebrow">Founder</div>
          <h2 style={{ fontSize: "26px" }}>The Person Behind Neuroculas.</h2>
        </div>

        <div className="founder-compact">
          <div className="founder-head-row">
            <div>
              <h3 className="founder-title">Md. Mashiur Rahman Tonmoy</h3>
              <span className="founder-role">Full Stack &amp; Automation Developer · CSE Student, CUET</span>
            </div>
            <div className="founder-contacts">
              <a href="mailto:tonmoymashiur@gmail.com"><EmailIcon />Email</a>
              <a href="tel:+8801913194656"><CallIcon />Call</a>
              <a href="https://github.com/MashiurTonmoy" target="_blank" rel="noopener noreferrer">
                <GitHubIcon />GitHub
              </a>
            </div>
          </div>

  

          <div className="founder-row-label">Skills</div>
          <div className="founder-skills-row">
            {SKILLS.map((s) => (
              <span className="skill-chip" key={s.label}>
                <b>{s.label}: </b>
                {s.value}
              </span>
            ))}
          </div>

          <div className="founder-row-label">Projects</div>
          <div className="founder-projects-row">
            {PROJECTS.map((p) => (
              <span className="proj-chip" key={p.name}>
                {p.name} <em>· {p.stack}</em>
              </span>
            ))}
          </div>

          <div className="founder-row-label">Achievements</div>
          <ul className="ach-list-compact">
            {ACHIEVEMENTS.map((a) => (
              <li key={a}>
                <CheckCircleIcon />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
