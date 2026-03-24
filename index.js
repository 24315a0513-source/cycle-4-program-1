const express = require('express');  // import express
const app = express();              // create app

const router = require('./router'); // import router file

// use router for /api routes
app.use('/api', router);

// start server
app.listen(3000, () => {
    console.log('Server started on port 3000');
});