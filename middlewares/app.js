const express = require("express");
const app = express();
const ExpressError = require("./ExpressError")

// app.use( (req,res,next) => {
// //    let {query} = req.query;
// //    console.log(query);
//    console.log("hii, I am first middleware");
// //    res.send("middleware finished")

//     next();
// });

// app.use( (req,res,next) => {
//    console.log("hii, I am 2nd middleware");
//     next();
// });

// app.use( (req,res,next) => {
//    req.time = new Date(Date.now()).toString();
//    console.log(req.method, req.hostname, req.pathname, req.time);
//     next();
// });
 
// Middleware to protect /api routes
app.use("/api", (req, res, next) => {
  let { token } = req.query;
  if (token === "giveaccess") {
    next();
  } else {
    throw new ExpressError(401, "ACCESS DENIED!");
  }
});

// Example protected route
app.get("/api", (req, res) => {
  res.send("data");
});


app.get("/", (req, res) => {
    res.send("Hii, I am robot 🤖");
});

app.get("/random", (req, res) => {
    res.send("this is random ");
});

app.listen(8080, () => {
    console.log("🚀 Server listening on port 8080");
});

app.get("/admin",(req,res) => {
    throw new ExpressError(403, "Access to admin is forbideen")
})

// error handling
app.use("/err", (req, res) => {
  abcd = abcd;
});

app.get((err, req, res,next) => {
  console.log("------ERROR------");
  res.status(status).send(message);
});

