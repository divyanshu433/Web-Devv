const mongoose = require('mongoose');

main().then(() => {
  console.log("Connection Success");
})
  .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
  },
  price: {
    type: Number,
    min: [1, "Price is too low for amazon Selling"],
  },
  discount: {
    type: Number,
    default: 0,
  },
  genre: [String],
});

const Book = mongoose.model("Book", bookSchema);

Book.findByIdAndUpdate("6b314f1ab5546b4c7435329c", {price: -100}, {runValidators: true}).then(res => {
    console.log(res);
}).catch(err => {
    console.log(err.errors.price.properties.message);
});

// let book1 = new Book({
//     title: "Marvel v3",
//     author: "Divyanshu",
//     price: "1999",
//     discount: 0,
//     genre: ["comics", "fiction"],
// });

// book1.save().then(res => {
//     console.log(res);
// }).catch(err => {
//     console.log(err);
// });