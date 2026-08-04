let url = "https://6a2d4aba2edd4cb330d0fb2d.mockapi.io/a"

let box = document.querySelector(".box")
let tbody = document.querySelector(".tbody")

let dialogAdd = document.querySelector(".dialogAdd")
let formAdd = document.querySelector(".formAdd")
let dialogEdit = document.querySelector(".dialogEdit")
let formEdit = document.querySelector(".formEdit")
let dialogInfo = document.querySelector(".dialogInfo")

let add = document.querySelector(".add")
let cancel = document.querySelector(".cancel")
let close = document.querySelector(".close")
let searchInp = document.querySelector(".search-inp")



let pageP = 1 
let limitP = 5




cancel.onclick = () => {
    dialogAdd.close()
    formAdd.reset()
}

async function getUsers() {
    try {
        let searchUrl = `${url}?page=${pageP}&limit=${limitP}&name=${searchInp.value}`
        let response = await fetch(searchUrl)
        let data = await response.json()
        showUsers(data)
    } catch(error){
        console.log(error)
    }
}

async function deleteUser(id) {
    try {
        await fetch(`${url}/${id}`, { method: "DELETE" })
        getUsers() 
    } catch (error) {
        console.error(error)
    }
}


    add.onclick = () => {
        dialogAdd.showModal()
    }


formAdd.onsubmit = (e) => {
    e.preventDefault()
    let newUser = {
        id: Date.now(),
        avatar: formAdd["inpImg"].value || "https://static.vecteezy.com/system/resources/thumbnails/022/014/184/small/user-icon-member-login-isolated-vector.jpg",
        name: formAdd["inpName"].value,
        status: false
    }

    addUser(newUser)
    dialogAdd.close()
    formAdd.reset()
}

async function addUser(user) {
    try {
        await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        })
        getUsers()
    } catch (error) {
        console.error(error)
    }
}

async function editUser(edited) {
    try {
        await fetch(`${url}/${edited.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(edited)
        })
        getUsers()
    } catch (error) {
        console.error(error)
    }
}

function showUsers(users) {
    tbody.innerHTML = ""
    

    users.forEach(user => {
        let tr = document.createElement("tr")
        tr.innerHTML = `
        <td><img src="${user.avatar}" alt=""></td>
        <td><h4 style="margin:0; font-size:15px;">${user.name}</h4></td>
        <td>
            <p class="${user.status ? "green" : "red"}" style="margin:0;">
                ${user.status ? "In Stock" : "Out of Stock"}
                <input type="checkbox" class="check" ${user.status ? "checked" : ""}>
            </p>
        </td>
        <td>
            <button class="action-btn edit">Edit</button>
            <button class="action-btn info">Info</button>
            <button class="action-btn delete">Delete</button>
        </td>
        `
        
     
         let check = tr.querySelector(".check")
         check.onclick = () => {
            editUser({
                ...user,
                status: !user.status
            })
         }

        let btnDelete = tr.querySelector(".delete")
        btnDelete.onclick = () => {
            deleteUser(user.id)
        }

        let edit = tr.querySelector(".edit")
        edit.onclick = () => {
            dialogEdit.showModal()

            formEdit["inpName"].value = user.name
            formEdit["inpImg"].value = user.avatar
            formEdit["statusS"].value = user.status.toString() 

            formEdit.onsubmit = (e) => {
                e.preventDefault()
                let Statuse = formEdit["statusS"].value === "true"

                let edited = {
                    id: user.id,
                    name: formEdit["inpName"].value,
                    avatar: formEdit["inpImg"].value,
                    status: Statuse 
                }

                editUser(edited)
                dialogEdit.close()
                formEdit.reset()
            }
        }

        close.onclick = () => {
            dialogEdit.close()
            formEdit.reset()
        }

        let info = tr.querySelector(".info")
        info.onclick = () => {
            dialogInfo.showModal()
            dialogInfo.innerHTML = `
            <div class="info-card">
                <img src="${user.avatar}" alt="">
                <h3 style="margin:5px 0;">${user.name}</h3>
                <h3 style="margin:5px 0;">●●●●●●</h3>
                <h3 style="margin:5px 0;">$1200</h3>
                <p class="${user.status ? "green" : "red"}" style="margin:0;">
                    Status: ${user.status ? "In Stock " : "Our of Stock"}
                </p>
                <button type="button" class="action-btn closeInfo" style="margin-top:15px; width:100%; padding:10px; background:#f1f5f9; color:#475569; border-radius:6px;">Close</button>
            </div>
            `

            let closeInfo = dialogInfo.querySelector(".closeInfo")
            closeInfo.onclick = () => {
                dialogInfo.close()
            }
        }
        tbody.append(tr)
    })
}

getUsers()