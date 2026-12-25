const express = require("express")
const app = express();

require("dotenv").config();

//Import MiddleWare
const cookieParser = require("cookie-parser");
const  cors = require("cors");
const fileUpload = require("express-fileupload");

//Import Routes
const routes = require("./routes/router");

//MiddleWare
app.use(express.json());
app.use(cookieParser());


app.use(
    cors({
        origin:process.env.FRONTEND_URL || "https://localhost:3000",
        credentials:true,
    })
);

app.use(
    fileUpload({
        useTemFiles:true,
        tempFiles:"./temp",
    })
);


//Routes
app.use("/api/v1",routes);

//Default route
app.get("/",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Your Server is up and Running",
    });

});

module.exports  = app;