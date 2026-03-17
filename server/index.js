const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// In-memory user store (for demo purposes only)
const USERS = [
  {
    id: "1",
    email: "user@example.com",
    password: "Password123",
    name: "Jane Doe",
  },
];

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const user = USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  // In a real app you'd issue a signed JWT or session cookie here.
  const token = "fake-jwt-token." + Date.now();

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend server running at http://localhost:${PORT}`);
});
