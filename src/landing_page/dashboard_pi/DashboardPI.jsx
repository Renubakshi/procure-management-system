import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import projectData from "../../data/projects.json";

function DashboardPI() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);

  // load from localStorage or JSON (for now we’ll simulate)
  useEffect(() => {
  const storedProjects = JSON.parse(localStorage.getItem("projects"));
  if (storedProjects) {
    setProjects(storedProjects);
  } else {
    setProjects(projectData);
    localStorage.setItem("projects", JSON.stringify(projectData));
  }
}, []);

  const handleNewDivision = () => {
    const newProjectId = prompt("Enter new Project ID:");
    if (newProjectId) {
      navigate(`/division/${newProjectId}`);
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Welcome, Principal Investigator</h3>
        <button className="btn btn-primary" onClick={handleNewDivision}>
          + Create New Project Division
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="alert alert-info text-center">
          No projects yet. Start by creating a new one!
        </div>
      ) : (
        <div className="row">
          {projects.map((proj, index) => (
            <div className="col-md-4 mb-3" key={index}>
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{proj.projectId}</h5>
                  <p className="card-text">
                    Status:{" "}
                    <span
                      className={`badge ${
                        proj.status === "Pending"
                          ? "bg-warning text-dark"
                          : proj.status === "Sent to R&D"
                          ? "bg-info"
                          : "bg-success"
                      }`}
                    >
                      {proj.status}
                    </span>
                  </p>
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => navigate(`/summary?project=${proj.projectId}`)}
                  >
                    View Summary
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DashboardPI;
