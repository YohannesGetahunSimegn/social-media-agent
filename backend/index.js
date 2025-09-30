import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import postsRouter from './routes/posts.js';  // default import

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/posts', postsRouter);  // works now

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
