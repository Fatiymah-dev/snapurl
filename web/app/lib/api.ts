import axios from "axios";  

const baseURL = "http://localhost:3001";
export const api = axios.create(
    {
        baseURL,
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
        }
    }
)

export const createLink = async (original_url: string) => {
    const response = await api.post("/links", { link: { original_url: original_url } });
    return response.data;
}

export const getLink = async (slug: string) => {
    const response = await api.get(`/${slug}`);
    return response.data;
}