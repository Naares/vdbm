const express = require('express');
const availableEndpoints = require('./availableEndpoints.json');

const app = express();

app.get("/",(req,res)=>{
    res.send(availableEndpoints);
});

app.listen(3000, ()=>{
    console.log('App is up and running.');
});