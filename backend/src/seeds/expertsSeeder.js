
require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });
console.log("MONGO URI:", process.env.MONGODB_URI);
const mongoose = require("mongoose");
const Experts = require("../models/Experts");

const experts = [
{
  name: "Dheeksha Srinivasan",
  description: "Clinical Psychologist specializing in anxiety, emotional wellbeing and self-esteem improvement.",
  image: "/assets/images/therapist1.jpg",
  category: "anxiety",
  expertise: ["Anxiety", "Self Esteem", "Stress"],
  languages: ["English", "Hindi"],
  sessionType: "individual",
  experience: 6
},
{
  name: "Esha Chauhan",
  description: "Counselling psychologist focusing on workplace stress and relationship challenges.",
  image: "/assets/images/therapist2.jpg",
  category: "lifestyle",
  expertise: ["Work Stress", "Relationships", "Life Coaching"],
  languages: ["English", "Hindi"],
  sessionType: "individual",
  experience: 5
},
{
  name: "Vrushanki Shah",
  description: "Mental health therapist helping individuals build resilience and manage emotional challenges.",
  image: "/assets/images/therapist3.jpg",
  category: "mindfulness",
  expertise: ["Mindfulness", "Confidence", "Stress"],
  languages: ["English"],
  sessionType: "individual",
  experience: 4
},
{
  name: "Dr. Rahul Sharma",
  description: "Psychiatrist with 10+ years of experience in depression and trauma therapy.",
  image: "/assets/images/therapist4.jpg",
  category: "depression",
  expertise: ["Depression", "Trauma", "Mood Disorders"],
  languages: ["English", "Hindi"],
  
  experience: 10
},
{
  name: "Dr. Meera Nair",
  description: "Mindfulness coach helping individuals improve sleep, relaxation and emotional balance.",
  image: "/assets/images/therapist5.jpg",
  category: "mindfulness",
  expertise: ["Meditation", "Sleep Therapy", "Mindfulness"],
  languages: ["English"],
  
  experience: 7
},
{
  name: "Dr. Ankit Patel",
  description: "Relationship therapist helping couples improve communication and emotional connection.",
  image: "/assets/images/therapist6.jpg",
  category: "lifestyle",
  expertise: ["Couple Therapy", "Communication", "Family Issues"],
  languages: ["English", "Hindi", "Gujarati"],
  sessionType: "couple",
  experience: 8
},
{
  name: "Dr. Riya Kapoor",
  description: "Therapist focused on anxiety management and emotional regulation.",
  image: "/assets/images/therapist7.jpg",
  category: "anxiety",
  expertise: ["Anxiety", "Panic Attacks", "Stress"],
  languages: ["English", "Hindi"],
 
  experience: 5
},
{
  name: "Dr. Neha Singh",
  description: "Mental health expert specializing in depression recovery and emotional healing.",
  image: "/assets/images/therapist8.jpg",
  category: "depression",
  expertise: ["Depression", "Emotional Healing", "Self Growth"],
  languages: ["English", "Hindi"],
  sessionType: "individual",
  experience: 6
},
{
  name: "Dr. Karan Mehta",
  description: "Lifestyle psychologist helping individuals manage burnout and improve work-life balance.",
  image: "/assets/images/therapist9.jpg",
  category: "lifestyle",
  expertise: ["Burnout", "Career Stress", "Work Life Balance"],
  languages: ["English"],
  sessionType: "individual",
  experience: 7
},
{
  name: "Dr. Priya Verma",
  description: "Mindfulness expert teaching meditation techniques for emotional wellbeing.",
  image: "/assets/images/therapist10.jpg",
  category: "mindfulness",
  expertise: ["Meditation", "Breathing Techniques", "Relaxation"],
  languages: ["English", "Hindi"],
  
  experience: 5
},
{
  name: "Dr. Aditya Rao",
  description: "Therapist supporting people dealing with anxiety, overthinking and stress.",
  image: "/assets/images/therapist11.jpg",
  category: "anxiety",
  expertise: ["Overthinking", "Stress", "Anxiety"],
  languages: ["English"],
  sessionType: "individual",
  experience: 6
},
{
  name: "Dr. Simran Kaur",
  description: "Counselling psychologist helping people overcome depression and low motivation.",
  image: "/assets/images/therapist12.jpg",
  category: "depression",
  expertise: ["Depression", "Self Confidence", "Motivation"],
  languages: ["English", "Hindi", "Punjabi"],

  experience: 6
}
];

const seedDatabase = async () => {
  try {

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected");

    await Experts.deleteMany({});
    console.log("Old resources deleted");

    await Experts.insertMany(experts);
    console.log("12 MindFlo resources inserted");

    await mongoose.disconnect();
    console.log("MongoDB Disconnected");

    process.exit();

  } catch (error) {
    console.error("Seeder error:", error);
    process.exit(1);
  }
};

seedDatabase();

