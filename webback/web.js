const express = require('express');
const cors = require('cors');
const app = express();
const babysitters = require('./babysitters');
const PORT = 5000;
app.use(cors());
app.use('/images', express.static('public/images'));

app.get('/api/babysitters',(req,res)=>{
    res.json(babysitters);
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})