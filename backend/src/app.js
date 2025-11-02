const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const posts = require('./routes/posts');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/posts', posts);

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Blog API listening on ${PORT}`));
