let url="https://6a2d4aba2edd4cb330d0fb2d.mockapi.io/data"

let add = document.querySelector(".add") 
let tbody=document.querySelector(".tbody")
let dialogAdd = document.querySelector("#dialogAdd")
let form = document.querySelector("#form")


add.onclick = () => {
    dialogAdd.showModal()
}

let deleteUser = async (id) =>{
    try {
        await axios.delete(`${url}/${id}`)
    } catch (error) {
        console.log(error)
    }
}

let add = async (newuser) => {
    try {
        await axios.post(url, newuser)
        getData()
    } catch (error) {
        console.log(error)
    }
}

form.onsubmit = (e) =>{
    e.preventDefault
    let newUser ={
        name: form.name.value,
        age:form.age.value,
        id:form.id.value
    } 
}

let getData = async () => {
    let { data } = await axios.get(url);

    tbody.innerHTML = "";


    data.forEach((item) => {
        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.age}</td>
            <td>
                <button class="delete">Delete</button>
                <button class="edit">Edit</button>
            </td>
        `;

        // Delete
        let btnDelete = tr.querySelector(".delete");
        btnDelete.onclick = () => {
            deleteUser(item.id);
        };

        // Edit
        let btnEdit = tr.querySelector(".edit");
        btnEdit.onclick = () => {
            dialogEdit.showModal();

            formedit.name.value = item.name;
            formedit.age.value = item.age;

            formedit.onsubmit = (e) => {
                e.preventDefault();

                let updatedUser = {
                    name: formedit.name.value,
                    age: formedit.age.value
                };

                editData(item.id, updatedUser);

                dialogEdit.close();
            };
        };

        tbody.append(tr);
    });
};
getData()