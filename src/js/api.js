import { showUsers } from "./dom.js";

let url = 'https://6a2d4ab82edd4cb330d0fb26.mockapi.io/users'

export async function getUsers() {
    try {
        const { data } = await axios.get(url)
        showUsers(data)
    } catch (error) {
        console.error(error);
    }
}


export async function deleteUser(id) {
    try {
        await axios.delete(`${url}/${id}`)
        getUsers()
    } catch (error) {
        console.error(error);

    }
}

export async function postUser(user) {
    try {
        await axios.post(url.user)
    } catch (error) {
        console.log(error)
    }
}