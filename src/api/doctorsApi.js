import client from "./axiosClient";

export const DoctorsApi = {
    getAll: () => client.get("/doctors"),
    getById: (id) => client.get(`/doctors/${id}`),
    create: (doctor) => client.post("/doctors", doctor)
};
