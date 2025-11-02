// -------------------- ENV FILE SETUP --------------------
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

// -------------------- IMPORTS --------------------
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const MongoStore = require("connect-mongo")
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const methodOverride = require("method-override");

const ExpressError = require("./utils/ExpressError");
const User = require("./models/user");

// -------------------- ROUTES --------------------
const listingRoutes = require("./routes/listing.js");
const reviewRoutes = require("./routes/reviews.js");
const userRoutes = require("./routes/user.js");

// -------------------- DATABASE CONNECTION --------------------
const dbUrl =
  process.env.ATLASDB_URL ||
  "mongodb+srv://palakjain_db_user:dTTN93mOwtsFr2dg@cluster0.sfu2imu.mongodb.net/myDatabase?retryWrites=true&w=majority";

async function main() {
  try {
    await mongoose.connect(dbUrl, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
    });
    console.log("✅ MongoDB connected successfully!");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
  }
}
main();

// -------------------- APP CONFIG --------------------
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// -------------------- SESSION CONFIG --------------------
const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto : {
    secret : process.env.SECRET
  },
  touchAfter: 24*3600,
});

store.on("error", () => {
  console.log("Error in Mongos");
})

const sessionConfig = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    httpOnly: true,
    expires: Date.now() + 1000 * 60 * 60 * 24 * 3, // 3 days
    maxAge: 1000 * 60 * 60 * 24 * 3,
  },
};



app.use(session(sessionConfig));
app.use(flash());

// -------------------- PASSPORT CONFIG --------------------
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// -------------------- GLOBAL VARIABLES --------------------
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// -------------------- ROUTES --------------------
app.use("/", userRoutes);
app.use("/listings", listingRoutes);
app.use("/listings/:id/reviews", reviewRoutes);

// -------------------- HOME ROUTE --------------------
app.get("/", (req, res) => {
  res.redirect("/listings");
});

// -------------------- ERROR HANDLING --------------------
app.all("*", (req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});

app.use((err, req, res, next) => {
  const { statusCode = 500 } = err;
  if (!err.message) err.message = "Something went wrong";
  res.status(statusCode).render("error.ejs", { err });
});

// -------------------- SERVER --------------------
app.listen(8080, () => {
  console.log("🚀 Server running on http://localhost:8080");
});
