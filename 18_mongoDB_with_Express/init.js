const mongoose = require('mongoose');
const Chat = require("./models/chat.js");



main().then(() => {
    console.log("Connection Sucess");
}).catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [
    {
        from: "Oliver",
        to: "Mia",
        msg: "Hey, are we still meeting today?",
        created_at: new Date(),
    },
    {
        from: "Ethan",
        to: "Isabella",
        msg: "Yeah! What time works for you?",
        created_at: new Date(),
    },
    {
        from: "Lucas",
        to: "Ava",
        msg: "How about 5 PM?",
        created_at: new Date(),
    },
    {
        from: "Noah",
        to: "Charlotte",
        msg: "Sounds good. Let's meet at the cafe.",
        created_at: new Date(),
    },
    {
        from: "Liam",
        to: "Amelia",
        msg: "Perfect! See you there.",
        created_at: new Date(),
    },
    {
        from: "Benjamin",
        to: "Chloe",
        msg: "Did you check out the new movie?",
        created_at: new Date(),
    },
    {
        from: "Daniel",
        to: "Grace",
        msg: "We should plan a trip this weekend!",
        created_at: new Date(),
    },
    {
        from: "Henry",
        to: "Lily",
        msg: "Just finished the assignment. Finally!",
        created_at: new Date(),
    },
];

Chat.insertMany(allChats);