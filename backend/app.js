const express = require("express");
const app = express();
app.use((req, res, next) => {
  
   console.log(req.method, req.originalUrl);
   next();
});
const cookieParser = require("cookie-parser");
const cors = require("cors");


app.use(cookieParser());
app.use(cors({
  origin: "https://trends-fullstack.netlify.app",
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use((req, res, next) => {
  
  next();
});

const productRoutes = require("./routes/productRoutes");


const userRoutes = require("./routes/userRoute");

app.use("/api/v1/users",userRoutes);
app.use("/api/v1/products",productRoutes);

app.get("/api/v1/health",(req,res)=>{
  res.status(200).json({
    success:true,
    message:"Server is running"
  });
});

app.use((err,req,res,next)=>{
res.status(500).json({
success:false,
message:err.message

})

})


module.exports = app;