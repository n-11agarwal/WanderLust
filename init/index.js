const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
  try {
    // 1. Connect to the database
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");

    // 2. Clean the database
    await Listing.deleteMany({});
    await User.deleteMany({});
    console.log("Old data cleaned.");

    // 3. Create a new default owner
    const defaultOwner = new User({
      email: "john@gmail.com",
      username: "john",
    });
    const registeredOwner = await User.register(defaultOwner, "john");
    console.log("Default owner created.");

    // 4. Add the new owner's ID to all sample listings
    initData.data = initData.data.map((obj) => ({
      ...obj,
      owner: registeredOwner._id,
    }));

    // 5. Insert the corrected data
    await Listing.insertMany(initData.data);
    console.log("Data was initialized with a valid owner!");

  } catch (err) {
    console.error("An error occurred during initialization:", err);
  } finally {
    // 6. Always close the connection
    await mongoose.connection.close();
    console.log("Connection closed.");
  }
}

// Run the main function
main();