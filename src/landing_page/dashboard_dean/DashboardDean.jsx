import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function DashboardDean() {
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedProjects = JSON.parse(localStorage.getItem("projects")) || [];
    const underReview = storedProjects.filter(
      (p) => p.status === "Under Review" || p.status?.includes("R&D")
    );
    setProjects(underReview);
  }, []);

  const updateStatus = (projectId, action) => {
    const stored = JSON.parse(localStorage.getItem("projects")) || [];
    const updated = stored.map((p) => {
      if (p.projectId === projectId) {
        let newStatus = action === "approve" ? "Approved by Dean" : "Rejected by Dean";

        // Combine logic if R&D already acted
        if (p.status === "Approved by R&D" && action === "approve") newStatus = "Fully Approved";
        if (p.status === "Rejected by R&D" && action === "reject") newStatus = "Fully Rejected";

        return { ...p, status: newStatus };
      }
      return p;
    });

    localStorage.setItem("projects", JSON.stringify(updated));
    setProjects(updated.filter((p) => p.status === "Under Review" || p.status?.includes("R&D")));
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow p-4">
        <h4 className="text-primary mb-4 text-center">Dean Dashboard</h4>

        {projects.length === 0 ? (
          <div className="alert alert-info text-center">
            No projects under review.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Project ID</th>
                  <th>Title</th>
                  <th>PI Name</th>
                  <th>Total Fund</th>
                  <th>Current Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.projectId}>
                    <td>{p.projectId}</td>
                    <td>{p.title}</td>
                    <td>{p.piName}</td>
                    <td>{p.totalFund}</td>
                    <td>
                      <span
                        className={`badge ${
                          p.status.includes("Reject")
                            ? "bg-danger"
                            : p.status.includes("Approve")
                            ? "bg-success"
                            : "bg-secondary"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() =>
                          navigate(`/summary?project=${p.projectId}`)
                        }
                      >
                        View
                      </button>
                      <button
                        className="btn btn-sm btn-success me-2"
                        onClick={() => updateStatus(p.projectId, "approve")}
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => updateStatus(p.projectId, "reject")}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardDean;
