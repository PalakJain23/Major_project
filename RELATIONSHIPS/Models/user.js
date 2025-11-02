const mongoose = require("mongoose");

main()
  .then(() => console.log("connection Successful"))
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relation');
}

// ✅ Import Schema from mongoose
const { Schema } = mongoose;

const userSchema = new Schema({
  username: String,
  addresses: [
    {
      location: String,
      city: String,
    },
  ],
});

const User = mongoose.model("User", userSchema);

const addUsers = async () => {
  let user1 = new User({
    username: "sherlockholmes",
    addresses: [
      {
        location: "221B Baker Street", // ✅ Corrected famous address 😃
        city: "London",
      },
    ],
  });

  // Add another address
  user1.addresses.push({
    location: "10 Downing Street",
    city: "London",
  });

  // Save user
  let result = await user1.save();
  console.log(result);
};

addUsers();
