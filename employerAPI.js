const express = require("express");
const http = require("http");

// import sequelize connection
const sequelize = require("./config");
var cors = require("cors");
const app = express();
app.use(express.json());
app.use(
  express.urlencoded({
    extended: true, // parse nested objects within the request
  })
);
//require created routes here:

//Step 2 - Create Employers' data
let Employers = [
  {
    id: "1",
    name: "Employer 1",
    department: "Department A",
    salary: "$60,000",
  },
  {
    id: "2",
    name: "Employer 2",
    department: "Department A",
    salary: "$70,000",
  },
  {
    id: "3",
    name: "Employer 3",
    department: "Department B",
    salary: "$80,000",
  },
];

//Step 3 - Get all employers data
app.get("/employers", (req, res) => {
  res.json(Employers);
});
//Step 4 - Post employers data
app.post("/employers", (req, res) => {
  newEmployer = req.body;
  console.log("Received body: ", newEmployer);

  if (
    !newEmployer.id ||
    !newEmployer.name ||
    !newEmployer.salary ||
    !newEmployer.department
  ) {
    return res.status(400).json({ message: "All employer fields required" });
  }

  Employers.push(newEmployer);
  res
    .status(201)
    .json({ message: "Employer added successfully.", data: newEmployer });
});
//Step 5 - Patch employers data
app.put("/employers/:id", (req, res) => {
  const employerId = parseInt(req.body.id);
  console.log("Employer ID: ", employerId);

  const updatedEmployer = req.body;
  let index = Employers.findIndex((emp) => emp.id === employerId);
  if (index === -1) {
    return res.status(404).json({ message: "Employer not found" });
  }
  Employers[index] = updatedEmployer;
  console.log("Updated body: ", updatedEmployer);
  res.json(Employers[index]);
});

// Step 6 - Delete employers data
app.delete("/employers/:id", (req, res) => {
  const employerId = parseInt(req.params.id);
  let index = Employers.findIndex((emp) => emp.id === employerId);
  if (index === -1) {
    return res.status(404).json({ message: "Employer not found" });
  }
  res.json(Employers[index]);
  Employers.splice(index, 1);
});

// use cors middleware
app.use(cors());

// API's use HTTP methods to interact with ther server.
// GET - Get data
// POST - Send data
// PATCH - Update data
// PUT - Override data
// DELETE - Delete data

// Response contains an HTTP Status Code
// These are codes are used to represent the status of the response from server.
// 200 - Success/Ok
// 201 - Created
// 404 - Not Found
// 400 - Bad Request
// 500 - Internal Server Error

// URL stand for Uniform Resource Locator
// Resource is any type of data that we are storing on the server

// use a built in middleware to parse the body of the request into an object

// app.use(Routes) here:

// test the database connection
sequelize
  .sync() // sync create the table in database should it not exist
  .then(() => {
    console.log("Connection has been established successfully.");
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });

// localhost:3000 OR 127.0.0.1:3000 both reference the current server
app.listen(3000);
