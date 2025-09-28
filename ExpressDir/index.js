const express = require("express");
const app = express();

let port = 3000;

app.listen(port, () => {
    console.log(`app is listening on ${port}`)
});


app.get("/", (req, res) => {
    res.send("Yoooooo WSPPPPP NodMOn!");
});

app.get("/search", (req, res) => {
    let {q} = req.query;
    res.send(`search results for query: ${q}`);
});