const mongoose = require("mongoose");

main()
  .then(() => console.log("Connection Successful"))
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relation");
}

const { Schema } = mongoose;

//  Order Schema
const orderSchema = new Schema({
  item: String,
  price: Number
});

//  Customer Schema
const customerSchema = new Schema({
  name: String,
  orders: [
    {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },
  ],
});

//  Middleware must come BEFORE model creation

// PRE middleware
// customerSchema.pre("findOneAndDelete", async function (next) {
//   console.log("PRE MIDDLEWARE - About to delete a customer");

//   const customer = await this.model.findOne(this.getFilter());
//   if (customer) {
//     console.log("Customer to be deleted:", customer.name);
//   }

//   next();
// });

// POST middleware
customerSchema.post("findOneAndDelete", async function (customer) {
  if (customer && customer.orders.length > 0) {
    let res = await Order.deleteMany({ _id: { $in: customer.orders } });
    console.log("Deleted Orders:", res);
  }
});

// Models (AFTER middlewares)
const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

//  Add Customer + Order
const addCust = async () => {
  let newCust = new Customer({
    name: "Palak",
  });

  let newOrder = new Order({
    item: "Pizza",
    price: 250,
  });

  await newOrder.save();

  newCust.orders.push(newOrder);
  await newCust.save();

  console.log("Added new customer!!");
};

//  Delete Customer by ID
const delCust = async () => {
  // replace this ID with an actual one from your database
  let data = await Customer.findByIdAndDelete("68fb2ef4bf67a4b2f9456e7f");
  console.log("Deleted Data:", data);
};

//  Find Customer with Populated Orders
const findCustomer = async () => {
  let result = await Customer.find({}).populate("orders");
  console.log(result[0]);
};

// Uncomment any function to test
// addCust();
// findCustomer();
delCust();
