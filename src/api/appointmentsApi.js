import client from "./axiosClient";

export const AppointmentsApi = {
    create: (apt) => client.post("/appointments", apt),
    getForPatient: (pid) => client.get(`/appointments/patient/${pid}`),
    getForDoctor: (did) => client.get(`/appointments/doctor/${did}`),
    delete: (id) => client.delete(`/appointments/${id}`)
};
