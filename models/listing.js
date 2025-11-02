const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js"); // ✅ should be capitalized (model name convention)

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    filename: {
      type: String,
    },
    url: {
      type: String,
    },
  },
  price: Number,
  location: String,
  country: String,

  // ✅ Add owner field
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User", // Reference to the User model
    required: true,
  },

  // geometry: {
  //   type:{
  //     type: String,
  //     enum: ["Point"],
  //     required: true,
  //   },
  //   coordinates : {
  //   type: [Number],
  //   required: true,
  // },
  // },

  // category: {
  //   type: String,
  //   enum: ["mountains","arctic","farms","deserts"]
  // },
  

  // ✅ Array of review references
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
});

// ✅ Delete reviews when a listing is deleted
listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
