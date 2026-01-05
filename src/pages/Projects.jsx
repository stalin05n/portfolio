function Projects() {
  return (
    <div className="page">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">
        <div className="project-card">
          <h3>Employee Management App</h3>
          <p>Full-stack application to manage employees, attendance and performance.</p>
          <div className="tech">
            <span>React</span><span>Node</span><span>MongoDB</span>
          </div>
        </div>

        <div className="project-card">
          <h3>Secured Authentication App</h3>
          <p>JWT based secure login & signup with encrypted passwords.</p>
          <div className="tech">
            <span>JWT</span><span>Express</span><span>MongoDB</span>
          </div>
        </div>

        <div className="project-card">
          <h3>Real-Time Chat App</h3>
          <p>Socket.io powered real-time messaging system.</p>
          <div className="tech">
            <span>React</span><span>Socket.io</span><span>Node</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
