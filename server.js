const express=require("express");
const app=express();
const PORT=3000;
const productsRouter = require("./routes/products");
app.use("/api/v1/products", productsRouter);
app.listen(PORT,()=>{
    console.log('Server running on http://localhost:${PORT');
});