let url="https://6a2d4aba2edd4cb330d0fb2d.mockapi.io/data"


let box=document.querySelector(".box")


let dialogAdd=document.querySelector(".dialogAdd")
let formAdd=document.querySelector(".formAdd")
let dialogEdit=document.querySelector(".dialogEdit")
let formEdit=document.querySelector(".formEdit")
let dialogDelete=document.querySelector(".dialogDelete")


let add=document.querySelector(".add")
let cancel=document.querySelector(".cancel")
let close=document.querySelector(".close")
let cancelDel=document.querySelector(".cancelDel")
let confirmDel=document.querySelector(".confirmDel")

let deletingId=0


//  Add 
cancel.onclick=()=>{
    dialogAdd.close()
    formAdd.reset()
}


async function getTasks(){
    try {
        let response=await fetch(url)
        let data=await response.json()
        showTasks(data)
    } catch (error) {
        console.log(error)
    }
}


// Delete
async function deleteTask(id){
    try {
        await fetch(`${url}/${id}`,{method:"DELETE"})
        getTasks() 
    } catch (error) {
        console.error(error)
    }
}


//  Add
add.onclick=()=>{
    dialogAdd.showModal()
}


// task нав
formAdd.onsubmit=(e)=>{
    e.preventDefault()

    let newTask={
        id:Date.now(),
        title:formAdd["inpTitle"].value,
        desc:formAdd["inpDesc"].value,
        done:false
    }

    addTask(newTask)
    dialogAdd.close()
    formAdd.reset()
}

async function addTask(task){
    try {
        await fetch(url,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(task)
        })
        getTasks()
    } catch (error) {
        console.error(error)
    }
}


//  edit
async function editTask(edited){
    try {
        await fetch(`${url}/${edited.id}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(edited)
        })
        getTasks()
    } catch (error) {
        console.error(error)
    }
}


//  delete
cancelDel.onclick=()=>{
    dialogDelete.close()
}


//  delete
confirmDel.onclick=()=>{
    deleteTask(deletingId)
    dialogDelete.close()
}



function showTasks(tasks){
    box.innerHTML=""

    tasks.forEach(task=>{
        let card=document.createElement("div")
        card.className="card"

        card.innerHTML=`
        <h3 style="text-decoration:${task.done && "line-through"}">${task.title}</h3>
        <p>${task.desc}</p>
        <div class="cardFooter">
            <div class="actions">
                <button class="edit">✏️</button>
                <button class="delete">🗑️</button>
            </div>
            <label class="doneWrap">
                <input type="checkbox" class="check" ${task.done && "checked"}>
                done
            </label>
        </div>
        `

        // status
        let check=card.querySelector(".check")
        check.onclick=()=>{
            editTask({
                ...task,
                done: !task.done
            })
        }

        // delete
        let btnDelete=card.querySelector(".delete")
        btnDelete.onclick=()=>{
            deletingId=task.id
            dialogDelete.showModal()
        }

        // edit
        let edit=card.querySelector(".edit")
        edit.onclick=()=>{
            dialogEdit.showModal()

            formEdit["inpTitle"].value=task.title
            formEdit["inpDesc"].value=task.desc

            // edit
            formEdit.onsubmit=(e)=>{
                e.preventDefault()

                let edited={
                    id:task.id,
                    title:formEdit["inpTitle"].value,
                    desc:formEdit["inpDesc"].value,
                    done:task.done
                }

                editTask(edited)
                dialogEdit.close()
                formEdit.reset()
            }
        }

        // edit 
        close.onclick=()=>{
            dialogEdit.close()
            formEdit.reset()
        }

        box.append(card)
    })
}


getTasks()