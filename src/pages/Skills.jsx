function Skills() {
  return (
    <div className="page">
      <h2 className="section-title">Skills</h2>

      {/* ================= FRONTEND ================= */}
      <div className="skill-section">
        <h3>Frontend</h3>

        <div className="skill-bar">
          <span>HTML</span>
          <div className="bar"><div className="fill html"></div></div>
          <small>90%</small>
        </div>

        <div className="skill-bar">
          <span>CSS</span>
          <div className="bar"><div className="fill css"></div></div>
          <small>85%</small>
        </div>

        <div className="skill-bar">
          <span>JavaScript</span>
          <div className="bar"><div className="fill js"></div></div>
          <small>80%</small>
        </div>

        <div className="skill-bar">
          <span>React.js</span>
          <div className="bar"><div className="fill react"></div></div>
          <small>80%</small>
        </div>

        <div className="skill-bar">
          <span>Next.js</span>
          <div className="bar"><div className="fill next"></div></div>
          <small>70%</small>
        </div>

        <div className="skill-bar">
          <span>Bootstrap</span>
          <div className="bar"><div className="fill bootstrap"></div></div>
          <small>85%</small>
        </div>
      </div>

      {/* ================= BACKEND ================= */}
      <div className="skill-section">
        <h3>Backend</h3>

        <div className="skill-bar">
          <span>Node.js</span>
          <div className="bar"><div className="fill node"></div></div>
          <small>85%</small>
        </div>

        <div className="skill-bar">
          <span>Express.js</span>
          <div className="bar"><div className="fill express"></div></div>
          <small>80%</small>
        </div>

        <div className="skill-bar">
          <span>REST API</span>
          <div className="bar"><div className="fill api"></div></div>
          <small>80%</small>
        </div>

        <div className="skill-bar">
          <span>JWT Auth</span>
          <div className="bar"><div className="fill jwt"></div></div>
          <small>75%</small>
        </div>

        <div className="skill-bar">
          <span>Bcrypt</span>
          <div className="bar"><div className="fill bcrypt"></div></div>
          <small>75%</small>
        </div>
      </div>

      {/* ================= DATABASE ================= */}
      <div className="skill-section">
        <h3>Database</h3>

        <div className="skill-bar">
          <span>MongoDB</span>
          <div className="bar"><div className="fill mongo"></div></div>
          <small>80%</small>
        </div>

        <div className="skill-bar">
          <span>MySQL</span>
          <div className="bar"><div className="fill mysql"></div></div>
          <small>75%</small>
        </div>

        <div className="skill-bar">
          <span>Redis</span>
          <div className="bar"><div className="fill redis"></div></div>
          <small>70%</small>
        </div>

        <div className="skill-bar">
          <span>DynamoDB</span>
          <div className="bar"><div className="fill dynamo"></div></div>
          <small>65%</small>
        </div>
      </div>
    </div>
  );
}

export default Skills;
