const fs = require("fs");
const path = require("path");

class BaseModel {
  constructor(fileName) {
    this.filePath = path.join(__dirname, "..", "data", fileName);
    this._ensureFile();
  }

  _ensureFile() {
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([]), "utf-8");
    }
  }

  _readAll() {
    const raw = fs.readFileSync(this.filePath, "utf-8");
    return JSON.parse(raw || "[]");
  }

  _writeAll(data) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), "utf-8");
  }
}

module.exports = BaseModel;
