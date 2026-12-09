const express = require("express");
const app = express();

const cookieParser = require("cookie-parser");
const cors = require("cors");
const databaseConnection = require("./config/databaseConnection");



app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(cors({
  origin: "https://trends-fullstack.netlify.app",
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));


app.use(async (req, res, next) => {
  try {
    await databaseConnection();
    next();
  } catch (error) {
    console.error("Database unavailable:", error.message);

    res.status(503).json({
      success: false,
      message: "Database connection unavailable",
    });
  }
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