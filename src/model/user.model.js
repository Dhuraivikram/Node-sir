const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  customerName: {
    type: String,
  },
  phone: {
    type: String,
  },
  vehicleType: {
    type: String,
  },
  vehicleModel: {
    type: String,
  },

  bookingDate: {
    type: String,
  }
 
});

const UserModel = mongoose.model("service", userSchema);

module.exports = UserModel;
