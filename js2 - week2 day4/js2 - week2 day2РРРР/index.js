let url="https://6a2d4aba2edd4cb330d0fb2d.mockapi.io/data"


let box=document.querySelector(".box")
let tbody=document.querySelector(".tbody")


let dialogAdd=document.querySelector(".dialogAdd")
let formAdd=document.querySelector(".formAdd")
let dialogEdit=document.querySelector(".dialogEdit")
let formEdit=document.querySelector(".formEdit")
let dialogInfo=document.querySelector(".dialogInfo")


let add=document.querySelector(".add")
let cancel=document.querySelector(".cancel")
let close=document.querySelector(".close")
let prev=document.querySelector(".prev")
let next=document.querySelector(".next")

let pageP=1
let limitP=5


// ====== Бастани dialog Add ======
cancel.onclick=()=>{
    dialogAdd.close()
    formAdd.reset()
}


async function getUsers(){
    try {
        let response=await fetch(`${url}?page=${pageP}&limit=${limitP}`)
        let data=await response.json()
        showUsers(data) 
    } catch (error) {
        console.log(error)
    }
}


// next 
next.onclick=()=>{
    pageP++
    getUsers()
}

//  prev 
prev.onclick=()=>{
    if(pageP>1){
        pageP--
    }
    getUsers()
}


// Delete 
async function deleteUser(id){
    try {
        await fetch(`${url}/${id}`,{method:"DELETE"})
        getUsers() // refresh
    } catch (error) {
        console.error(error)
    }
}


//  Add 
add.onclick=()=>{
    dialogAdd.showModal()
}


//  user нав 
formAdd.onsubmit=(e)=>{
    e.preventDefault()

    let newUser={
        id:Date.now(),
        avatar:formAdd["inpImg"].value || "https://img.magnific.com/free-vector/user-blue-gradient_78370-4692.jpg?semt=ais_hybrid&w=740&q=80",
        name:formAdd["inpName"].value,
        status:false
    }

    addUser(newUser)
    dialogAdd.close()
    formAdd.reset()
}


//user-ро ба server илова кардан 
async function addUser(user){
    try {
        await fetch(url,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(user)
        })
        getUsers()
    } catch (error) {
        console.error(error)
    }
}


//  edit 
async function editUser(edited){
    try {
        await fetch(`${url}/${edited.id}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(edited)
        })
        getUsers()
    } catch (error) {
        console.error(error)
    }
}


// 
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

        // status 
        let check=tr.querySelector(".check")
        check.onclick=()=>{
            editUser({
                ...user,
                status: !user.status
            })
        }

        // delete
        let btnDelete=tr.querySelector(".delete")
        btnDelete.onclick=()=>{
            deleteUser(user.id)
        }

        // edit 
        let edit=tr.querySelector(".edit")
        edit.onclick=()=>{
            dialogEdit.showModal()

            formEdit["inpName"].value=user.name
            formEdit["inpImg"].value=user.avatar
            formEdit["statusS"].value=user.status

            // edit 
            formEdit.onsubmit=(e)=>{
                e.preventDefault()

                let edited={
                    id:user.id,
                    name:formEdit["inpName"].value,
                    avatar:formEdit["inpImg"].value,
                    status:formEdit["statusS"].value
                }

                editUser(edited)
                dialogEdit.close()
                formEdit.reset()
            }
        }

        // edit  
        close.onclick=()=>{
            dialogEdit.close()
            formEdit.reset()
        }

        // info 
        let info=tr.querySelector(".info")
        info.onclick=()=>{
            dialogInfo.showModal()

            dialogInfo.innerHTML=`
            <img src="${user.avatar}" alt="">
            <h3>${user.name}</h3>
            <p class="${user.status?"green":"red"}">
                ${user.status?"Active":"Inactive"}
            </p>
            <button class="closeInfo">Close</button>
            `

            let closeInfo=dialogInfo.querySelector(".closeInfo")
            closeInfo.onclick=()=>{
                dialogInfo.close()
            }
        }
        tbody.append(tr)
    })
}


getUsers()