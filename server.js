const express = require('express');
const app = express();
const port = 3003;

app.use(express.json());


const userRoutes = require('./routes/userRoutes');

app.use('/api/users', userRoutes);

//404 middleware
app.use( (req, res, next) => {
    res.status(404).json({
        statusCode:404,
        message: 'Resource not found'

    });
});



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});