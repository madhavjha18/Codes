import express from "express";
const app = express();
const PORT = process.env.PORT || 3000;

// app.get("/", (req, res) => {

//   res.send("Hello from the backend!");
// });

app.get("/api/jokes", (req, res) => {
    // List of 10 jokes with id title and joke
    const jokes = [
        {
            id: 1,
            title: "Why did the chicken cross the road?",
            joke: "To get to the other side!"
        },
        {
            id: 2,
            title: "Why did the scarecrow win an award?",
            joke: "Because he was outstanding in his field!"
        },
        {
            id: 3,
            title: "Why did the tomato turn red?",
            joke: "Because it saw the salad dressing!"
        },
        {
            id: 4,
            title: "Why did the bicycle fall over?",
            joke: "Because it was two-tired!"
        },
        {
            id: 5,
            title: "Why did the math book look sad?",
            joke: "Because it had too many problems!"
        },
        {
            id: 6,
            title: "Why did the cookie go to the doctor?",
            joke: "Because it was feeling crumbly!"
        },
        {
            id: 7,
            title: "Why did the computer go to the doctor?",
            joke: "Because it had a virus!"
        },
        {
            id: 8,
            title: "Why did the coffee file a police report?",
            joke: "Because it got mugged!"
        },
        {
            id: 9,
            title: "Why did the banana go to the doctor?",
            joke: "Because it wasn't peeling well!"
        },
        {
            id: 10,
            title: "Why did the frog call his insurance company?",
            joke: "He had a jump in his car!"
        }
    ];
    res.json(jokes);   
});

app.listen(PORT, () => {
  console.log(`Server at http://localhost:${PORT}/api/jokes`);
});