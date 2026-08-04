import { showUsers } from "./dom.js"
import { base64, url } from "../../config/config.js"

let allUsers = []







export async function getUsers() {
  try {
    let { data } = await axios.get(url)
    allUsers = data
    showUsers(allUsers)
  } catch (error) {
    console.error(error)
  }
}







export function searchUsers(text) {
  if (!text) {
    showUsers(allUsers)
    return
  }

  const result = allUsers.filter((user) =>
    user.name.toLowerCase().includes(text.toLowerCase())
  )

  showUsers(result)
}







export async function deleteUser(id) {
  try {
    await axios.delete(`${url}/${id}`)
    getUsers()
  } catch (error) {
    console.error(error)
  }
}











export async function addUser(newUser) {
  try {
    await axios.post(url, newUser)
    getUsers()
  } catch (error) {
    console.error(error)
  }
}








export async function editUser(newUser) {
  try {
    await axios.put(`${url}/${newUser.id}`, newUser)
    getUsers()
  } catch (error) {
    console.error(error)
  }
}