const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const session = require("express-session");
const methodOverride = require("method-override");

const expressLayouts = require("express-ejs-layouts");

const authController = require("./controllers/authController");
const dashboardController = require("./controllers/dashboardController");
const studentsController = require("./controllers/studentsController");
const stringController = require("./controllers/stringController");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set("layout", "layout"); // <-- this points to views/layout.ejs
app.use(expressLayouts);

// middlewares
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(
  session({
    secret: "verysecretkey123",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60,
    },
  })
);

// expose session/user to views
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  res.locals.currentPage = req.currentPage || "";
  next();
});

/** ROUTES */
app.get("/", authController.ensureLoggedIn, dashboardController.index);

app.get("/login", authController.showLogin);
app.post("/login", authController.login);
app.get("/logout", authController.logout);

// Students CRUD
app.get("/students", authController.ensureLoggedIn, studentsController.index);
app.get(
  "/students/add",
  authController.ensureLoggedIn,
  studentsController.showAdd
);
app.post("/students", authController.ensureLoggedIn, studentsController.create);
app.get(
  "/students/:id",
  authController.ensureLoggedIn,
  studentsController.show
);
app.get(
  "/students/:id/edit",
  authController.ensureLoggedIn,
  studentsController.showEdit
);
app.post(
  "/students/:id/update",
  authController.ensureLoggedIn,
  studentsController.update
);
app.get(
  "/students/:id/delete",
  authController.ensureLoggedIn,
  studentsController.delete
);

// String comparison
app.get(
  "/string-comparison",
  authController.ensureLoggedIn,
  stringController.show
);
app.post(
  "/string-comparison",
  authController.ensureLoggedIn,
  stringController.compare
);

// Statistics page
app.get(
  "/statistics",
  authController.ensureLoggedIn,
  dashboardController.statistics
);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
