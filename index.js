require('dotenv').config()

console.log("Chai aur code");

const express = require('express')
// import express from "express";

const app = express()
const port = 4000

// Callback (req, res) => {}
app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/Twitter', (req, res) => { 
    res.send('Twitter!')
})

app.get('/login', (req, res) => {
    res.send('<h1>Login Here !</h1>')
})

app.get('/youtube', (req, res) => {
    res.send('<h2>Chai aur Code</h2>')
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
