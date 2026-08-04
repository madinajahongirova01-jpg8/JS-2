let url = "https://6a2d4aba2edd4cb330d0fb2d.mockapi.io/data"

let box = document.querySelector(".box")

let dialogAdd = document.querySelector(".dialogAdd")
let formAdd = document.querySelector(".formAdd")
let dialogEdit = document.querySelector(".dialogEdit")
let formEdit = document.querySelector(".formEdit")
let dialogDelete = document.querySelector(".dialogDelete")

let add = document.querySelector(".add")
let cancels = document.querySelectorAll(".cancel")
let closes = document.querySelectorAll(".close")
let cancelDel = document.querySelector(".cancelDel")
let confirmDel = document.querySelector(".confirmDel")

let deletingId = 0

// Close Add Dialog
cancels.forEach(btn => {
    btn.onclick = () => {
        dialogAdd.close()
        formAdd.reset()
    }
})

// Get
async function getTasks() {
    try {
        let response = await fetch(url)
        let data = await response.json()
        showTasks(data)
    } catch (error) {
        console.log(error)
    }
}

// Delete API
async function deleteTask(id) {
    try {
        await fetch(`${url}/${id}`, { method: "DELETE" })
        getTasks()
    } catch (error) {
        console.error(error)
    }
}

// Open Add Dialog
add.onclick = () => {
    dialogAdd.showModal()
}

// Submit Add Form
formAdd.onsubmit = (e) => {
    e.preventDefault()

    let newTask = {
        title: formAdd["inpTitle"].value,
        desc: formAdd["inpDesc"].value,
        image: formAdd["inpImg"].value || "https://placehold.co/160",
        price: parseFloat(formAdd["inpPrice"].value).toFixed(2),
        oldPrice: formAdd["inpOldPrice"].value ? parseFloat(formAdd["inpOldPrice"].value).toFixed(2) : null,
        done: false
    }

    addTask(newTask)
    dialogAdd.close()
    formAdd.reset()
}

// Add API
async function addTask(task) {
    try {
        await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(task)
        })
        getTasks()
    } catch (error) {
        console.error(error)
    }
}

// Edit API
async function editTask(edited) {
    try {
        await fetch(`${url}/${edited.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(edited)
        })
        getTasks()
    } catch (error) {
        console.error(error)
    }
}

// Cancel Delete
cancelDel.onclick = () => {
    dialogDelete.close()
}

// Confirm Delete
confirmDel.onclick = () => {
    deleteTask(deletingId)
    dialogDelete.close()
}

// Show Data
function showTasks(tasks) {
    box.innerHTML = ""

    tasks.forEach(task => {
        let card = document.createElement("div")
        card.className = "card"

        // Ҳисоб кардани фоида (You save)
        let saveAmount = ""
        if (task.oldPrice && Number(task.oldPrice) > Number(task.price)) {
            let diff = (Number(task.oldPrice) - Number(task.price)).toFixed(2)
            saveAmount = `<div class="saveText">You save $${diff}</div>`
        }

        card.innerHTML = `
            <img class="cardImg" src="${task.image}" alt="${task.title}">
            <div class="cardInfo">
                <div>
                    <h3 style="text-decoration: ${task.done ? "line-through" : "none"}">${task.title}</h3>
                    <p>${task.desc || 'Lorem ipsum dolor sit amet'}</p>
                    <div class="priceWrap">
                        $${task.price} 
                        ${task.oldPrice ? `<span>$${task.oldPrice}</span>` : ''}
                    </div>
                    ${saveAmount}
                    <div class="stars">★★★★☆</div>
                </div>
                <div class="cardFooter">
                    <div class="actions">
                        <button class="info">ℹ️</button>
                        <input type="checkbox" class="check" ${task.done ? "checked" : ""}>
                        <button class="delete">🗑️</button>
                        <button class="edit">✏️</button>
                    </div>
                </div>
            </div>
        `

        // Checkbox status
        let check = card.querySelector(".check")
        check.onclick = () => {
            editTask({
                ...task,
                done: !task.done
            })
        }

        // Trigger Delete
        let btnDelete = card.querySelector(".delete")
        btnDelete.onclick = () => {
            deletingId = task.id
            dialogDelete.showModal()
        }

        // Trigger Edit
        let edit = card.querySelector(".edit")
        edit.onclick = () => {
            dialogEdit.showModal()

            formEdit["inpTitle"].value = task.title
            formEdit["inpDesc"].value = task.desc || ""
            formEdit["inpImg"].value = task.image || ""
            formEdit["inpPrice"].value = task.price
            formEdit["inpOldPrice"].value = task.oldPrice || ""

            formEdit.onsubmit = (e) => {
                e.preventDefault()

                let edited = {
                    id: task.id,
                    title: formEdit["inpTitle"].value,
                    desc: formEdit["inpDesc"].value,
                    image: formEdit["inpImg"].value || "https://placehold.co/160",
                    price: parseFloat(formEdit["inpPrice"].value).toFixed(2),
                    oldPrice: formEdit["inpOldPrice"].value ? parseFloat(formEdit["inpOldPrice"].value).toFixed(2) : null,
                    done: task.done
                }

                editTask(edited)
                dialogEdit.close()
                formEdit.reset()
            }
        }

        // Close Edit Dialog
        closes.forEach(btn => {
            btn.onclick = () => {
                dialogEdit.close()
                formEdit.reset()
            }
        })

        box.append(card)
    })
}

getTasks()