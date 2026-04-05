
import './App.css'

const skills = [
  {skill: "JavaScript", level: "Advanced", color: "#f0f0f0"},
  {skill: "HTML", level: "Intermediate", color: "#f0f0f0"},
  {skill: "CSS", level: "Beginner", color: "#f0f0f0"},
  {skill: "React", level: "Intermediate", color: "#f0f0f0"},
  {skill: "Python", level: "Advanced", color: "#f0f0f0"},
  {skill: "Node.js", level: "Intermediate", color: "#f0f0f0"},
];

function App() {
  return (
    <div className = "card">
      <Avatar />
      <Intro />
      <SkillList />
    </div>
  );
}

function Avatar() {
  return (
      <img src = "bikal.png" alt= 'Bikal Magar' className='avatar'/>
  )
}

function Intro() {
  return (
    <div className= "data">
      <h1>Bikal Magar</h1>
      <p>A software engineer designs, builds, and maintains computer programs and applications. They use programming languages and problem-solving skills to create software that meets user needs. Software engineers also test, improve, and fix systems to ensure they work efficiently and securely.</p>
    </div>
  )
}
type SkillProps = {
  skill: string;
  level: string;
  color: string;
}
function Skill({skill, level, color}: SkillProps) {
  return (
    <div className='skill' style={{ backgroundColor: color }}>
      <span>{skill}</span>
      <span>{level=== "Beginner" && "👶"}</span>
      <span>{level === "Intermediate" && "👍"}</span>
      <span>{level === "Advanced" && "💪"}</span>
    </div>
  );
}

function SkillList() {
  return (
    <div className = "skill-list">
      {skills.map((skill)=>(
        <Skill skill={skill.skill} color={skill.color} level={skill.level} />
      ))}
    </div>
  )
}
export default App
