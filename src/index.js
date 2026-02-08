import express from 'express';

const app = express();

app.use(express.json()); 
const port = 4002;


app.get('/',(req,res)=>{
  res.send("Hello frome xpres")
})


app.listen(port,()=>{
  console.log("Server is running at ",port)
})