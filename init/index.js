const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => console.log("✅ Connected to DB"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});

  // ✅ Add owner field properly
  const updatedData = initData.data.map((obj) => ({
    ...obj,
    owner: "6902f500f1a2faba7fe94103", // replace with your real user _id
  }));

  // ✅ Insert modified data
  await Listing.insertMany(updatedData);

  console.log(" Data was initialized successfully!");
};

initDB();
