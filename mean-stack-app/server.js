const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req,res) => {res.send('Hello MEAN Stack!');});

mongoose.connect('mongodb://localhost:27017/myapp', {
	useNewUrlParser: true,
	useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));


app.listen(port, () => {console.log(`Server is running on port ${port}`)});
