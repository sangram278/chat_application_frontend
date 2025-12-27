import axios from "axios";

const BASE_URL = "http://localhost:8080/user"; // backend base URL

// -----------------------------
// User Authentication
// -----------------------------
export const loginUser = async (user) => {
  try {
    const response = await axios.post(`${BASE_URL}/login`, user);
    return response.data;
  } catch (err) {
    console.error("Login failed:", err);
    throw err;
  }
};

// -----------------------------
// User Registration
// -----------------------------
export const registerUser = async (user) => {
  try {
    const response = await axios.post(`${BASE_URL}/register`, user);
    return response.data;
  } catch (err) {
    console.error("Registration failed:", err);
    throw err;
  }
};

// -----------------------------
// Update Online/Offline Status
// -----------------------------
export const updateUserStatus = async (userId, online) => {
  try {
    await axios.put(`${BASE_URL}/status/${userId}?online=${online}`);
  } catch (err) {
    console.error(`Failed to update status for user ${userId}:`, err);
  }
};

// -----------------------------
// Get Registered Contacts
// -----------------------------
export const getRegisteredContacts = async (userId, contacts) => {
  try {
    const response = await axios.post(`${BASE_URL}/syncContacts/${userId}`, contacts);
    return response.data;
  } catch (err) {
    console.error(`Failed to fetch contacts for user ${userId}:`, err);
    throw err;
  }
};

// -----------------------------
// Optional: Fetch Conversation Messages (Backend integration)
// -----------------------------
export const getConversation = async (userId, contactId) => {
  try {
    const response = await axios.get(`http://localhost:8080/message/messages/${userId}/${contactId}`);
    return response.data;
  } catch (err) {
    console.error(`Failed to fetch conversation between ${userId} and ${contactId}:`, err);
    return [];
  }
};

// -----------------------------
// Optional: Mark message as seen
// -----------------------------
export const markMessageSeen = async (messageId) => {
  try {
    const response = await axios.put(`http://localhost:8080/message/messages/seen/${messageId}`);
    return response.data;
  } catch (err) {
    console.error(`Failed to mark message ${messageId} as seen:`, err);
  }
};


// open chat
export const openChat = (userId, contactId) => {
  return axios.put(`http://localhost:8080/chat/open/${userId}/${contactId}`);
};

// close chat
export const closeChat = (userId) => {
  return axios.put(`http://localhost:8080/chat/close/${userId}`);
};

// unseen notifications
export const getNotifications = async (userId) => {
  const res = await axios.get(`http://localhost:8080/notifications/${userId}`);
  return res.data;
};