const express = require("express");

const app = express();

app.use(express.static("public"));

const history = [];

app.get("/quote", (req, res) => {
  const quotes = [
    {
      quote: "Success is not final, failure is not fatal.",
      author: "Winston Churchill"
    },
    {
      quote: "Dream big and dare to fail.",
      author: "Norman Vaughan"
    },
    {
      quote: "Believe you can and you're halfway there.",
      author: "Theodore Roosevelt"
    }
  ];

  const quoteData =
    quotes[Math.floor(Math.random() * quotes.length)];

  history.push(quoteData);

  res.json(quoteData);
});

app.get("/history", (req, res) => {
  res.json(history);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});