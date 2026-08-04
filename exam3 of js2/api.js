import { showUser } from "./dom.js";

showUser()

let url = "https://6a07236bc83ba8ad9b3e868b.mockapi.io/users"

export async function get() {
    try {
        let { data } = await axios.get(`${url}`);
        showUser(data)
    } catch (error) {
        console.error(error)
    }
}

export async function deleteUser(id) {
    try {
        await axios.delete(`${url}/${id}`);
        get();
    } catch (error) {
        console.error(error);
    }
}

export async function post(user) {
    try {
        await axios.post(url, user);
        get();
    } catch (error) {
        console.error(error);
    }
}

export async function put(obj) {
    try {
        await axios.put(`${url}/${obj.id}`, obj);
        get();
    } catch (error) {
        console.error(error);
    }
}