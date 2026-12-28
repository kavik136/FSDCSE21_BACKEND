// Experiment 2: Perform CRUD operations on files using the built-in fs module
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'sample.txt');

// CREATE
fs.writeFileSync(filePath, 'Hello! This is the initial content.\n', 'utf8');
console.log('CREATE: sample.txt created.');

// READ
const initialData = fs.readFileSync(filePath, 'utf8');
console.log('READ:\n' + initialData);

// UPDATE (append)
fs.appendFileSync(filePath, 'Appended line: Updated using fs.appendFileSync.\n', 'utf8');
console.log('UPDATE: Content appended.');

const updatedData = fs.readFileSync(filePath, 'utf8');
console.log('READ AFTER UPDATE:\n' + updatedData);

// DELETE
fs.unlinkSync(filePath);
console.log('DELETE: sample.txt removed.');
