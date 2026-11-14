import express from "express"
import { db } from "./prisma/db.js"
import cors from "cors"

const DATA = db.orm.users // Substitua "User" pelo nome do modelo que você deseja consultar
const app = express()

app.use(cors())
app.use(express.json())

const port = process.env.PORT ?? 3000

app.listen(port, () => {
    console.log(`Servidor iniciado! http://localhost:${port}`)
});

app.get('/users', async (req, res) => {
  try {
    if (req.query.name == '') {
      const users = await DATA.all()
      res.status(200).json({ message: 'Dados consultados com sucesso!', resultado: users})
    } else {
      const { name } = req.query
      const user = await DATA.where({ name: req.query.name }).all()
      res.status(200).json({ message: 'Dados consultados com sucesso!', resultado: user.length > 0 ? user : user })
    }
  
  } catch(error) {
    console(error)
  }
})

app.put('/users' , async (req, res) => {
  const user = await DATA.where({ id: req.body.id }).update({
    name: req.body.name,
    email: req.body.email
  })
  res.status(200).json({message: "Atualização feita com sucesso!", resultado: user})
})

app.delete('/users', async (req, res) => { 
  const user = await DATA.where({id: req.body.id }).delete()
  res.status(200).json({message: "Usuario removido com sucess!"})
})

app.post('/users', async (req, res) => {
  try {

    const { nome, email, senha } = req.body
    const user = await DATA.create({
      name: nome,
      email: email,
      password: senha
    })
  
    res.status(200).json({ message: 'Você cadastrou um novo usuario!', resultado: user })
  } catch(error){
      res.status(404).json({message: 'Esse email já foi utilizado!'})
  }
})