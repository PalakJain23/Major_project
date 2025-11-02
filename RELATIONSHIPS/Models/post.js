const mongoose = require("mongoose");

main()
  .then(() => console.log("Connection Successful"))
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relation");
}

const { Schema } = mongoose;

const userSchema = new Schema({
  username: String,
  email: String, 
});

const postSchema = new Schema({
  content: String,
  likes: Number,
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post", postSchema);

const addData = async () => {
  // Create a user
  let user1 = new User({
    username: "rahulkumar",
    email: "rahul@gmail.com",
  });

  await user1.save(); // save the user first

  // Create a post and link it to the user
  let post1 = new Post({
    content: "Hello world!!",
    likes: 700,
    user: user1._id, // store user reference
  });

  await post1.save(); // save the post

  console.log("Data Added Successfully!");
};

addData();
