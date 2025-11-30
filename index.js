const express = require("express")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cors())

app.get("/", (req, res) => {
    const name = req.query.name
    res.json({
        message:"Hello this is server 1"
    })
})
/*
app.post("/user", (req,res) => {
    res.json({
        "message":"This is post method"
    })
})
*/
app.listen(3000, () => {
    console.log("Server starts successfully")
})



/*const express = require("express")

const app = express()

app.get("/", (req, res) => {

    const age = req.query.age
    const name = req.query.name

    res.json({
        message: "Hello this is server 1 no path.",
        age: age,
        name: name
    })
})


app.get("/ping", (req, res) => {
    res.json({
        message: "Hello this is server 1 path ping."
    })
})


app.listen(3000, () => {

    console.log("Server starts successfully")

})
*/