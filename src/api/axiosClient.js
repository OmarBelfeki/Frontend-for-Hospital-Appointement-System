import axios from "axios";

const client = axios.create({
    baseURL: "http://localhost:2002",
    headers: { "Content-Type": "application/json" }
});

export default client;
