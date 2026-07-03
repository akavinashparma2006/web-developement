const express = require('express')

// import { MongoClient } from 'mongodb'
const { MongoClient } = require('mongodb');
const app = express()
const port = 3004

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'myschool';

app.get('/', async(req, res) => {

 // Use connect method to connect to the server
  await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(dbName);
  const collection = db.collection('student');
  const studentData = await collection.find().toArray();
  console.log(studentData)


  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
