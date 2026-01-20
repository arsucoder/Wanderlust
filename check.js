// const mongoose = require("mongoose");
// const Schema = mongoose.Schema;
// const passportLocalMongoose = require("passport-local-mongoose");

// // 👇 Add this line to check what type it is
// console.log(typeof passportLocalMongoose);  

// const userSchema = new Schema({
//   email: {
//     type: String,
//     required: true
//   }
// });

// // If it's a function, this will work fine
// userSchema.plugin(passportLocalMongoose);

// module.exports = mongoose.model("User", userSchema);