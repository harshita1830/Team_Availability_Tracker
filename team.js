const express = require("express");
const router = express.Router();

let teamMembers = [
    { id: 1, name: "Alice", status: "Available" },
    { id: 2, name: "Bob", status: "Busy" },
    { id: 3, name: "Charlie", status: "Away" },
    { id: 4, name: "David", status: "Available" }
];

// Home page
router.get("/", (req, res) => {
    res.render("index", { teamMembers });
});

// Update status
router.post("/update/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const member = teamMembers.find(m => m.id === id);

    if (member) {
        const statuses = ["Available", "Busy", "Away"];
        let current = statuses.indexOf(member.status);
        member.status = statuses[(current + 1) % statuses.length];
    }

    res.redirect("/");
});

module.exports = router;