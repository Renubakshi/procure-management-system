import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function DashboardPI() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);

  // ✅ Fetch from backend instead of localStorage
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("http://localhost:8000/project");
        if (!res.ok) throw new Error("Failed to fetch projects");
        const data = await res.json();
        setProjects(data);
      } catch (err) {
        console.error("Error fetching projects:", err);
      }
    };

    fetchProjects();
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
          {projects.map((proj) => (
            <div className="col-md-4 mb-3" key={proj._id}>
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{proj.title}</h5>
                  <p className="card-text">
                    <strong>ID:</strong> {proj.projectId} <br />
                    <strong>PI:</strong> {proj.piName} <br />
                    <strong>Status:</strong>{" "}
                    <span
                      className={`badge ${
                        proj.status === "Pending"
                          ? "bg-warning text-dark"
                          : proj.status === "Under Review"
                          ? "bg-info"
                          : proj.status === "Approved by R&D"
                          ? "bg-success"
                          : "bg-danger"
                      }`}
                    >
                      {proj.status}
                    </span>
                  </p>
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => navigate(`/summary?project=${proj._id}`)}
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
