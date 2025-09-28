const BaseModel = require("./BaseModel");
const { v4: uuidv4 } = require("uuid");

class StudentModel extends BaseModel {
  constructor() {
    super("students.json");
  }

  all() {
    return this._readAll();
  }

  findById(id) {
    return this.all().find((s) => s.id === id);
  }

  create(payload) {
    const students = this.all();
    const student = {
      id: uuidv4(),
      name: payload.name,
      age: Number(payload.age),
      grade: Number(payload.grade),
      subject: payload.subject,
      createdAt: new Date().toISOString(),
    };
    students.push(student);
    this._writeAll(students);
    return student;
  }

  update(id, payload) {
    const students = this.all();
    const idx = students.findIndex((s) => s.id === id);
    if (idx === -1) return null;

    if (payload) {
      if (typeof payload.name !== "undefined") {
        students[idx].name = payload.name;
        if (payload.age) {
          students[idx].age = Number(payload.age);
        } else {
          if (!students[idx].age) students[idx].age = 0;
        }
      }
    }
    students[idx].grade = Number(payload.grade);
    students[idx].subject = payload.subject;
    this._writeAll(students);
    return students[idx];
  }

  delete(id) {
    let students = this.all();
    const beforeLen = students.length;
    students = students.filter((s) => s.id !== id);
    this._writeAll(students);
    return students.length < beforeLen;
  }
}

module.exports = new StudentModel();
