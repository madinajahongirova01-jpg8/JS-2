import { Box, Button, Card, CardActions, CardContent, CardMedia, TextField, Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { base_url } from "./config/config";
import CustomModal from "./components/CustomModal";

const App = () => {

  const [users, setUsers] = useState([])
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState('')
  const [openEdit, setOpenEdit] = useState(false)
  const [nameEdit, setNameEdit] = useState('')
  const [avatarEdit, setAvatarEdit] = useState('')
  const [userEdit, setUserEdit] = useState('')


  async function getUsers() {
    try {
      const { data } = await axios.get(base_url)
      setUsers(data);
    } catch (error) {
      console.error(error);

    }
  }

  async function deleteUser(id) {
    try {
      await axios.delete(`${base_url}/${id}`)
      getUsers()
    } catch (error) {
      console.error(error);

    }
  }

  async function addUser() {
    let user = {
      "fullName": name,
      avatar,
      "status": false,
    }
    try {
      await axios.post(base_url, user)
      getUsers()
      setOpen(false)
      setName('')
      setAvatar('')
    } catch (error) {
      console.error(error);

    }
  }

  function handleEditOpen(user) {
    setOpenEdit(true)
    setAvatarEdit(user.avatar)
    setNameEdit(user.fullName)
    setUserEdit(user)
  }

  async function putUser() {
    try {
      await axios.put(`${base_url}/${userEdit.id}`, { ...userEdit, fullName: nameEdit, avatar: avatarEdit })
      getUsers()
      setOpenEdit(false)
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getUsers()
  }, [])


  return (
    <>

      <CustomModal title={"Add Modal"} open={open} handleClose={() => setOpen(false)}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: "16px" }}>
          <TextField label="Avatar" value={avatar} onChange={(e) => setAvatar(e.target.value)} />
          <TextField label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Button variant="outlined" onClick={addUser}>Add User</Button>
        </Box>
      </CustomModal>

      <CustomModal title={"EDit Modal"} open={openEdit} handleClose={() => setOpenEdit(false)}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: "16px" }}>
          <TextField label="Avatar" value={avatarEdit} onChange={(e) => setAvatarEdit(e.target.value)} />
          <TextField label="Full Name" value={nameEdit} onChange={(e) => setNameEdit(e.target.value)} />
          <Button variant="outlined" onClick={putUser}>edit User</Button>
        </Box>
      </CustomModal>

      <Button sx={{ marginTop: "16px" }} onClick={() => setOpen(true)}>Add User</Button>

      <Box sx={{ display: 'flex', gap: 4, justifyContent: "space-between", alignItems: "center", flexWrap: 'wrap' }}>
        {users.length > 0 ? users.map((el) => (
          <Card key={el.id}>
            <CardMedia sx={{ width: '400px', height: '300px' }} image={el.avatar} />
            <CardContent>
              <Typography variant="h6" color="primary" sx={{ textAlign: 'center' }}>{el.fullName}</Typography>
            </CardContent>
            <CardActions>
              <Button onClick={() => handleEditOpen(el)} variant="outlined" color="primary">
                Edit
              </Button>
              <Button variant="outlined" onClick={() => deleteUser(el.id)} color="error">
                Delete
              </Button>
            </CardActions>
          </Card>
        )) : <h1>No users found</h1>}
      </Box>
    </>
  );
}

export default App;
