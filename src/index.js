import express from 'express';
import productRoute from './routes/productsRoute.js'

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send("An inventory management system (IMS) app is a software application that helps businesses manage their inventory. It helps businesses track, store, and optimize their inventory levels.");
});

app.use('/', productRoute);

app.listen(3000, () => console.log("Server is running at port http://localhost:3000"));