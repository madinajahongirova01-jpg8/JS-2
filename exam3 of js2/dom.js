import { fileToBase64 } from "../config.js/config.js";
import { get, DeleteUser, post, put } from "./api.js";

let box = document.querySelector(".box");

let fileImg = null;
let deleteId = null;

const box = document.querySelector(".box")

export function showUser(users) {
    box.innerHTML = ""
    users.forEach(element => {
        let tr = document.createElement("tr")
        tr.innerHTML = `
        <input type="checkbox">
        <div>
            <img src="${element.image}"/>
            <div>
                <h3>${element.category}</h3>
                <p>${element.description}</p>
            </div>
        </div>
        <div>
            <h3>Visa</h3>
            <p>*****2468</p>
        </div>
        <div>
            <h3>${element.name}</h3>
            <p>${element.email}</p>
        </div>
        <h3>${element.status? "online" : "offline"}</h3>
        <h2>${element.price}</h2>
        <button class="info">Info</button>
        <button class="delete">Delete</button>
        <button class="edit">Edit</button>
        `
        let btnDelete = tr.querySelector(".delete")
        btnDelete.onclick = () => {
            deleteUser(element.id).showModal()
        }

        let editbtn = card.querySelector(".edit");
        editbtn.onclick = () => {
            EditShow(elem);
            dialogEdit.showModal();
        };

        box.appendChild(tr)
    });
}

let dialogDelete = document.querySelector(".dialogDelete");
let btnDeleteNo = document.querySelector(".btnDelNo");
let btnDeleteYes = document.querySelector(".btnDelYes");

btnDeleteNo.onclick = () => {
    dialogDelete.close();
};

btnDeleteYes.onclick = () => {
    DeleteUser(deleteId);
    dialogDelete.close();
};

let dialogAdd = document.querySelector(".dialogAdd");
let adduser = document.querySelector(".adduser");
let formAdd = document.querySelector(".formAdd");
let closeAdd = document.querySelector(".closeAdd");

adduser.onclick = () => {
    fileImg = null;
    dialogAdd.showModal();
};

closeAdd.onclick = () => {
    dialogAdd.close();
};

formAdd["file"].onchange = async () => {
    fileImg = await fileToBase64(formAdd["file"].files);
};

formAdd.onsubmit = (e) => {
    e.preventDefault();

    let obj = {
        image: formEdit["image"].value,
        category: formEdit["category"].value,
        decription: formEdit["decription"].value,
        name: formEdit["name"].value,
        email: formEdit["email"].value,
        status: formEdit["status"].value === "true",
        price: formEdit["price"].value,
        img: fileImg,
    };

    post(obj);

    dialogAdd.close();
    formAdd.reset();
    fileImg = null;
};

let dialogEdit = document.querySelector(".dialogEdit");
let formEdit = document.querySelector(".formEdit");
let closeEdit = document.querySelector(".closeEdit");

function EditShow(elem) {
    formEdit["image"].value = elem.image;
    formEdit["category"].value = elem.category;
    formEdit["description"].value = elem.description;
    formEdit["name"].value = elem.name;
    formEdit["email"].value = elem.description;
    formEdit["status"].value = String(elem.status);
    formEdit["price"].value = elem.price || "";

    fileImg = elem.img;

    formEdit.onsubmit = (e) => {
        e.preventDefault();

        let obj = {
            ...elem,
            image: formEdit["image"].value,
            category: formEdit["category"].value,
            decription: formEdit["decription"].value,
            name: formEdit["name"].value,
            email: formEdit["email"].value,
            status: formEdit["status"].value === "true",
            price: formEdit["price"].value,
            img: fileImg,
        };

        put(obj);

        dialogEdit.close();
        formEdit.reset();
    };
}

formEdit["file"].onchange = async () => {
    fileImg = await fileToBase64(formEdit["file"].files);
};

closeEdit.onclick = () => {
    dialogEdit.close();
};