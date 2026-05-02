import axios from 'axios';

const API_URL = "http://localhost:8080/api/posts";

export const getAllPosts = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const createPost = async (formData, userId) => {
    const response = await axios.post(`${API_URL}/user/${userId}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const deletePost = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
};

export const updatePost = async (id, formData) => {
    const response = await axios.put(`${API_URL}/${id}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};