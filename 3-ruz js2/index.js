
let data = [
  {
    id: 1,
    img: "./img/219983.png",
    name: "Ada Merino",
    email: "vosel@gmail.com",
    phone: "+34897896867",
    age: "53",
    country: "Venezuela",
    status: true
  },
  {
    id: 2,
    img: "./img/219983.png",
    name: "Agness Griffin",
    email: "vosel@gmail.com",
    phone: "+34897896867",
    age: "53",
    country: "Libya",
    status: false
  },
  {
    id: 3,
    img: "./img/219983.png",
    name: "Ada Merino",
    email: "vosel@gmail.com",
    phone: "+34897896867",
    age: "53",
    country: "Indonesia",
    status: true
  },
  {
    id: 4,
    img: "./img/219983.png",
    name: "Agness Griffin",
    email: "vosel@gmail.com",
    phone: "+34897896867",
    age: "35",
    country: "Kyrbati",
    status: false
  }
];

let currentEditId = null;
let search = document.querySelector(".search")
let selectStatus = document.querySelector(".selectStatus")

let tbody = document.querySelector(".tbody")

let dialogAdd = document.querySelector(".dialogAdd")
let addImg = document.querySelector(".addImg")
let addName = document.querySelector(".addName")
let addEmail = document.querySelector(".addEmail")
let addPhone = document.querySelector(".addPhone")
let addAge = document.querySelector(".addAge")
let addCountry = document.querySelector(".addCountry")
let addStatus = document.querySelector(".addStatus")
let save = document.querySelector(".save")
let close = document.querySelector(".close")

let add = document.querySelector(".add")

let dialogInfo = document.querySelector(".dialogInfo");
let dialogEdit = document.querySelector(".dialogEdit");
let inpImg = document.querySelector(".inpImg");
let inpName = document.querySelector(".inpName");
let inpEmail = document.querySelector(".inpEmail");
let inpPhone = document.querySelector(".inpPhone");
let inpAge = document.querySelector(".inpAge");
let inpCountry = document.querySelector(".inpCountry");
let inpStatus = document.querySelector(".inpStatus");
let saveEdit = document.querySelector(".saveEdit");
let closeEdit = document.querySelector(".saveClose");

///  формулаи search

search.oninput =() => {
    let found = data.filter(user =>{
        return user.name.toLowerCase().includes(search.value.toLowerCase().trim())
    })
    showUsers(found)
}

///// формулаи selectStatus
selectStatus.onchange = () => {
    let filtered = data.filter(user =>{
        if(selectStatus.value === "all") return true
        if(selectStatus.value === "true") return user.status ===true
        if(selectStatus.value === "false") return user.status ===false
        return true
    })
    showUsers(filtered)
}

add.onclick = () => {
    dialogAdd.style.display = "flex"
    dialogAdd.showModal()
};

save.onclick = () => {
     let newUser = {
        id: Date.now(),
        img: addImg.value || "./img/219983.png",
        name: addName.value,
        phone:addPhone.value,
        age: addAge.value,
        country:addCountry.value,
        status:addStatus.value === "true"
     };
     data.push(newUser);
     showUsers(data);
     dialogAdd.style.display = "none";
     dialogAdd.close();
};
close.onclick = () =>{
     dialogAdd.style.display = "none";
     dialogAdd.close();
};

function showUsers(users){
    tbody.innerHTML = "";
    users.forEach(user => {
        let tr = document.createElement("tr");
        tr.innerHTML = `
                <td>${user.id}</td>
                 <td><img src="${user.img}" alt=""></td>
                 <td>${user.name}</td>
                <td>${user.phone}</td>
                <td>${user.age}</td>
                <td>${user.country}</td>
                <td class = "${user.status ? 'verified' : 'rejected'}">${user.status ? "Verified" : "Rejected"}</td>
                 <td>
        <button class="delete">Delete</button>
        <button class="edit">Edit</button>
        <button class="info">Info</button>
      </td>
        `
          tr.querySelector(".delete").onclick = () => {
      data = data.filter(u => u.id !== user.id);
      showUsers(data);
    };

    tr.querySelector(".edit").onclick = () => {
      currentEditId = user.id;
      inpImg.value = user.img;
      inpName.value = user.name;
      inpEmail.value = user.email;
      inpPhone.value = user.phone;
      inpAge.value = user.age;
      inpCountry.value = user.country;
      inpStatus.value = user.status.toString();
      dialogEdit.style.display = "flex";
      dialogEdit.showModal();
    };
          tr.querySelector(".delete").onclick = () => {
            data = data.filter(u => u.id !== user.id);
            showUsers(data);
        };

 tbody.append(tr);
 add.onclick = () => {
     // ФОРМУЛАИ ТОЗА КАРДАНИ ИНПУТҲО:
  addImg.value = "";
  addName.value = "";
  addEmail.value = "";
  addPhone.value = "";
  addAge.value = "";
  addCountry.value = "";
  addStatus.value = "true"; 
  dialogAdd.style.display = "flex";
  dialogAdd.showModal();
};
///////// formulai info
tr.querySelector(".info").onclick = () => {
    dialogInfo.innerHTML = `
    <p><img src="${user.img}" alt=""></p>
    <p>${user.name}</p>
    <p>${user.email}</p>
    <p>${user.phone}</p>
    <p>${user.age}</p>
    <p>${user.country}</p>
    <p>Status: ${user.status ? "Verified" : "Rejected"}</p>
    <button class="closeInfo">Close</button>
    `
                dialogInfo.style.display = "flex";
                dialogInfo.showModal();
                dialogInfo.querySelector(".closeInfo").onclick = () => {
                    dialogInfo.style.display = "none";
                    dialogInfo.close();
                };
            }
            tbody.appendChild(tr);
        });
}
//////////



saveEdit.onclick = () => {
  let user = data.find(u => u.id === currentEditId);
  if (user) {
    user.img = inpImg.value;
    user.name = inpName.value;
    user.email = inpEmail.value;
    user.phone = inpPhone.value;
    user.age = inpAge.value;
    user.country = inpCountry.value;
    user.status = inpStatus.value === "true";
    showUsers(data);
  }
  dialogEdit.style.display = "none";
  dialogEdit.close();
};

closeEdit.onclick = () => {
  dialogEdit.style.display = "none";
  dialogEdit.close();
};

showUsers(data);
