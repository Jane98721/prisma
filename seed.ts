import { prisma } from "./lib/prisma.ts";

async function seed (){
  await prisma.user.createMany({
    data:[
      {name: "Jane", age: 29, email: "Jane@gmail.com", languages: ["Swedish", "Finnish", "English"]},
      {name: "Chiara", age: 34, email: "Chiara@gmail.com", languages: ["Swedish", "English"]},
      {name: "Melker", age: 19, email: "Melker@gmail.com", languages: ["Swedish", "German", "English"]},
      {name: "My", age: 39, email: "My@gmail.com", languages: ["Swedish", "English"]},
      {name: "Christoffer", age: 59, email: "Christoffer@gmail.com", languages: ["Swedish", "Spanish", "English"]},
      {name: "Lars", age: 47, email: "Lars@gmail.com", languages: ["Swedish", "English"]},
      {name: "Rio", age: 39, email: "Rio@gmail.com", languages: ["Swedish", "Spanish", "English"]},
      {name: "Cassandra", age: 32, email: "Cassandra@gmail.com", languages: ["Swedish", "Danish", "English"]},
      {name: "Lilian", age: 32, email: "Lilian@gmail.com", languages: ["Swedish", "English"]},
      {name: "Theresa", age: 58, email: "Theresa@gmail.com", languages: ["Swedish", "English"]},
      {name: "Amelia", age: 20, email: "Amelia@gmail.com", languages: ["Swedish", "English"]}
    ]
  })
}

seed().then(() => prisma.$disconnect)