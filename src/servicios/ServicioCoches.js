import http from "./http-axios.js";

class ServicioCoche {
    getAll() {
        return http.get("/coches")
    }

    get(id) {
        return http.get(`/coches/${id}`)
    }

    create(data) {
        return http.post("/coches", data)
    }

    update(id, data) {
        return http.put(`/coches/${id}`, data)
    }

    delete(id) {
        return http.delete(`/coches/${id}`)
    }
}
export default new ServicioCoche();