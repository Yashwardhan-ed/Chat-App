import axios from "axios"
import { API_BASE_URL } from "./config"

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true, // always send cookies/credentials
})

export const signUp = async (credentials) => {
    try {
        const response = await api.post("/api/auth/signup", credentials);
        return response.data
    } catch(error){
        throw error.response.data;
    }
}

export const signIn = async (credentials) => {
    try {
        const response = await api.post("/api/auth/signin", credentials)
        return response.data;
    } catch(error){
        throw error.response.data;
    }
}