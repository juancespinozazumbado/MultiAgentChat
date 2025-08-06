import express /*, { Request, Response }*/ from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
// import type { Express } from 'express-serve-static-core';
import  setRoutes  from './routes/index.js'; // Note the .js extension for ESM


const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

setRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


