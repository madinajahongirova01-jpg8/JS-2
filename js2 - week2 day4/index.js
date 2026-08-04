let url="https://6a073311c83ba8ad9b3ea210.mockapi.io/data"

let tbody=document.querySelector(".tbody")
let dialogAdd=document.querySelector(".dialogAdd")
let formAdd=document.querySelector(".formAdd")
let dialogEdit=document.querySelector(".dialogEdit")
let formEdit=document.querySelector(".formEdit")
let dialogDelete=document.querySelector(".dialogDelete")
let dialogInfo=document.querySelector(".dialogInfo")
let add=document.querySelector(".add")
let cancel=document.querySelector(".cancel")
let close=document.querySelector(".close")
let prev=document.querySelector(".prev")
let next=document.querySelector(".next")

let pageP=1
let limitP=5

cancel.onclick=()=>{
    dialogAdd.close()
    formAdd.reset()
}

close.onclick=()=>{
    dialogEdit.close()
    formEdit.reset()
}

next.onclick=()=>{
    pageP++
    getUsers()
}

prev.onclick=()=>{
    if(pageP>1) pageP--
    getUsers()
}

add.onclick=()=>{
    dialogAdd.showModal()
}

async function getUsers(){
    try {
        let response=await fetch(`${url}?page=${pageP}&limit=${limitP}`)
        let data=await response.json()
        showUsers(data)
    } catch(error){
        console.log(error)
    }
}

async function addUser(user){
    try {
        await fetch(url,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(user)
        })
        getUsers()
    } catch(error){
        console.error(error)
    }
}

async function deleteUser(id){
    try {
        await fetch(`${url}/${id}`,{method:"DELETE"})
        getUsers()
    } catch(error){
        console.error(error)
    }
}

async function editUser(edited){
    try {
        await fetch(`${url}/${edited.id}`,{
            method:"PUT",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(edited)
        })
        getUsers()
    } catch(error){
        console.error(error)
    }
}

formAdd.onsubmit=(e)=>{
    e.preventDefault()
    let newUser={
        id:Date.now(),
        avatar:formAdd["inpImg"].value || "https://img.magnific.com/free-vector/user-blue-gradient_78370-4692.jpg?semt=ais_hybrid&w=740&q=80",
        name:formAdd["inpName"].value,
        status:formAdd["inpStatus"].value==="true"
    }
    addUser(newUser)
    dialogAdd.close()
    formAdd.reset()
}

function showUsers(users){
    tbody.innerHTML=""
    users.forEach(user=>{
        let tr=document.createElement("tr")
        tr.innerHTML=`
        <td><img src="${user.avatar}" alt=""></td>
        <td><h3>${user.name}</h3></td>
        <td>
            <p class="${user.status?"green":"red"}">
                ${user.status?"Active":"Inactive"}
                <input type="checkbox" class="check" ${user.status?"checked":""}>
            </p>
        </td>
        <td>
            <button class="delete">Delete</button>
            <button class="edit">Edit</button>
            <button class="info">Info</button>
        </td>
        `

        tr.querySelector(".check").onclick=()=>{
            editUser({...user, status:!user.status})
        }

        tr.querySelector(".delete").onclick=()=>{
            dialogDelete.showModal()
            document.getElementById("deleteName").textContent=user.name

            dialogDelete.querySelector(".cancelDel").onclick=()=>{
                dialogDelete.close()
            }

            dialogDelete.querySelector(".confirmDel").onclick=()=>{
                deleteUser(user.id)
                dialogDelete.close()
            }
        }

        tr.querySelector(".edit").onclick=()=>{
            dialogEdit.showModal()
            formEdit["inpName"].value=user.name
            formEdit["inpImg"].value=user.avatar
            formEdit["statusS"].value=user.status

            document.getElementById("previewName").textContent=user.name
            document.getElementById("previewAvatar").src=user.avatar
            let isOnline=user.status==true||user.status==="true"
            document.getElementById("previewStatus").textContent=isOnline?"● online":"● offline"
            document.getElementById("previewStatus").style.color=isOnline?"green":"gray"
            document.getElementById("statusDot").style.background=isOnline?"#22c55e":"gray"

            formEdit.onsubmit=(e)=>{
                e.preventDefault()
                editUser({
                    id:user.id,
                    name:formEdit["inpName"].value,
                    avatar:formEdit["inpImg"].value,
                    status:formEdit["statusS"].value
                })
                dialogEdit.close()
                formEdit.reset()
            }
        }

        tr.querySelector(".info").onclick=()=>{
            dialogInfo.showModal()
            dialogInfo.innerHTML=`
            <img src="${user.avatar}" alt="">
            <h3>${user.name}</h3>
            <p class="${user.status?"green":"red"}">
                ${user.status?"Active":"Inactive"}
            </p>
            <button class="closeInfo">Close</button>
            `
            dialogInfo.querySelector(".closeInfo").onclick=()=>{
                dialogInfo.close()
            }
        }

        tbody.append(tr)
    })
}

getUsers()