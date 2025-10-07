// REST API for Playing Card Collection Using Express.js

const express = require('express');
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory array to store playing cards
let cards = [
  { id: 1, suit: "Hearts", value: "Ace" },
  { id: 2, suit: "Spades", value: "King" }
];

// ======================
// ROUTES (RESTful Endpoints)
// ======================

// 1️⃣ GET - List all cards
app.get('/cards', (req, res) => {
  res.json({
    message: "All playing cards retrieved successfully!",
    data: cards
  });
});

// 2️⃣ GET - Retrieve a specific card by ID
app.get('/cards/:id', (req, res) => {
  const cardId = parseInt(req.params.id);
  const card = cards.find(c => c.id === cardId);

  if (!card) {
    return res.status(404).json({ message: "Card not found!" });
  }

  res.json({
    message: `Card with ID ${cardId} retrieved successfully!`,
    data: card
  });
});

// 3️⃣ POST - Add a new card
app.post('/cards', (req, res) => {
  const { suit, value } = req.body;

  // Basic validation
  if (!suit || !value) {
    return res.status(400).json({ message: "Both 'suit' and 'value' are required!" });
  }

  const newCard = {
    id: cards.length > 0 ? cards[cards.length - 1].id + 1 : 1,
    suit,
    value
  };

  cards.push(newCard);

  res.status(201).json({
    message: "New card added successfully!",
    data: newCard
  });
});

// 4️⃣ DELETE - Remove a card by ID
app.delete('/cards/:id', (req, res) => {
  const cardId = parseInt(req.params.id);
  const index = cards.findIndex(c => c.id === cardId);

  if (index === -1) {
    return res.status(404).json({ message: "Card not found!" });
  }

  const deletedCard = cards.splice(index, 1);

  res.json({
    message: `Card with ID ${cardId} deleted successfully!`,
    data: deletedCard[0]
  });
});

// ======================
// START SERVER
// ======================
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🎴 Playing Card REST API running at http://localhost:${PORT}`);
});
