const userModel = require("../models/UserModel");

exports.showLogin = (req, res) => {
  res.render("login", { title: "Login", currentPage: "login" });
};

exports.login = (req, res) => {
  const { username, password } = req.body;
  const user = userModel.findByUsername(username);
  if (user && user.password === password) {
    req.session.user = {
      username: user.username,
      displayName: user.displayName || user.username,
    };
    return res.redirect("/");
  }
  res.render("login", {
    title: "Login",
    error: "Invalid credentials",
    currentPage: "login",
  });
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
};

exports.ensureLoggedIn = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  }
  res.redirect("/login");
};
