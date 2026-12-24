const express = require("express")
const app = express();

const messages = [{
    text: "hives",
    user: "Hiden",
    added: new Date()
}, {
    text: "hello",
    user: "Hiden",
    added: new Date()
}]

app.set("view engine", "ejs")

app.use(express.urlencoded({ extended: true }))

app.get("/", (req, res)=> {
    res.render("index", {messages}
    )
})

app.get("/new", (req, res)=> {
    res.render("new")
})

app.post("/new", (req, res)=> {
    messages.push({
        text: req.body.text,
        user: req.body.username,
        added: new Date()
    })
    res.redirect("/")
})

const PORT = process.env.port || 3000;
app.listen(PORT, ()=> {
    console.log(`app running on thingy${PORT}`)
})