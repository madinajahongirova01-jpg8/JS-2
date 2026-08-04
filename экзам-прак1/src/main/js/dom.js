import { deleteUser, addUser, editUser } from "./api.js"
import { base64 } from "../../config/config.js"


let box = document.querySelector(".box")
let add = document.querySelector(".add")
let dialogAdd = document.querySelector(".dialogAdd")
let formAdd = document.querySelector(".formAdd")
let close = document.querySelector(".close")


add.onclick = () => {
  dialogAdd.showModal()
}


let file = null;
formAdd["file"].onchange = async () => {
  file = await base64(formAdd["file"].files)
}


formAdd.onsubmit = (e) => {
  e.preventDefault()
  let newUser = {
    name: formAdd["inpName"].value,
    avatar: file,
    email: formAdd["inpEmail"].value
  }
  addUser(newUser)
  dialogAdd.close()
  formAdd.reset()
}
close.onclick = () => {
  dialogAdd.close()
  formAdd.reset()
}






let dialogEdit = document.querySelector(".dialogEdit")
let formEdit = document.querySelector(".formEdit")
let closeEdit = document.querySelector(".closeEdit")

let editFile = null;
let currentEditUser = null;

formEdit["file"].onchange = async () => {
  editFile = await base64(formEdit["file"].files)
}

formEdit.onsubmit = (e) => {
  e.preventDefault()
  let updatedUser = {
    ...currentEditUser,
    name: formEdit["inpName"].value,
    email: formEdit["inpEmail"].value,
    avatar: editFile || currentEditUser.avatar
  }
  editUser(updatedUser)
  dialogEdit.close()
  formEdit.reset()
  editFile = null
}

closeEdit.onclick = () => {
  dialogEdit.close()
  formEdit.reset()
  editFile = null
}





let ids = [];
export function showUsers(users) {
  box.innerHTML = ""

  users.forEach(user => {

    let card = document.createElement("div")
    card.classList.add("card")

    card.innerHTML = `
<img src="${user.avatar}" alt="">
<h1>${user.fullname}
<p>${user.email}</p></h1>
<h1>${user.fullname}
<p>${user.number}</p></h1>
<button class="delete">Delete</button>
<button class="edit">Edit</button>
<button class="info">Info</button>
<input type="checkbox" class="check">
`





    let check = card.querySelector(".check")

    check.onclick = () => {
      if (check.checked) {
        ids.push(user.id)
      }
      else {
        ids = ids.filter(id => id !== user.id)
      }
      console.log(ids)
    }


    let del = card.querySelector(".delete")
    del.onclick = () => {
      deleteUser(user.id)
    }


    let edit = card.querySelector(".edit")
    edit.onclick = () => {
      currentEditUser = user
      formEdit["img"].src = user.avatar
      formEdit["inpName"].value = user.name
      formEdit["inpEmail"].value = user.email
      editFile = null
      dialogEdit.showModal()
    }


    let info = card.querySelector(".info")

    info.onclick = () => {
      localStorage.setItem("userInfo", JSON.stringify(user))
      location.href = "../../../src/main/info/index.html"
    }
    box.append(card)
  })
}






let trash = document.querySelector(".trash")
trash.onclick = () => {
  ids.forEach(id => {
    deleteUser(id)
  })
}