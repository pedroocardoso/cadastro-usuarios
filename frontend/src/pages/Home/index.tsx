import './style.css'
import { useEffect, useState, useRef } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import api from '../../services/api'

function Home() {
  const [users, setUsers] = useState([]);
  const [isFormValid, setIsFormValid] = useState(false);

  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  function validateForm() {
    const isValid = inputName.current.value.trim() !== '' && 
                    inputAge.current.value.trim() !== '' && 
                    inputEmail.current.value.trim() !== '';
    setIsFormValid(isValid);
  }

  async function getUsers() {
    const usersFromAPI = await api.get('/usuarios');

    setUsers(usersFromAPI.data);
  }

  async function createUsers() {
    try {
      await api.post('/usuarios', {
        name: inputName.current.value,
        age: inputAge.current.value,
        email: inputEmail.current.value
      });
      
      toast.success("Usuário cadastrado com sucesso!");
      
      inputName.current.value = '';
      inputAge.current.value = '';
      inputEmail.current.value = '';

      getUsers();
    } catch (error) {
      toast.error("Erro ao cadastrar usuário!");
    }
  }

  async function deleteUsers(id) {
    
    try {
      await api.delete(`/usuarios/${id}`);
      toast.success("Usuário deletado com sucesso!");
    } catch (error) {
      toast.error("Erro ao deletar usuário!");
    }

    getUsers();
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <>
      <div className="container">
        <form action="">
          <h1>Cadastro de Usuários</h1>
          <input placeholder='Nome' type="text" name="Nome" ref={inputName} onChange={validateForm} />
          <input placeholder='Idade' type="number" name="Idade" ref={inputAge} onChange={validateForm} />
          <input placeholder='E-mail' type="email" name="Email" ref={inputEmail} onChange={validateForm} />
          <button type="button" onClick={createUsers} disabled={!isFormValid}>Cadastrar</button>
        </form>

        { users.map( user => (  
          <div key={user.id} className="card">
            <div>
              <p>Nome: <span>{user.name}</span></p>
              <p>Idade: <span>{user.age}</span></p>
              <p>Email: <span>{user.email}</span></p>
            </div>
            <button onClick={() => deleteUsers(user.id)}><i className="fa-solid fa-trash"></i></button>
          </div>
        ) )}
      </div>

      <ToastContainer />
    </>
  )
}

export default Home
