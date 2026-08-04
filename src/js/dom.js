import { deleteUser } from "./api.js"

const box = document.querySelector('.box')
export function showUsers(users = []) {
    box.innerHTML = ''
    users.forEach((el) => {
        const container = document.createElement('div')
        container.innerHTML = `<img src="${el.avatar}" /><h1>${el.fullName}</h1><button class="del">Delete</button>`

        container.querySelector('.del').onclick = () => {
            deleteUser(el.id)
        }
        box.append(container)
    })
}


const plus = document.querySelector(".plus");
const addModal = document.querySelector(".addModal");
const addForm = document.querySelector("#addForm");
plus.onclick = () => {
    addModal.showModal();
};
let file = null;
addForm["file"].onchange = async () => {
    file = await fileToBase64(addForm["file"].files);
};

addForm.onsubmit = (e) => {
    e.preventDefault();

    let user = {
        fullName: addForm["name"].value,
        avatar: file,
        status: false,
    };
    postUser(user);
    addModal.close();
    addForm.reset();
};


