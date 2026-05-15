// console.log("Hello World");
// const { addToCart, checkout } = require("./module");
// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// const obj = {
//   heading:'Kalash Dev Zone Start Backend Series',
//   name: "John",
//   age: 30,
//   bannerImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkE6rRMOOjRE67ARFWGjl2OqsYmr9DEOue4Q&s',
//   data:[
//     {id: 1, name: "Jane"},
//     {id: 2, name: "Bob"}
//   ],
//   users: [
//     {id: 1, name: "Alice"},
//     {id: 2, name: "Charlie"}
//   ]
// };
// const authToken = process.env.MyToken;

// console.log(authToken, 'authToken')

// // const middleware = (req, res, next) => {
// //   console.log("Middleware executed");

// //   const token = req.query.token || (req.headers.authorization?.startsWith("Bearer ")
// //       ? req.headers.authorization.split(" ")[1]
// //       : req.headers.authorization);

// //   if (!token || token !== authToken) {
// //     console.log("Token is invalid:", token);
// //     return res.status(401).send("Unauthorized");
// //   }

// //   next();
// // };


// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Only apply middleware to specific routes
// // app.use('/contact', middleware);
// // app.use('/about', (req, res, next) => {
// //   req.headers.authorization = authToken;
// //   next();
// // }, middleware);

// app.get("/about", (req, res) => {
//   console.log("Hello World", obj);
//   res.send(obj);
// });

// app.post("/contact", (req, res) => {
//   console.log("Form data received:", req.body);

//   // Extract form fields
//   const { name, email, message } = req.body;

//   // Send response back to frontend
//   res.json({
//     success: true,
//     message: "Contact form submitted successfully",
//     data: {
//       name,
//       email,
//       message,
//       file: req.file ? req.file : null,
//       receivedAt: new Date().toISOString()
//     }
//   });
// });
// const PortNumber = process.env.PortNumber;
// console.log(PortNumber, 'PortNumber')

// app.listen(PortNumber, () => {
//   console.log(`Example apps listening on port ${PortNumber}`);
// });


const express = require('express');
const app = express();
require("dotenv").config();
const cors = require('cors');
app.use(express.json());
const { DbConnection } = require('./mongoDbConnection');
const { ObjectId } = require('mongodb');

app.use(cors());

app.get('/users', async (req, res) => {
  try {
    const db = await DbConnection();
    const usersCollection = db.collection('users');

    const users = await usersCollection.find().toArray();

    res.json({
      success: true,
      message: 'Users retrieved successfully',
      data: users
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
      error: error.message
    });
  }
});
app.post('/add-user', async (req, res) => {
  try {
    const db = await DbConnection();
    const usersCollection = db.collection('users');

    // Get user data from request body
    const { name, email, age } = req.body;
    const alreadyAddedEmail = await usersCollection.findOne({ email });
    if (alreadyAddedEmail) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Create user document
    const newUser = {
      name,
      email,
      age,
      createdAt: new Date()
    };

    // Insert user into database
    const result = await usersCollection.insertOne(newUser);

    res.json({
      success: true,
      message: 'User added successfully',
      data: {
        id: result.insertedId,
        ...newUser
      }
    });
  } catch (error) {
    console.error('Error adding user:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding user',
      error: error.message
    });
  }
});

app.delete('/delete-user/:id', async (req, res) => {
try {
  const {id} = req.params;
  console.log('Delete user endpoint hit', id);
  const db = await DbConnection();
  const usersCollection = db.collection('users');
  const result = await usersCollection.deleteOne({ _id: new ObjectId(id) });
  const obj = {
    success: true,
    message: 'User deleted successfully',
    data: result
  }
  res.send(obj);
} catch (error) {
  console.error('Error deleting user:', error);
  res.status(500).json({
    success: false,
    message: 'Error deleting user',
    error: error.message
  });
}
});

app.put('/update-user/:id', async (req, res) => {
 try {
  const {id} = req.params;
  const {name, email, age} = req.body;
  const db = await DbConnection();
  const usersCollection = db.collection('users');
      const alreadyAddedEmail = await usersCollection.findOne({ email });
    if (alreadyAddedEmail) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }
    const obj = {};
    if (name) obj.name = name;
    if (email) obj.email = email;
    if (age) obj.age = age;
  const result = await usersCollection.updateOne({ _id: new ObjectId(id) }, { $set: obj });
  const resObj = {
    success: true,
    message: 'User updated successfully',
    data: result
  }
  res.send(resObj);
 } catch (error) {
  console.error('Error updating user:', error);
  res.status(500).json({
    success: false,
    message: 'Error updating user',
    error: error.message
  });
 }
});

const port = process.env.PortNumber;
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
