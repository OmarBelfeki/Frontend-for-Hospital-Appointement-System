import client from "./axiosClient";

export const PatientsApi = {
    create: (patient) => client.post("/patients", patient),
    getById: (id) => client.get(`/patients/${id}`),
    getAll: () => client.get("/patients")
};
