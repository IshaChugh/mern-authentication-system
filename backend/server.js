import app from './src/app.js';
import connectDB from './src/config/db.js';


connectDB();




app.get("/",(req,res)=>{
    res.send("API is running");
});

const PORT=process.env.PORT||5000;
app.listen(PORT,()=>{
    console.log(`Server Running on port ${PORT}`);
});