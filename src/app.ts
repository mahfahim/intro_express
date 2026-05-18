import express ,{type  Application } from "express";
import router from "./app/routes/index"

const app: Application = express();

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended:true }));

app.use(router);

export default app;