const express = require("express"); //accessing the express package.
const app = express(); // storing the express method in a variable.
const path = require("path"); // "path is also package inside express" which allows to access the files from a different directory.

app.use(express.static(path.join(__dirname, "public"))); //this method is used to include HTML, CSS and JS files alltogether from a single folder.

let port = 8080; //channel number.
app.set("view engine", "ejs"); // setting the template.

app.set("views", path.join(__dirname, "/views")); // made the views folder accessible outside of its parent dir.

app.listen(port, ()=>{
    console.log(`listening on ${port}`); // .listen() method is used to listen the incoming request.
});

app.get("/", (req, res) => { // get function which gives a response to req.
    res.render("home.ejs");
})

app.get("/hello", (req, res) => {
    res.send("hello");
})

app.get("/ig/:username", (req, res) => {
    const dataBase = require("./data.json");
    let {username} = req.params;
    let data = dataBase[username];
    res.render("instagram.ejs", {data});
});

app.get("/rollDice", (req, res) => {
    let diceVal = Math.floor(Math.random() * 6) + 1;
    res.render("rolldice.ejs", {diceVal});
});






