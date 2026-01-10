import express from "express";

const app = express();

app.get("/signup", (req, res) => {
    res.send("eee eeee")
})

app.get("/signin", (req, res) => {
    res.send("ertttt ee")
})

app.get("/chat", (req, res) => {
    res.send("322eee")
})

app.listen(3001);


