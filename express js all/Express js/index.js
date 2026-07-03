const express = require('express')
const app = express()
const port =3003

// Define a basic GET route
app.get('/', (req, res) => {
  res.send('Welcome to Express.js e\!')
});

app.get('/about', (req, res) => {
    res.send('I am a about page')
  });


// Start the server
//use this command to run the serve in the watch mode
//node --watch index.js 
app.listen(port, () => {
  console.log('Example app running on http://localhost:3003')
});