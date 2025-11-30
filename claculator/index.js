const express = require("express")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cors())

app.get("/hello", (req, res) => {

    const age = req.query.age
    const name = req.query.name

    res.json({

        name: name

    })
})

app.post("/user", (req,res) => {

    res.json({

        "message":"This is post method"

    })

})

app.listen(3000, () => {

    console.log("Server starts successfully")

})