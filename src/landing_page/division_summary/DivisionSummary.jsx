import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function DivisionSummary() {
  const location = useLocation();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);

  // Extract project ID from query params
  const queryParams = new URLSearchParams(location.search);
  const projectId = queryParams.get("project");

  useEffect(() => {
    const storedProjects = JSON.parse(localStorage.getItem("projects")) || [];
    const found = storedProjects.find((p) => p.projectId === projectId);
    setProject(found);
  }, [projectId]);

  if (!project) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center">
          Project not found.
        </div>
        <div className="text-center mt-3">
          <button className="btn btn-secondary" onClick={() => navigate(-1)}>
            ⬅ Back
          </button>
        </div>
      </div>
    );
  }

  const totalDivision = Object.values(project.divisionHeads).reduce(
    (sum, val) => sum + Number(val || 0),
    0
  );

  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="text-primary mb-0">Project Division Summary</h4>
          <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate(-1)}>
            ⬅ Back
          </button>
        </div>

        <hr />

        <div className="row mb-4">
          <div className="col-md-6">
            <p><strong>Project ID:</strong> {project.projectId}</p>
            <p><strong>Title:</strong> {project.title}</p>
            <p><strong>PI Name:</strong> {project.piName}</p>
          </div>
          <div className="col-md-6">
            <p><strong>Department:</strong> {project.department}</p>
            <p><strong>Year:</strong> {project.year}</p>
            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`badge ${
                  project.status === "Pending"
                    ? "bg-warning text-dark"
                    : project.status === "Sent to R&D"
                    ? "bg-info"
                    : "bg-success"
                }`}
              >
                {project.status}
              </span>
            </p>
          </div>
        </div>

        <h5 className="text-secondary mb-3">Headwise Division</h5>
        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th>Head</th>
              <th>Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(project.divisionHeads).map(([head, amount], index) => (
              <tr key={index}>
                <td>{head}</td>
                <td>{amount}</td>
              </tr>
            ))}
            <tr className="fw-bold table-light">
              <td>Total</td>
              <td>{totalDivision}</td>
            </tr>
          </tbody>
        </table>

        <div className="mt-4">
          <p>
            <strong>Total Fund Received:</strong> ₹{project.totalFund}
          </p>
          <p>
            <strong>Attachment:</strong> {project.attachment}
          </p>
        </div>

        <div className="text-center mt-4">
          <button className="btn btn-success px-4" onClick={() => alert("✅ Forwarded to R&D (dummy action)")}>
            Forward to R&D
          </button>
        </div>
      </div>
    </div>
  );
}

export default DivisionSummary;
