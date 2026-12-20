const express = require("express");

const app = express();

const port = 3000;


const userlist = [
    {
        id: 1,
        name: "user1",
        email: "user1@userhub.com"
    },
    {
        id: 2,
        name: "user2",
        email: "user2@userhub.com"
    },
    {
        id: 3,
        name: "user3",
        email: "user3@userhub.com"
    },
    {
        id: 4,
        name: "user4",
        email: "user4@userhub.com"
    }
]

app.get("/api/users", (req, res) => {
    const users = userlist;
    res.json(users);
})
app.listen(port, () => {
    console.log (`API running at http://localhost:${port}`);
})
