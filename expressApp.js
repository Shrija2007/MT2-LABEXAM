
import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

let events = [
    { id: 1, name: "Web Dev Bootcamp", club: "Coding Club", category: "Technical", fee: 200, seatsLeft: 30 },
    { id: 2, name: "Photography Walk", club: "Photo Club", category: "Cultural", fee: 100, seatsLeft: 0 },
    { id: 3, name: "24-Hour Hackathon", club: "Coding Club", category: "Technical", fee: 300, seatsLeft: 12 }
];


app.get("/", (req, res) => {
    res.status(200).send("<h1>Welcome to College Fest!</h1>");
});


app.get("/rules", (req, res) => {
    res.send(`
        <h1>Event Rules</h1>
        <ul>
            <li>Register before seats are full.</li>
            <li>Carry your college ID card.</li>
            <li>Follow coordinator instructions.</li>
        </ul>
    `);
});


app.get("/events", (req, res) => {
    res.status(200).json(events);
});


app.get("/events/:id", (req, res) => {
    const event = events.find(e => e.id === Number(req.params.id));

    if (!event) {
        return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json(event);
});


app.post("/events", (req, res) => {
    const { id, name, club, category, fee, seatsLeft } = req.body;

    if (id === undefined || !name || !club || !category ||
        fee === undefined || seatsLeft === undefined ||
        Number(fee) <= 0 || Number(seatsLeft) < 0) {
        return res.status(400).json({ message: "Invalid or missing fields" });
    }

    if (events.some(e => e.id === Number(id))) {
        return res.status(409).json({ message: "Event ID already exists" });
    }

    const newEvent = {
        id: Number(id),
        name,
        club,
        category,
        fee: Number(fee),
        seatsLeft: Number(seatsLeft)
    };

    events.push(newEvent);
    res.status(201).json(newEvent);
});


app.put("/events/:id", (req, res) => {
    const event = events.find(e => e.id === Number(req.params.id));

    if (!event) {
        return res.status(404).json({ message: "Event not found" });
    }

    const { id, ...updates } = req.body;
    Object.assign(event, updates);

    res.status(200).json(event);
});


app.delete("/events/:id", (req, res) => {
    const index = events.findIndex(e => e.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Event not found" });
    }

    events.splice(index, 1);
    res.status(200).json({ message: "Event deleted successfully" });
});


app.post("/events/:id/register", (req, res) => {
    const event = events.find(e => e.id === Number(req.params.id));

    if (!event) {
        return res.status(404).json({ message: "Event not found" });
    }

    if (event.seatsLeft === 0) {
        return res.status(400).json({ message: "No seats available" });
    }

    event.seatsLeft--;
    res.status(200).json({
        message: "Registration successful",
        event
    });
});


app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});


app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ message: "Invalid JSON" });
    }

    res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
