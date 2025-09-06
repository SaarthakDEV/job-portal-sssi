import "dotenv/config"
import express from "express";
import cors from "cors";
import upload from "./config/storage.js";
import mysql from "mysql2/promise";

const app = express();

app.use(express.json());
app.use(cors());

const connection = await mysql.createConnection({
    host: "localhost",
    port: "3306",
    user: "root",
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});

app.get('/api/jobs',async (req, res) => {
    try{
    const titleFilter = req.query.title;
    const locationFilter = req.query.location;
    const companyFilter = req.query.company;
    
    const jobs = await connection.query("SELECT * FROM jobs")
    let result1;
    let result2;
    let result3;
    if(titleFilter){
        result1 = jobs[0].filter(job => job.title == titleFilter);
    }else{
        result1 = jobs[0]
    }
    if(locationFilter){
        result2 = result1.filter(job => job.location == locationFilter);
    }else{
        result2 = result1
    }
    if(companyFilter){
        result3 = result2.filter(job => job.company == companyFilter);
    }else{
        result3 = result2
    }
    res.status(200).send(result3);
    }catch(err){
        res.status(500).send(err.message);
    }
})


app.post('/api/jobs/:id', upload.single('myFile'), async  (req, res) => {
    try{
        const jobid = req.params.id
        const { name, email, phone, filename } = req.body;
        const sql = `INSERT INTO application (name, email, phone,resume, jobid) VALUES ( ?, ?, ?, ?, ?)`
        const values = [name,email, phone, filename,jobid ];
        await connection.query(sql, values)

    res.status(200).send(true);
    }catch(err){
        res.status(500).send(err.message);
    }
})



app.post('/api/add', async  (req, res) => {
    try{
        const { title, salary, company, location } = req.body;
        const sql = `INSERT INTO jobs (title, salary, company, location) VALUES (?, ?, ?, ?)`
        const values = [ title, salary, company, location ];
        await connection.query(sql, values)

    res.status(200).send(true);
    }catch(err){
        res.status(500).send(err.message);
    }
})


app.get('/', (req, res) => {
    res.send("Working")
})


app.listen(5000,async () => {
    console.log("server is listening on port 5000")
    await connection.connect()
        console.log('Connected to MySQL as id ' + connection.threadId);
})