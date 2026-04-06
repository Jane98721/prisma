import express from 'express'
import "dotenv/config"
import { PrismaClient } from "./generated/prisma/client.ts";;

const prisma = new PrismaClient();

const app = express()
app.use(express.json())

//Get all the users
app.get("/users", async(req, res) => {
  try {
    const users = await prisma.user.findMany()
    res.json(users)
  } catch(error) {
    if(error instanceof Error){
      res.status(500).send(error.message)
    }
    res.status(500).send("Unknown error")
  }
})

//Get users by language
app.get("/users/:language", async(req, res) => {
  try {
    const {language} = req.params
    const users = await prisma.user.findMany({
      where: {
        languages: {has: language}
      }})
    res.json(users)
  } catch(error) {
    if(error instanceof Error){
      res.status(500).send(error.message)
    }
    res.status(500).send("Unknown error")
  }
})

//Post new user
app.post("/users", async (req, res) => {
  try {
    const newUser = await prisma.user.create({
      data: {name: 'Cee', email: "Cee@gmail.com", age: 23,
      languages: ["english"]
      }
    })
    res.json(newUser)
  }catch (error) {
    if(error instanceof Error){
      res.status(500).send(error.message)
    }
    res.status(500).send("Unknown error")
    }
})

//Update user
app.put("/users", async (req, res) => {
  try {
    const updatedUser = await prisma.user.update({
      where: {email: "Rio@gmail.com"},
      data: {
        languages: ["chinese", "swedish", "english"]
      }
    })
    res.json(updatedUser)
  }catch (error) {
    if(error instanceof Error){
      res.status(500).send(error.message)
    }
    res.status(500).send("Unknown error")
    }
})

//Delete user under 24 years old
app.delete("/users", async(req, res) => {
  try {
    const deleted = await prisma.user.deleteMany({
      where: {
        age: {lt: 24}
      }})
    res.json({deletedCount: deleted.count})
  } catch(error) {
    if(error instanceof Error){
      res.status(500).send(error.message)
    }
    res.status(500).send("Unknown error")
  }
})

// Start the server
app.listen(4000, () => {
  console.log('Server running on port 4000')
})