
const express = require("express");
const cors = require("cors");
const dbPromise = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// GET - Read all students
app.get("/api/students", async (req, res) => {
    try {
        const db = await dbPromise;

        const [students] = await db.query(
            "SELECT * FROM students ORDER BY id DESC"
        );

        res.json(students);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Unable to load students" });
    }
});

// POST - Add new student
app.post("/api/students", async (req, res) => {
    try {
        const db = await dbPromise;
        const { name, email, course } = req.body;

        if (!name || !email || !course) {
            return res.status(400).json({
                error: "All fields are required"
            });
        }

        await db.query(
            "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
            [name, email, course]
        );

        res.status(201).json({
            message: "Student added successfully!"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Unable to add student" });
    }
});

// PUT - Update student
app.put("/api/students/:id", async (req, res) => {
    try {
        const db = await dbPromise;
        const { name, email, course } = req.body;
        const { id } = req.params;

        if (!name || !email || !course) {
            return res.status(400).json({
                error: "All fields are required"
            });
        }

        const [result] = await db.query(
            "UPDATE students SET name=?, email=?, course=? WHERE id=?",
            [name, email, course, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: "Student not found"
            });
        }

        res.json({
            message: "Student updated successfully!"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Unable to update student" });
    }
});

// DELETE - Delete student
app.delete("/api/students/:id", async (req, res) => {
    try {
        const db = await dbPromise;
        const { id } = req.params;

        const [result] = await db.query(
            "DELETE FROM students WHERE id=?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully!"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Unable to delete student" });
    }
});

// Unknown API routes return JSON
app.use("/api", (req, res) => {
    res.status(404).json({
        error: "API route not found"
    });
});

// Serve frontend files
app.use(express.static("public"));

// Start server after database initialization
async function startServer() {
    try {
        await dbPromise;

        app.listen(3000, () => {
            console.log("Server running at http://localhost:3000");
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
