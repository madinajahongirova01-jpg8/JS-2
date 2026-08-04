
let box: HTMLElement | null = document.querySelector(".box")
let add: HTMLElement | null = document.querySelector(".add")
let dialogAdd: HTMLDialogElement | null = document.querySelector(".dialogAdd")
let formAdd: HTMLFormElement | null = document.querySelector(".formAdd")
let cancel: HTMLElement | null = document.querySelector(".cancel")

let dialogEdit: HTMLDialogElement | null = document.querySelector(".dialogEdit")
let formEdit: HTMLFormElement | null = document.querySelector(".formEdit")
let closeI: HTMLElement | null = document.querySelector(".close")

let dialogInfo: HTMLDialogElement | null = document.querySelector(".dialogInfo")
let infoImage: HTMLImageElement | null = document.querySelector(".infoImage")
let infoName: HTMLElement | null = document.querySelector(".infoName")
let infoDesc: HTMLElement | null = document.querySelector(".infoDesc")
let closeInfo: HTMLElement | null = document.querySelector(".closeInfo")

const url = 'https://to-dos-api.softclub.tj/api/to-dos'
const image_url = "https://to-dos-api.softclub.tj/images/"

interface IImages {
    "id": number,
    "imageName": string
}

interface IObj {
    "id": number,
    "isCompleted": boolean,
    "images": IImages[],
    "name": string,
    "description": string
}

async function get() {
    try {
        let { data } = await axios.get(url)
        showUsers(data?.data)
    } catch (error) {
        console.error(error);
    }
}

if (add) {
    add.onclick = () => {
        dialogAdd?.showModal()
    }
}

if (formAdd) {
    formAdd.onsubmit = (e: SubmitEvent) => {
        e.preventDefault()

        const nameInput = formAdd!.elements.namedItem("inpName") as HTMLInputElement
        const descInput = formAdd!.elements.namedItem("inpDesc") as HTMLInputElement
        const imageInput = formAdd!.elements.namedItem("image") as HTMLInputElement

        let formData = new FormData()
        formData.append("Name", nameInput.value)
        formData.append("Description", descInput.value)

        if (imageInput.files && imageInput.files[0]) {
            formData.append("Images", imageInput.files[0])
        }

        addUser(formData)
        dialogAdd?.close()
        formAdd?.reset()
    }
}

if (cancel) {
    cancel.onclick = () => {
        dialogAdd?.close()
        formAdd?.reset()
    }
}

async function addUser(newUser: FormData) {
    try {
        await axios.post(url, newUser)
        get()
    } catch (error) {
        console.error(error);
    }
}

function showUsers(data: IObj[]) {
    if (box) {
        box.innerHTML = ""
    }

    data.forEach(el => {
        let div: HTMLElement | null = document.createElement("div")
        div.innerHTML = `
        <img src="${image_url}${el.images?.[0]?.imageName ?? ""}"/>
        <h1>${el.name}</h1>
        <p>${el.description}</p>
        <button class="del">Delete</button>
        <button class="edit">Edit</button>
        <button class="info">Info</button>
        `

        let del: HTMLElement | null = div.querySelector(".del")
        if (del) {
            del.onclick = () => {
                deleteUser(el.id)
            }
        }

        let info: HTMLElement | null = div.querySelector(".info")
        if (info) {
            info.onclick = () => {
                showInfo(el)
            }
        }

        let edit: HTMLElement | null = div.querySelector(".edit")
        if (edit) {
            edit.onclick = () => {
                dialogEdit?.showModal()

                if (formEdit) {
                    formEdit.onsubmit = (e: SubmitEvent) => {
                        e.preventDefault()

                        const nameInput = formEdit!.elements.namedItem("inpName") as HTMLInputElement
                        const descInput = formEdit!.elements.namedItem("inpDesc") as HTMLInputElement

                        let edited: IObj = {
                            ...el,
                            name: nameInput.value,
                            description: descInput.value
                        }

                        editUser(edited)
                        dialogEdit?.close()
                        formEdit?.reset()
                    }
                }
            }
        }

        box?.append(div)
    })
}

function showInfo(el: IObj) {
    if (infoName) infoName.textContent = el.name
    if (infoDesc) infoDesc.textContent = el.description
    if (infoImage) infoImage.src = `${image_url}${el.images?.[0]?.imageName ?? ""}`
    dialogInfo?.showModal()
}

if (closeInfo) {
    closeInfo.onclick = () => {
        dialogInfo?.close()
    }
}

if (closeI) {
    closeI.onclick = () => {
        dialogEdit?.close()
        formEdit?.reset()
    }
}

async function deleteUser(id: number) {
    try {
        await axios.delete(`${url}?id=${id}`)
        get()
    } catch (error) {
        console.error(error);
    }
}

async function editUser(edited: IObj) {
    try {
        await axios.put(`${url}/${edited.id}`, edited)
        get()
    } catch (error) {
        console.error(error);
    }
}

get()