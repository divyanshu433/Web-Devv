const mongoose = require('mongoose');

main().then(() => {
  console.log("Connection Success");
})
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}


const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

const User = mongoose.model("User", userSchema);

User.findByIdAndDelete("6b311ea14e06269d1f157a35").then(res =>{
  console.log(res);
}).catch(err => {
  console.log(err);
});

// User.deleteOne({name: "Peter"}).then(res =>{
//   console.log(res);
// }).catch(err => {
//   console.log(err);
// });

// User.findOneAndUpdate({name: "Messi"}, {age: 44}, {new : true}).then(res =>{
//   console.log(res);
// }).catch(err => {
//   console.log(err);
// });

// User.findByIdAndUpdate("6b311ea14e06269d1f157a34", {age: 99}, {new : true}).then(res =>{
//   console.log(res);
// }).catch(err => {
//   console.log(err);
// });

// User.updateOne({name: "Messi"}, {age: 67}).then(res =>{
//   console.log(res);
// }).catch(err => {
//   console.log(err);
// });

// User.updateMany({age: {$gt: 40}}, {age: 99}).then(res =>{
//   console.log(res);
// }).catch(err => {
//   console.log(err);
// });

// User.find({age:{$gt: 40}}).then(res => {
//   console.log(res);
// }).catch(err => {
//   console.log(err);
// });

// User.insertMany([
//   {name: "Messi", email: "messi@google.com", age: 39},
//   {name: "Spiderman", email: "spidey@google.com", age: 25},
//   {name: "Peter", email: "peter@google.com", age: 27},
// ]).then(res => {
//   console.log(res)
// });

// const user2 = new User({
//   name: "Eve",
//   email: "Eve@yahoo.in",
//   age: 45,
// });

// user2.save().then(res => {
//   console.log(res);
// }).catch(err => {
//   console.log(err);
// });


