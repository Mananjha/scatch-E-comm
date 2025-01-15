const express= require("express");
const app=express();
const cookieParser= require("cookie-parser");
const path= require("path");

const ownersRouter=require("./routes/ownersRouter");
const productsRouter=require("./routes/productsRouter");
const usersRouter=require("./routes/usersRouter");

const db=require("./config/mongooseConnection");

app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(cookieParser);
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.get("/hii",(req,res)=>{
    res.send("hii i'm comming");
});

app.use("/owners", ownersRouter);
app.use("/users", usersRouter);
app.use("/products", productsRouter);

app.listen(3000);
//mongodb://localhost:27017/
