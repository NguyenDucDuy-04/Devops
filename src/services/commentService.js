import axios from "axios";

const API_URL = "http://localhost:5172/api/comments";

// Lấy comment theo productId
export const getComments = async (productId) => {
  const res = await axios.get(`${API_URL}/product/${productId}`);
  return res.data;
};


// Tạo comment (POST /api/comments/{productId})
export const createComment = async (productId, content) => {
  const token = localStorage.getItem("token");
  const res = await axios.post(
    `${API_URL}/${productId}`,
    { content },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

// Sửa comment (PUT /api/comments/{id})
export const updateComment = async (commentId, content) => {
  const token = localStorage.getItem("token");
  const res = await axios.put(
    `${API_URL}/${commentId}`,
    { content },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};


// Xóa comment (DELETE /api/comments/{id})
export const deleteComment = async (commentId) => {
  const token = localStorage.getItem("token");
  await axios.delete(`${API_URL}/${commentId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};


// 🔥 Admin: Lấy tất cả comment
export const getAllComments = async (token) => {
  const res = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// 🔥 Admin: Xóa comment theo ID
export const adminDeleteComment = async (id, token) => {
  await axios.delete(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// 🔥 Admin: Cập nhật comment
export const adminUpdateComment = async (id, content, token) => {
  const res = await axios.put(
    `${API_URL}/${id}`,
    { content },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};