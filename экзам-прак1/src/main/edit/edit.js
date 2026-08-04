import { base64,url } from "../../config/config.js";

let box=document.querySelector(".box")
let formEdit=document.querySelector(".formEdit")


let user=JSON.parse(localStorage.getItem("editUser"))

let file=null;
formEdit["file"].onchange=async()=>{
    file=await base64(formEdit["file"].files)
}

formEdit["inpName"].value=user.name 
formEdit["inpEmail"].value=user.email


formEdit.onsubmit=async(e)=>{
e.preventDefault()
try {
    await axios.put(`${url}/${user.id}`,{
...user,
avatar:file||user.avatar,
name:formEdit["inpName"].value,
email:formEdit["inpEmail"].value
    }

    )
    formEdit.reset()
    localStorage.clear()
    location.href="../../../src/main/index.html"
} catch (error) {
    console.error();   
}
}
let back=formEdit.querySelector(".back")

back.onclick=()=>{
    formEdit.reset()
    localStorage.clear()
     location.href="../../../src/main/index.html"
}
