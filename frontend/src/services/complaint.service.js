const API_URL = "https://fsd3-mt2-backend-istx.onrender.com/api/complaints";

export const getComplaints = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Failed to fetch complaints");
  return response.json();
};

export const getComplaintById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) throw new Error("Complaint not found");
  return response.json();
};

export const createComplaint = async (data) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to submit complaint");
  return response.json();
};

export const updateComplaint = async (id, data) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to update complaint");
  return response.json();
};

export const deleteComplaint = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete complaint");
  return response.json();
};
