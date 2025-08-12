const express = require("express");
const notes = require("./data/notes")
const app = express();



app.get('/',(req, res)=>{
    res.send("API is running")
})

// fetch data from api
app.get('/api/notes',(req,res)=>{
    res.json(notes);
})

// fetch data based on id
app.get('/api/notes/:id',(req, res)=> {
    const note = notes.find((n) => n._id === req.params.id);
    res.send(note);
})


const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=>{
console.log(`Server is running at http:localhost:${PORT}`)
})