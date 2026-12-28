// Experiment 8 (mongosh commands)
use("studentDB");

// 1. Insert 5 student records
db.students.insertMany([
  { name: "Aarav", age: 19, department: "CSE" },
  { name: "Diya", age: 21, department: "ECE" },
  { name: "Rohan", age: 22, department: "ME" },
  { name: "Meera", age: 20, department: "CSE" },
  { name: "Kabir", age: 23, department: "EE" }
]);

// 2. Find all students older than 20
db.students.find({ age: { $gt: 20 } });

// 3. Update a student's age using $set
db.students.updateOne({ name: "Aarav" }, { $set: { age: 21 } });

// 4. Delete one student
db.students.deleteOne({ name: "Rohan" });
