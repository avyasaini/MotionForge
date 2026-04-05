// src/services/api.js
const API_URL = "http://127.0.0.1:8081";

export const generateAnimation = async (prompt) => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Authentication token not found. Please log in again.");
  }

  try {
    const response = await fetch(`${API_URL}/api/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Add the Authorization header to send the token
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ user_prompt: prompt }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "An unknown error occurred.");
    }
    return await response.json();
  } catch (error) {
    console.error("Failed to generate animation:", error);
    throw error;
  }
};

export const signupUser = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/api/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Signup failed.");
    }
    return await response.json();
  } catch (error) {
    console.error("Signup failed:", error);
    throw error;
  }
};

export const loginUser = async (email, password) => {
  try {
    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);

    const response = await fetch(`${API_URL}/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Login failed.");
    }
    return await response.json();
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
};
export const getMyAnimations = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new Error("Authentication token not found.");
  }

  try {
    const response = await fetch(`${API_URL}/api/my-animations`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Failed to fetch animations.");
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch animations:", error);
    throw error;
  }
};
