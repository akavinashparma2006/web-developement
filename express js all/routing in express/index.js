const express = require('express')
const app = express()
const port = 3008

// to get request we have to use 
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.get('/', (req, res) => {
  res.send('Hello World!')
})



app.post('/', (req, res) => {
    console.log(req.body.name)
    res.send(' this a post request')

    
  })


app.put('/', (req, res) => {
    res.send('this is a put  request')
  })

app.delete('/', (req, res) => {
    res.send('this is a delete request')
  })


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})