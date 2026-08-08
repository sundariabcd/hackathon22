const API_BASE_URL = "http://localhost:8000/api";

export async function loginUser(email, password) {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) throw new Error("Auth failed");
    return await res.json();
  } catch (err) {
    console.warn("Backend API offline, using local auth context fallback");
    return { token: "token_mock", user: { id: "usr_001", name: "Sundar Rajan", email, phone: "+91 98765 43210" } };
  }
}

export async function fetchTasksApi(date) {
  try {
    const url = date ? `${API_BASE_URL}/tasks?date=${date}` : `${API_BASE_URL}/tasks`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Fetch tasks failed");
    return await res.json();
  } catch (err) {
    return null; // Fallback to mock state
  }
}

export async function generateScheduleApi(cumulativeText, routine) {
  try {
    const res = await fetch(`${API_BASE_URL}/ai/generate-schedule`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cumulative_text: cumulativeText, routine })
    });
    if (!res.ok) throw new Error("Schedule generation failed");
    return await res.json();
  } catch (err) {
    return null;
  }
}

export async function getWhatNextApi() {
  try {
    const res = await fetch(`${API_BASE_URL}/ai/what-next`);
    if (!res.ok) throw new Error("What next failed");
    return await res.json();
  } catch (err) {
    return null;
  }
}
