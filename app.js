// const http = require('http');
const express = require('express');

const app = express();

app.use((req, res, next) => {
    console.log('in the middle ware');
    next(); //only if next is called then the next code will run
});
app.use('/users', (req, res, next) => {
    res.send("<h2>Hello users!!</h2>"); // call use callback should have one res to send to not move to next
});

app.use('/', (req, res, next) => {
    res.send("<h2>Hello from Express. This is home page!</h2>");
});

// const server = http.createServer(app);
// server.listen(3001);

app.listen(3001);