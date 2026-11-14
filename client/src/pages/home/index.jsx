import { useEffect, useState, useRef } from 'react'
import api from '../../services/api.js'
import { useFetcher } from 'react-router'


function Pesquisa() {
  const inputName = useRef()
  const inputNewName = useRef()
  const inputNewEmail = useRef()


  const [users, setUsers] = useState([])
  const [open, setOpen] = useState(false)

    async function getUsers(){
      const user = await api.get('users', {
        params: {
          name: inputName.current.value
        }
      })
      setUsers(user.data.resultado)
    }


    async function updateUser(id) {
      const user = await api.put('users', {
        id: `${id}`,
        name: inputNewName.current.value,
        email: inputNewEmail.current.value
      })
      getUsers()
      setOpen(false)
    }
    

    function Menu({name, id}) {
      return (
        <div className='fixed inset-0 z-50 flex items-center justify-center'>
          <div className='w-[450px] h-96 flex flex-col justify-center gap-2.5 bg-white p-5 rounded-xl shadow-xl'>
            <p className='text-center'>Faça suas alteracões</p>
            <p className='text-center'>Usuario: {name}</p>
            <p className='text-center'>ID: {id}</p>
            <div className='flex flex-col gap-2'>
              <input ref={inputNewName} placeholder='Nome' className='w-full h-10 p-4 border rounded-sm'/>
              <input ref={inputNewEmail} placeholder='Email' className='w-full h-10 p-4 border rounded-sm'/>
            </div>
            <button onClick={() => updateUser(id)} className='w-full bg-blue-600 rounded-sm p-3 text-white cursor-pointer hover:opacity-70 active:opacity-50'>Atualizar</button>
            <button onClick={() => setOpen(false)} className='w-full bg-blue-600 rounded-sm p-3 text-white cursor-pointer hover:opacity-70 active:opacity-50'>Fechar</button>
          </div>
        </div>
      )
    }

  return (
    <>
      <main className='relative flex flex-col justify-center items-center'>
        <div className='w-96 h-96 flex flex-col justify-center rounded-sm gap-1.5'>
          <h1 className="text-white text-[25px] font-semibold text-center">Pesquisa</h1>
          <p className='text-white font-light'>Insira o nome do usuario que deseja pesquisar!</p>
          <input ref={inputName} className='bg-white border rounded-sm h-8 p-5' placeholder='Nome usuario'></input>
          <button onClick={getUsers} className='bg-blue-600 text-white font-light p-4 rounded-sm cursor-pointer hover:opacity-70 active:opacity-50'>Pesquisar</button>
        </div>
        <div className='w-96 h-96 overflow-y-auto rounded-sm bg-[#ffffff] flex flex-col gap-2 p-5'>
          <p>Usuarios encotrados</p>
          {users.map((user) => (
            <div key={user.id} className='w-full h-18 bg-[#e3dde3] rounded-sm flex justify-between p-5 '>
              <div className='flex flex-col justify-center'>
              <p>Usuario: {user.name}</p>
              <p>Email: {user.email}</p>
              </div>
              <button onClick={() => {setOpen(!open)}} className='bg-blue-700 p-1 rounded-sm text-white cursor-pointer hover:opacity-80 active:opacity-50'>Editar</button>
               {open && <Menu name={user.name} id={user.id} />}            
            </div>
    
          ))}
          
        </div>
      </main>
    </>
  )
}

export default Pesquisa
