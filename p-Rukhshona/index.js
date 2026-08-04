let data = [
  {
    id: 1,
    img: "./img/man-with-beard-avatar-character-isolated-icon-free-vector.jpg",
    name: "Ada Merino",
    email: "vosel@gmail.com",
    phone: "+34897896867",
    age: "53",
    country: "Venezuela",
    status: true
  },
  {
    id: 2,
    img: "./img/man-with-beard-avatar-character-isolated-icon-free-vector.jpg",
    name: "Agness Griffin",
    email: "vosel@gmail.com",
    phone: "+34897896867",
    age: "53",
    country: "Libya",
    status: false
  },
  {
    id: 3,
    img: "./img/man-with-beard-avatar-character-isolated-icon-free-vector.jpg",
    name: "Ada Merino",
    email: "vosel@gmail.com",
    phone: "+34897896867",
    age: "53",
    country: "Indonesia",
    status: true
  },
  {
    id: 4,
    img: "./img/man-with-beard-avatar-character-isolated-icon-free-vector.jpg",
    name: "Agness Griffin",
    email: "vosel@gmail.com",
    phone: "+34897896867",
    age: "35",
    country: "Kyrbati",
    status: false
  }
];


let search = document.querySelector(".search");
let selectStatus = document.querySelector(".selectStatus");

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
let add = document.querySelector(".add");
let closeEdit = document.querySelector(".saveClose");

let dialogAdd = document.querySelector(".dialogAdd");
let addImg = document.querySelector(".addImg");
let addName = document.querySelector(".addName");
let addEmail = document.querySelector(".addEmail");
let addPhone = document.querySelector(".addPhone");
let addAge = document.querySelector(".addAge");
let addCountry = document.querySelector(".addCountry");
let addStatus = document.querySelector(".addStatus");
let save = document.querySelector(".save");
let close = document.querySelector(".close");

let tbody = document.querySelector(".tbody");
///  формулаи search
search.oninput = () => {
  let found = data.filter(user => {
    return user.name.toLowerCase().includes(search.value.toLowerCase().trim());
  });
  showUsers(found);
};

///// формулаи selectStatus
selectStatus.onchange = () => {
  let filtered = data.filter(user => {
    if (selectStatus.value === "all") return true;
    if (selectStatus.value === "true") return user.status === true;
    if (selectStatus.value === "false") return user.status === false;
    return true;
  });
  showUsers(filtered);
};
///////// формулаи Add 
add.onclick = () => {
  dialogAdd.style.display = "flex";
  dialogAdd.showModal();
};

save.onclick = () => {
  let newUser = {
    id: Date.now(),
    img: addImg.value || "./images/User.jpg",
    name: addName.value,
    email: addEmail.value,
    phone: addPhone.value,
    age: addAge.value,
    country: addCountry.value,
    status: addStatus.value === "true"
  };
  data.push(newUser);
  showUsers(data);
  dialogAdd.style.display = "none";
  dialogAdd.close();
};

close.onclick = () => {
  dialogAdd.style.display = "none";
  dialogAdd.close();
};
//////////////////////////////////////////////
function showUsers(users) {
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
      <td class="${user.status ? 'verified' : 'rejected'}">${user.status ? "Verified" : "Rejected"}</td>
      <td>
        <button class="delete">Delete</button>
        <button class="edit">Edit</button>
        <button class="info">Info</button>
      </td>
    `;
//// то ҳамиҷара

//////  формулаи барои пайваст кардани (Delete, Edit, Info)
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
////////////  формулаи инфо 
    tr.querySelector(".info").onclick = () => {
      dialogInfo.innerHTML = `
        <img src="${user.img}" alt="">
        <h3>${user.name}</h3>
        <p>Email: ${user.email}</p>
        <p>Phone: ${user.phone}</p>
        <p>Age: ${user.age}</p>
        <p>Country: ${user.country}</p>
        <p>Status: ${user.status ? "Verified" : "Rejected"}</p>
        <button class="closeInfo">Close</button>
      `;
      dialogInfo.style.display = "flex";
      dialogInfo.showModal();
      dialogInfo.querySelector(".closeInfo").onclick = () => {
        dialogInfo.style.display = "none";
        dialogInfo.close();
      };
        };
    tbody.appendChild(tr);
  });
}
///// 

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
