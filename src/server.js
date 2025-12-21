const express = require('express');
const app = express();
const router = require('./routes');
const path = require('path');

const dotenv = require('dotenv').config({path: path.resolve(__dirname, '.env')});

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/', router);


app.get('/', (req,res) => {res.sendFile(path.join(__dirname, 'public', 'form.html'))});


app.listen(5500, () => {console.log('Servidor rodando.')});






























































