import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function ProjectDivisionForm() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    projectId: projectId || "",
    title: "",
    department: "CSE",
    piName: "Dr. Souradyuti Paul",
    totalFundReceived: "",
    bifurcationYear: "",
    divisionHeads: {
      "Manpower (including Interns)": "",
      Equipment: "",
      "Consumables/Contingency/Travel": "",
      "Bootcamps/Events": "",
      Overhead: "",
    },
    attachment: null,
  });

  // handle changes for both normal fields and division heads
  const handleChange = (e) => {
    const { name, value } = e.target;

    // If it's a head field
    if (formData.divisionHeads.hasOwnProperty(name)) {
      setFormData((prev) => ({
        ...prev,
        divisionHeads: { ...prev.divisionHeads, [name]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, attachment: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const formDataToSend = new FormData();
  formDataToSend.append("projectId", formData.projectId);
  formDataToSend.append("title", formData.title);
  formDataToSend.append("piName", formData.piName);
  formDataToSend.append("department", formData.department);
  formDataToSend.append("totalFundReceived", formData.totalFundReceived);
  formDataToSend.append("bifurcationYear", formData.bifurcationYear);
  formDataToSend.append("divisionHeads", JSON.stringify(formData.divisionHeads));
  if (formData.attachment) formDataToSend.append("attachment", formData.attachment);

  try {
    const res = await fetch("http://localhost:8000/project", {
      method: "POST",
      body: formDataToSend,
    });

    if (res.ok) {
      alert("✅ Project Division created successfully!");
      navigate("/dashboard");
    } else {
      alert("Failed to create project");
    }
  } catch (err) {
    console.error("Error:", err);
    alert("Server error, please try again");
  }
};


  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow p-4">
        <h4 className="mb-3 text-center text-primary">
          Project Registration Form
        </h4>
        <form onSubmit={handleSubmit}>
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Project ID</label>
              <input
                type="text"
                name="projectId"
                className="form-control"
                value={formData.projectId}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Project Title</label>
              <input
                type="text"
                name="title"
                className="form-control"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">PI Name</label>
              <input
                type="text"
                name="piName"
                className="form-control"
                value={formData.piName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Department</label>
              <input
                type="text"
                name="department"
                className="form-control"
                value={formData.department}
                readOnly
              />
            </div>
          </div>

          {/* Fund Info */}
          <div className="row mb-4">
            <div className="col-md-6">
              <label className="form-label">Total Fund Received (₹)</label>
              <input
                type="number"
                name="totalFundReceived"
                className="form-control"
                placeholder="Enter total fund"
                value={formData.totalFundReceived}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Fund Bifurcation for Year</label>
              <input
                type="text"
                name="bifurcationYear"
                className="form-control"
                placeholder="e.g., 2025-26"
                value={formData.bifurcationYear}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <h5 className="mt-4 mb-3 text-secondary">Headwise Division</h5>
          <div className="row mb-3">
            {Object.keys(formData.divisionHeads).map((head, index) => (
              <div className="col-md-4 mb-3" key={index}>
                <label className="form-label">{head}</label>
                <input
                  type="number"
                  name={head}
                  className="form-control"
                  placeholder="Enter amount"
                  value={formData.divisionHeads[head]}
                  onChange={handleChange}
                  required
                />
              </div>
            ))}
          </div>

          <div className="mb-4">
            <label className="form-label"><b>Attachment</b></label> <br/>
            <label className="form-label">Proof of Funds (PDF only)</label>
            <input
              type="file"
              className="form-control"
              accept=".pdf"
              onChange={handleFileChange}
              required
            />
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-success px-4 fw-semibold">
              Submit to R&D
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProjectDivisionForm;
