const express = require("express")

const app = express()

app.listen(5001, ()=>{
    console.log("server is running")
})

let students = [
  {
    id: 1,
    firstName: "John",
    middleName: "Alexander",
    lastName: "Doe",
    phoneNumber: "08012345678",
    email: "john.doe@example.com",
    course: "Computer Science",
    age: 20
  },
  {
    id: 2,
    firstName: "Jane",
    middleName: "Elizabeth",
    lastName: "Smith",
    phoneNumber: "08087654321",
    email: "jane.smith@example.com",
    course: "Information Technology",
    age: 22
  },
  {
    id: 3,
    firstName: "Michael",
    middleName: "James",
    lastName: "Brown",
    phoneNumber: "08123456789",
    email: "michael.brown@example.com",
    course: "Software Engineering",
    age: 19
  },
  {
    id: 4,
    firstName: "Sarah",
    middleName: "Grace",
    lastName: "Johnson",
    phoneNumber: "07011223344",
    email: "sarah.johnson@example.com",
    course: "Data Science",
    age: 21
  },
  {
    id: 5,
    firstName: "Miracle",
    middleName: "Anthony",
    lastName: "Williams",
    phoneNumber: "07055667788",
    email: "david.williams@example.com",
    course: "Cyber Security",
    age: 23
  },
  {
    id: 6,
    firstName: "Emily",
    middleName: "Rose",
    lastName: "Taylor",
    phoneNumber: "08099887766",
    email: "emily.taylor@example.com",
    course: "Artificial Intelligence",
    age: 20
  }
];


// Route to return all students (array of student data)
app.get("/students", (req, res) => {
  res.json(students);
});

// Route to return a single student by ID
app.get("/students/:id", (req, res) => {
  const studentId = req.params.id
  res.json(students[studentId]);
  
})