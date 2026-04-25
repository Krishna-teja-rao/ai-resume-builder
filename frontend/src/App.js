import { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({});
  const [resume, setResume] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generateResume = async () => {
    try {
      const res = await axios.post("http://localhost:5000/generate-summary", {
        ...form,

        education: {
          btech: {
            stream: form.btechStream,
            org: form.btechOrg,
            year: form.btechYear,
            score: `${form.btechType}: ${form.btechScore}`
          },
          inter: {
            stream: form.interStream,
            org: form.interOrg,
            year: form.interYear,
            score: `${form.interType}: ${form.interScore}`
          },
          school: {
            stream: form.schoolStream,
            org: form.schoolOrg,
            year: form.schoolYear,
            score: `${form.schoolType}: ${form.schoolScore}`
          }
        },

        skills: {
          programming: form.programming,
          web: form.web,
          frameworks: form.frameworks,
          database: form.database
        },

        projects: form.projects ? form.projects.split("\n") : [],
        certifications: form.certifications
          ? form.certifications.split("\n")
          : []
      });

      setResume(res.data);
    } catch (err) {
      alert(err.response?.data?.error || "Error generating resume");
    }
  };

  return (
    <div style={{ padding: "20px", background: "#f4f4f4" }}>
      <h2 style={{ textAlign: "center" }}>
        Resume Builder (* Mandatory)
      </h2>

      <div style={{ background: "white", padding: "20px", maxWidth: "600px", margin: "auto" }}>
        
        <input name="name" placeholder="* Name" onChange={handleChange} /><br/><br/>
        <input name="role" placeholder="* Role" onChange={handleChange} /><br/><br/>
        <input name="phone" placeholder="* Phone" onChange={handleChange} /><br/><br/>
        <input name="email" placeholder="* Email" onChange={handleChange} /><br/><br/>
        <input name="location" placeholder="Location" onChange={handleChange} /><br/><br/>

        <input name="github" placeholder="* GitHub URL" onChange={handleChange} /><br/><br/>
        <input name="linkedin" placeholder="LinkedIn URL" onChange={handleChange} /><br/><br/>
        <input name="leetcode" placeholder="LeetCode URL" onChange={handleChange} /><br/><br/>

        {/* EDUCATION */}
        <h3>EDUCATION</h3>

        <h4>B.Tech</h4>
        <input name="btechStream" placeholder="Stream" onChange={handleChange} /><br/>
        <input name="btechOrg" placeholder="Organization" onChange={handleChange} /><br/>
        <input name="btechYear" placeholder="Academic Year" onChange={handleChange} /><br/>

        <select name="btechType" onChange={handleChange}>
          <option value="">Select Type</option>
          <option value="CGPA">CGPA</option>
          <option value="Percentage">Percentage</option>
        </select><br/>
        <input name="btechScore" placeholder="Score" onChange={handleChange} /><br/><br/>

        <h4>Intermediate</h4>
        <input name="interStream" placeholder="Stream" onChange={handleChange} /><br/>
        <input name="interOrg" placeholder="Organization" onChange={handleChange} /><br/>
        <input name="interYear" placeholder="Academic Year" onChange={handleChange} /><br/>

        <select name="interType" onChange={handleChange}>
          <option value="">Select Type</option>
          <option value="CGPA">CGPA</option>
          <option value="Percentage">Percentage</option>
        </select><br/>
        <input name="interScore" placeholder="Score" onChange={handleChange} /><br/><br/>

        <h4>School</h4>
        <input name="schoolStream" placeholder="Stream" onChange={handleChange} /><br/>
        <input name="schoolOrg" placeholder="Organization" onChange={handleChange} /><br/>
        <input name="schoolYear" placeholder="Academic Year" onChange={handleChange} /><br/>

        <select name="schoolType" onChange={handleChange}>
          <option value="">Select Type</option>
          <option value="CGPA">CGPA</option>
          <option value="Percentage">Percentage</option>
        </select><br/>
        <input name="schoolScore" placeholder="Score" onChange={handleChange} /><br/><br/>

        {/* SKILLS */}
        <h3>SKILLS</h3>
        <input name="programming" placeholder="Programming Languages" onChange={handleChange} /><br/>
        <input name="web" placeholder="Web Technologies" onChange={handleChange} /><br/>
        <input name="frameworks" placeholder="Frameworks" onChange={handleChange} /><br/>
        <input name="database" placeholder="Databases" onChange={handleChange} /><br/><br/>

        {/* PROJECTS */}
        <h3>PROJECTS (Min 2)</h3>
        <textarea name="projects" placeholder="Each project in new line" onChange={handleChange}></textarea><br/><br/>

        {/* CERTIFICATIONS */}
        <h3>CERTIFICATIONS</h3>
        <textarea name="certifications" placeholder="Each certification in new line" onChange={handleChange}></textarea><br/><br/>

        <button onClick={generateResume}>Generate Resume</button>
      </div>

      {/* OUTPUT */}
      {resume && (
        <div style={{ width: "800px", margin: "30px auto", background: "white", padding: "30px" }}>

          <h2 style={{ textAlign: "center" }}>{resume.name}</h2>
          <h4 style={{ textAlign: "center" }}>{resume.role}</h4>

          <div style={{ textAlign: "center" }}>
            <a href={resume.contact.github} target="_blank" rel="noreferrer">
              <button>GitHub</button>
            </a>
            <br />
            {resume.contact.location}<br />
            {resume.contact.phone} | {resume.contact.email}
          </div>

          <hr />

          <h3>EDUCATION</h3>
          {["btech", "inter", "school"].map((key) => {
            const edu = resume.education[key];
            return (
              <div key={key} style={{ marginBottom: "15px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <b>{edu.stream}</b>
                  <span>{edu.year}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{edu.org}</span>
                  <span>{edu.score}</span>
                </div>
              </div>
            );
          })}

          <hr />

          <h3>SKILLS</h3>
          <p><b>Programming:</b> {resume.skills.programming}</p>
          <p><b>Web:</b> {resume.skills.web}</p>
          <p><b>Frameworks:</b> {resume.skills.frameworks}</p>
          <p><b>Databases:</b> {resume.skills.database}</p>

          <hr />

          <h3>PROJECTS</h3>
          {resume.projects.map((p, i) => (
            <div key={i}>
              <b>{p.title}</b>
              <ul>
                {p.description.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>
            </div>
          ))}

          <hr />

          <h3>CERTIFICATIONS</h3>
          <ul>
            {(resume.certifications || []).map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>

          <hr />

          <h3>SOFT SKILLS</h3>
          <p>{resume.softSkills.join(", ")}</p>

          <hr />

          <h3>DECLARATION</h3>
          <p>{resume.declaration}</p>
        </div>
      )}
    </div>
  );
}

export default App;