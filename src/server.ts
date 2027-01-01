import express from 'express';

const app = express();
app.use(express.json());


app.get('/health',(req,res)=>{
    res.status(200).json("hello World :)");
})

app.listen(3000,()=>{
    console.log("server is lising at port 3000...");
})

//