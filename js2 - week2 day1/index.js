function data(salom) {
  let users = [...salom];

  return (type = 'GET', action) => {
    return new Promise((res, rej) => {
      setTimeout(() => {

        if (type === 'GET') {
          return res([...users]);
        }

        if (type === 'POST') {
          users.push({ id: Date.now(), ...action.payload });
          return res([...users]);
        }

        if (type === 'PUT') {
          users = users.map(u => u.id === action.payload.id ? action.payload : u);
          return res([...users]);
        }

        if (type === 'DELETE') {
          users = users.filter(u => u.id !== action.payload);
          return res([...users]);
        }

        if (type === 'PATCH') {
          users = users.map(u => u.id === action.payload ? { ...u, status: !u.status } : u);
          return res([...users]);
        }

        return rej('404 Not Found');
      }, 100);
    });
  };
}

const inner = data([
  { id: 1, img: "./img/man-with-beard-avatar-character-isolated-icon-free-vector.jpg", name: "Horshad Pathole", email: "itsolutionstuff@gmail.com",  status: true  },
  { id: 2, img: "./img/man-with-beard-avatar-character-isolated-icon-free-vector.jpg", name: "Parash Patel",    email: "aatmaninfoteach@gmail.com", status: false },
  { id: 3, img: "./img/man-with-beard-avatar-character-isolated-icon-free-vector.jpg", name: "Hardik Savani",   email: "admin@gmail.com",           status: true  },
]);

const tbody      = document.querySelector(".tbody");
const search     = document.querySelector(".search");
const add        = document.querySelector(".add");

const dialogEdit = document.querySelector(".dialogEdit");
const inpImg     = document.querySelector(".inpImg");
const inpName    = document.querySelector(".inpName");
const inpEmail   = document.querySelector(".inpEmail");
const inpStatus  = document.querySelector(".inpStatus");
const saveEdit   = document.querySelector(".saveEdit");
const saveClose  = document.querySelector(".saveClose");

const dialogAdd  = document.querySelector(".dialogAdd");
const addImg     = document.querySelector(".addImg");
const addName    = document.querySelector(".addName");
const addEmail   = document.querySelector(".addEmail");
const addStatus  = document.querySelector(".addStatus");
const btnSave    = document.querySelector(".btnSave");
const btnClose   = document.querySelector(".btnClose");

const dialogInfo = document.querySelector(".dialogInfo");

let currentEditId = null;
let allUsers      = [];

function showUsers(users) {
  tbody.innerHTML = "";

  users.forEach(user => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${user.id}</td>
      <td><img src="${user.img}" alt="avatar"></td>
      <td>${user.name}</td>
      <td class="${user.status ? 'verified' : 'rejected'}">
        ${user.status ? "✅ Verified" : "❌ Rejected"}
        <input type="checkbox" class="check" ${user.status ? "checked" : ""}>
      </td>
      <td>
        <button class="delete">Delete</button>
        <button class="edit">Edit</button>
        <button class="info">Info</button>
      </td>
    `;

    // CHECKBOX
    tr.querySelector(".check").onclick = () => {
      inner('PATCH', { payload: user.id }).then(data => {
        allUsers = data;
        showUsers(data);
      });
    };

    // DELETE
    tr.querySelector(".delete").onclick = () => {
      inner('DELETE', { payload: user.id }).then(data => {
        allUsers = data;
        showUsers(data);
      });
    };

    // EDIT
    tr.querySelector(".edit").onclick = () => {
      currentEditId   = user.id;
      inpImg.value    = user.img;
      inpName.value   = user.name;
      inpEmail.value  = user.email;
      inpStatus.value = String(user.status);
      dialogEdit.showModal();
    };

    // INFO
    tr.querySelector(".info").onclick = () => {
      dialogInfo.innerHTML = `
        <img src="${user.img}" alt="avatar">
        <h3 style="text-align:center">${user.name}</h3>
        <p><b>Email:</b> ${user.email}</p>
        <p><b>Status:</b> ${user.status ? "✅ Verified" : "❌ Rejected"}</p>
        <button class="closeInfo" style="background:#e74c3c;color:white">Close</button>
      `;
      dialogInfo.showModal();
      dialogInfo.querySelector(".closeInfo").onclick = () => dialogInfo.close();
    };

    tbody.appendChild(tr);
  });
}

inner('GET').then(data => {
  allUsers = data;
  showUsers(data);
});

search.oninput = () => {
  const q = search.value.toLowerCase().trim();
  showUsers(allUsers.filter(u => u.name.toLowerCase().includes(q)));
};

add.onclick = () => {
  addImg.value = addName.value = addEmail.value = "";
  addStatus.value = "true";
  dialogAdd.showModal();
};

btnSave.onclick = () => {
  if (!addName.value.trim()) return alert("Name bosh bo'lmasin!");

  inner('POST', { payload: {
    img:    addImg.value.trim() || "./img/man-with-beard-avatar-character-isolated-icon-free-vector.jpg",
    name:   addName.value.trim(),
    email:  addEmail.value.trim(),
    status: addStatus.value === "true"
  }}).then(data => {
    allUsers = data;
    showUsers(data);
    dialogAdd.close();
  });
};

btnClose.onclick = () => dialogAdd.close();

saveEdit.onclick = () => {
  if (!inpName.value.trim()) return alert("Name bosh bo'lmasin!");

  inner('PUT', { payload: {
    id:     currentEditId,
    img:    inpImg.value.trim(),
    name:   inpName.value.trim(),
    email:  inpEmail.value.trim(),
    status: inpStatus.value === "true"
  }}).then(data => {
    allUsers = data;
    showUsers(data);
    dialogEdit.close();
  });
};

saveClose.onclick = () => dialogEdit.close();