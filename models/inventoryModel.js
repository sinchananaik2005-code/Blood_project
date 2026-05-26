// const mongoose = require("mongoose");
// const inventorySchema = new mongoose.Schema(
//   {
//     inventoryType: {
//       type: String,
//       required: [true, "Inventory type is required"],
//       enum: ["in", "out"],
//     },
//     bloodGroup: {
//       type: String,
//       required: [true, "Blood group is required"],
//       enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
//     },
//     quantity: {
//       type: Number,
//       required: [true, "Quantity is required"],
//     },
//     email: {
//       type: String,
//       required: [true, "Donor email is required"],
//     },
//     organisation: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "users",
//       required: [true, "Organisation is required"],
//     },
//     hospital: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "users",
//       required: function () {
//         return this.inventoryType === "out";
//       },
//     },
//     donor: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "users",
//       required: function () {
//         return this.inventoryType === "in";
//       },
//     },
//   },
//   { timestamps: true },
// );

// module.exports = mongoose.model("Inventory", inventorySchema);
const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema(
  {
    inventoryType: {
      type: String,
      required: true,
      enum: ["in", "out"],
    },

    bloodGroup: {
      type: String,
      required: true,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    // Main Email
    email: {
      type: String,
      required: true,
      trim: true,
    },

    // Blood Bank Organisation
    organisation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    name: {
      type: String,
    },

    age: {
      type: Number,
    },

    weight: {
      type: Number,
    },

    // Hospital Reference
    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      default: null,
    },

    // Donor Reference
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      default: null,
    },

    // Inventory Status
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "approved",
    },

    // Expiry Date
    expiryDate: {
      type: Date,
      default: function () {
        const today = new Date();
        today.setDate(today.getDate() + 35);
        return today;
      },
    },

    // Optional Notes
    remarks: {
      type: String,
      trim: true,
    },

    // Snapshot Data
    donorName: String,
    hospitalName: String,
    organisationName: String,
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Inventory", inventorySchema);
