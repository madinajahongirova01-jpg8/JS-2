"use strict";
let box = document.querySelector(".box");
let add = document.querySelector(".add");
let dialogAdd = document.querySelector(".dialogAdd");
let formAdd = document.querySelector(".formAdd");
let cancel = document.querySelector(".cancel");
let dialogEdit = document.querySelector(".dialogEdit");
let formEdit = document.querySelector(".formEdit");
let closeI = document.querySelector(".close");
let dialogInfo = document.querySelector(".dialogInfo");
let infoImage = document.querySelector(".infoImage");
let infoName = document.querySelector(".infoName");
let infoDesc = document.querySelector(".infoDesc");
let closeInfo = document.querySelector(".closeInfo");
const url = 'https://to-dos-api.softclub.tj/api/to-dos';
const image_url = "https://to-dos-api.softclub.tj/images/";
async function get() {
    try {
        let { data } = await axios.get(url);
        showUsers(data?.data);
    }
    catch (error) {
        console.error(error);
    }
}
if (add) {
    add.onclick = () => {
        dialogAdd?.showModal();
    };
}
if (formAdd) {
    formAdd.onsubmit = (e) => {
        e.preventDefault();
        const nameInput = formAdd.elements.namedItem("inpName");
        const descInput = formAdd.elements.namedItem("inpDesc");
        const imageInput = formAdd.elements.namedItem("image");
        let formData = new FormData();
        formData.append("Name", nameInput.value);
        formData.append("Description", descInput.value);
        if (imageInput.files && imageInput.files[0]) {
            formData.append("Images", imageInput.files[0]);
        }
        addUser(formData);
        dialogAdd?.close();
        formAdd?.reset();
    };
}
if (cancel) {
    cancel.onclick = () => {
        dialogAdd?.close();
        formAdd?.reset();
    };
}
async function addUser(newUser) {
    try {
        await axios.post(url, newUser);
        get();
    }
    catch (error) {
        console.error(error);
    }
}
function showUsers(data) {
    if (box) {
        box.innerHTML = "";
    }
    data.forEach(el => {
        let div = document.createElement("div");
        div.innerHTML = `
        <img src="${image_url}${el.images?.[0]?.imageName ?? ""}"/>
        <h1>${el.name}</h1>
        <p>${el.description}</p>
        <button class="del">Delete</button>
        <button class="edit">Edit</button>
        <button class="info">Info</button>
        `;
        let del = div.querySelector(".del");
        if (del) {
            del.onclick = () => {
                deleteUser(el.id);
            };
        }
        let info = div.querySelector(".info");
        if (info) {
            info.onclick = () => {
                showInfo(el);
            };
        }
        let edit = div.querySelector(".edit");
        if (edit) {
            edit.onclick = () => {
                dialogEdit?.showModal();
                if (formEdit) {
                    formEdit.onsubmit = (e) => {
                        e.preventDefault();
                        const nameInput = formEdit.elements.namedItem("inpName");
                        const descInput = formEdit.elements.namedItem("inpDesc");
                        let edited = {
                            ...el,
                            name: nameInput.value,
                            description: descInput.value
                        };
                        editUser(edited);
                        dialogEdit?.close();
                        formEdit?.reset();
                    };
                }
            };
        }
        box?.append(div);
    });
}
function showInfo(el) {
    if (infoName)
        infoName.textContent = el.name;
    if (infoDesc)
        infoDesc.textContent = el.description;
    if (infoImage)
        infoImage.src = `${image_url}${el.images?.[0]?.imageName ?? ""}`;
    dialogInfo?.showModal();
}
if (closeInfo) {
    closeInfo.onclick = () => {
        dialogInfo?.close();
    };
}
if (closeI) {
    closeI.onclick = () => {
        dialogEdit?.close();
        formEdit?.reset();
    };
}
async function deleteUser(id) {
    try {
        await axios.delete(`${url}?id=${id}`);
        get();
    }
    catch (error) {
        console.error(error);
    }
}
async function editUser(edited) {
    try {
        await axios.put(`${url}/${edited.id}`, edited);
        get();
    }
    catch (error) {
        console.error(error);
    }
}
get();
//# sourceMappingURL=main.js.map