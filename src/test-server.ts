import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.json({ message: "My server works!" });
});

app.listen(3001, () => {
    console.log("TEST SERVER RUNNING ON PORT 3001");
});