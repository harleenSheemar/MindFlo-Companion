const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.error("MongoDB connection error:", err));

const appointmentRoutes = require("./routes/appointments");

app.use("/api/appointments", appointmentRoutes);

app.get('/api/resources', (req, res) => {
  const resources = [
    { id: '1', title: 'Stress Management', description: 'Learn techniques to manage stress effectively.', image: '/assets/images/stress.jpg' },
    { id: '2', title: 'Meditation', description: 'Guided meditation exercises to calm your mind.', image: '/assets/images/meditation.jpg' },
    { id: '3', title: 'Sleep Improvement', description: 'Tips and tools to improve sleep quality.', image: '/assets/images/sleep.jpg' },
    { id: '4', title: 'Mindfulness', description: 'Learn mindfulness practices.', image: '/assets/images/mindfulness.jpg' }
  ];
  res.json(resources);
});

app.listen(port, () => {
  console.log(`MindFlo API running on http://localhost:${port}`);
});