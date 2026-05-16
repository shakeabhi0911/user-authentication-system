const express = require("express");
const bcrypt = require("bcrypt");

const router = express.Router();
const User = require("../models/User");

router.get("/", (req, res) => {
  res.render("home");
});

router.get("/register", (req, res) => {
  res.render("register", { error: null });
});

router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.render("register", {
        error: "All fields are required"
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.render("register", {
        error: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hashedPassword
    });

    await user.save();

    res.redirect("/login");

  } catch (error) {
    console.log(error);
    res.send("Registration Error");
  }
});

router.get("/login", (req, res) => {
  res.render("login", { error: null });
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.render("login", {
        error: "All fields required"
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.render("login", {
        error: "Invalid Email"
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.render("login", {
        error: "Incorrect Password"
      });
    }

    req.session.user = {
      id: user._id,
      username: user.username
    };

    res.redirect("/dashboard");

  } catch (error) {
    console.log(error);
    res.send("Login Error");
  }
});

function isAuthenticated(req, res, next) {
  if (req.session.user) {
    next();
  } else {
    res.redirect("/login");
  }
}

router.get("/dashboard", isAuthenticated, (req, res) => {
  res.render("dashboard", {
    user: req.session.user
  });
});

router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

module.exports = router;