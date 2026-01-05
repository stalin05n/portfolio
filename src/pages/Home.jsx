import { Link } from "react-router-dom";
import myImage from "../assets/stalin.jpg";

function Home() {
  return (
    <div className="page home">
      <div className="home-content">
        
        <img
          src={myImage}
          alt="Stalin E"
          className="profile-img"
        />

        <h1>Hi, I'm Stalin E</h1>
        <h3>Full Stack MERN Developer</h3>
        <p>Building scalable & secure web applications</p>

        <Link to="/projects" className="btn">
          View Projects
        </Link>

      </div>
    </div>
  );
}

export default Home;
