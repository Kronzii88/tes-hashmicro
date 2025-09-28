const studentModel = require("../models/StudentModel");

exports.index = (req, res) => {
  const students = studentModel.all();
  res.render("students/index", {
    title: "Students",
    students,
    currentPage: "students",
  });
};

exports.showAdd = (req, res) => {
  res.render("students/add", {
    title: "Add Student",
    formData: {},
    currentPage: "add-student",
  });
};

exports.create = (req, res) => {
  try {
    const student = studentModel.create(req.body);
    res.redirect("/students");
  } catch (err) {
    res.render("students/add", {
      title: "Add Student",
      error: err.message,
      formData: req.body,
    });
  }
};

exports.show = (req, res) => {
  const student = studentModel.findById(req.params.id);
  if (!student) return res.redirect("/students");
  res.render("students/view", { title: student.name, student });
};

exports.showEdit = (req, res) => {
  const student = studentModel.findById(req.params.id);
  if (!student) return res.redirect("/students");
  res.render("students/edit", {
    title: "Edit Student",
    formData: student,
    student,
    currentPage: "students",
  });
};

exports.update = (req, res) => {
  const updated = studentModel.update(req.params.id, req.body);
  if (!updated)
    return res.render("students/edit", {
      error: "Update failed",
      formData: req.body,
    });
  res.redirect("/students");
};

exports.delete = (req, res) => {
  studentModel.delete(req.params.id);
  res.redirect("/students");
};
