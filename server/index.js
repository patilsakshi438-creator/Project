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

app.post("/api/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  if (password.length < 8) {
    return res.status(400).json({ message: "Password must be at least 8 characters." });
  }

  const existingUser = USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existingUser) {
    return res.status(409).json({ message: "User with this email already exists." });
  }

  const newUser = {
    id: (USERS.length + 1).toString(),
    name,
    email,
    password, // In production, hash this!
  };

  USERS.push(newUser);

  // In a real app, send a verification email here.
  const token = "fake-jwt-token." + Date.now();

  return res.status(201).json({
    token,
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    },
  });
});

app.post("/api/forgot-password", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required." });
  }

  const user = USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    // For security, don't reveal if email exists or not.
    return res.json({ message: "If an account with that email exists, a reset link has been sent." });
  }

  // In a real app, generate a reset token and send an email.
  return res.json({ message: "If an account with that email exists, a reset link has been sent." });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend server running at http://localhost:${PORT}`);
});
