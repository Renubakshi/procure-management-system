import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function DashboardRND() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
  const fetchProjects = async () => {
    try {
      const res = await fetch("http://localhost:8000/projects/rnd");
      if (!res.ok) throw new Error("Failed to fetch projects");
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error("Error fetching projects:", err);
    }finally{
      setLoading(false);
    }
  };

  fetchProjects();
}, []);


  const updateStatus = async (id, action) => {
    try {
      const res = await fetch(`http://localhost:8000/project/${id}/${action}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) throw new Error("Failed to update status");
      alert(`Project ${action === "approve" ? "approved ✅" : "rejected ❌"}`);
      setProjects(projects.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      alert("Server error while updating project status");
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p>Loading projects...</p>
      </div>
    );
  }

  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow p-4">
        <h4 className="text-primary mb-4 text-center">R&D Dashboard</h4>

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
                  <tr key={p._id}>
                    <td>{p.projectId}</td>
                    <td>{p.title}</td>
                    <td>{p.piName}</td>
                    <td>{p.totalFundReceived}</td>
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
                          navigate(`/summary?project=${p._id}`)
                        }
                      >
                        View
                      </button>
                      <button
                        className="btn btn-sm btn-success me-2"
                        onClick={() => updateStatus(p._id, "approve")}
                      >
                        Approve
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => updateStatus(p._id, "reject")}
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

export default DashboardRND;
