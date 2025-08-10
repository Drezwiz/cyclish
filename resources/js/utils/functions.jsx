import axios from "axios";

export async function getToken() {
    const response = await axios.get("/api/get-token")
    return response.data.access_token
}