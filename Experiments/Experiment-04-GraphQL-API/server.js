// Experiment 4: Basic GraphQL API using express-graphql
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const students = [
  { id: '1', name: 'Aarav', course: 'CSE' },
  { id: '2', name: 'Meera', course: 'ECE' },
];

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    course: String!
  }

  type Query {
    hello: String
    students: [Student]
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, course: String!): Student
  }
`);

const root = {
  hello: () => 'Hello from GraphQL!',
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id),
  addStudent: ({ name, course }) => {
    const newStudent = { id: String(students.length + 1), name, course };
    students.push(newStudent);
    return newStudent;
  },
};

const app = express();

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
