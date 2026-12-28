// Experiment 8: CRUD operations on studentDB.students
// 1. Insert 5 student records
// 2. Find all students older than 20
// 3. Update a student's age using $set
// 4. Delete one student
const { MongoClient } = require('mongodb');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';

async function main() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    const db = client.db('studentDB');
    const students = db.collection('students');

    // Clean start for repeatable lab runs
    await students.deleteMany({});

    // 1. Insert 5 student records
    const insertResult = await students.insertMany([
      { name: 'Aarav', age: 19, department: 'CSE' },
      { name: 'Diya', age: 21, department: 'ECE' },
      { name: 'Rohan', age: 22, department: 'ME' },
      { name: 'Meera', age: 20, department: 'CSE' },
      { name: 'Kabir', age: 23, department: 'EE' },
    ]);
    console.log(`Inserted ${insertResult.insertedCount} student records.`);

    // 2. Find all students older than 20
    const olderThan20 = await students.find({ age: { $gt: 20 } }).toArray();
    console.log('Students older than 20:', olderThan20);

    // 3. Update a student's age using $set
    const updateResult = await students.updateOne(
      { name: 'Aarav' },
      { $set: { age: 21 } }
    );
    console.log(`Updated ${updateResult.modifiedCount} student record (Aarav -> age 21).`);

    // 4. Delete one student
    const deleteResult = await students.deleteOne({ name: 'Rohan' });
    console.log(`Deleted ${deleteResult.deletedCount} student record (Rohan).`);

    const remaining = await students.find().toArray();
    console.log('Remaining students:', remaining);
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error('MongoDB CRUD failed:', err.message);
  process.exit(1);
});
