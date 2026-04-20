// REST API -> Representational State Transfer Application Programming Interface
const express = require("express");
const app = express();

// Middleware
app.use(express.json())

// Mock Database (Dummy Data)
let users = [
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Charlie", age: 35 },
    { id: 4, name: "David", age: 40 },
    { id: 5, name: "Eve", age: 45 }
]

// CRUD -> Create, Read, Update, Delete
// GET -> Read
// POST -> Create
// PUT -> Update
// DELETE -> Delete

// Get All Users
app.get("/api/users", (req, res) => {
    // Return 200 OK with users data
    res.status(200).json(users)
})

app.get("/api/users/statistics",(req,res)=>{
    const count=users.length;
    const avgOfAge=users.reduce((a,b)=>a+b.age,0)/count;
    const oldestUser=users.reduce((a,b)=>a.age>b.age?a:b).name;
    const youngestUser=users.reduce((a,b)=>a.age<b.age?a:b).name;
    const user={
        count:count,
        avgOfAge:avgOfAge,
        oldestUser:oldestUser,
        youngestUser:youngestUser
    };
    res.status(200).json(user)
})

// Get User By ID
app.get("/api/users/:id", (req, res) => {
    // +req.params.id -> Convert String to Number
    const id = +req.params.id;
    
    // Find user by ID
    const user = users.find(e => e.id === id);

    // If user is not found, return 404 Not Found
    if(!user) {
        res.status(404).json("Not Found")
    }

    // If user is found, return 200 OK with user data
    res.status(200).json(user);
})

app.get("/api/users/statistics",(req,res)=>{
    const count=users.length;
    const avgOfAge=users.reduce((a,b)=>a+b.age,0)/count;
    const oldestUser=users.reduce((a,b)=>a.age>b.age?a:b).name;
    const youngestUser=users.reduce((a,b)=>a.age<b.age?a:b).name;
    const user={
        count:count,
        avgOfAge:avgOfAge,
        oldestUser:oldestUser,
        youngestUser:youngestUser
    };
    res.status(200).json(user)
})

// Create User
app.post("/api/users", (req, res) => {
    // Get name and age from request body
    const name = req.body.name;
    const age = req.body.age;

    // Validate name and age
    if(!name || typeof name !== "string") {
        return res.status(400).json("Wrong Data")
    }

    if(!age || typeof age !== "number") {
        return res.status(400).json("Wrong Data")
    }

    // Create new user and add to users array
    users.push({ id: Math.random(), name, age })

    // Return 201 Created with success message
    return res.status(201).json("Created Successfully");
})

// Update User
app.put("/api/users/:id", (req, res) => {
    // Get name and age from request body
    const name = req.body.name;
    const age = req.body.age;

    // Get ID from request parameters and convert to number
    const id = +req.params.id;

    // Validate name and age
    if(!name || typeof name !== "string") {
        return res.status(400).json("Wrong Data")
    }

    if(!age || typeof age !== "number") {
        return res.status(400).json("Wrong Data")
    }

    // Find user by ID
    const user = users.find(e => e.id === id)
    
    // If user is not found, return 404 Not Found
    if(!user) {
        res.status(404).json("Not Found")
    }

    // Update user data
    user.name = name;
    user.age = age;

    // Return 201 Created with success message
    return res.status(201).json("Updated Successfully");
})

// Delete User
app.delete("/api/users/:id", (req, res) => {
    // Get ID from request parameters and convert to number
    const id = +req.params.id;

    // Delete user by ID
    users = users.filter(e => e.id !== id)

    // Return 200 OK with success message
    res.status(200).json("Deleted Successfuly")
})

// Listen to Port
app.listen(3000, () => {
    console.log("Hello World");
});