class UserModel {
  constructor() {
    this.users = [
      { username: "demo", password: "1234" }, // demo credentials
    ];
  }

  all() {
    return this.users;
  }

  findByUsername(username) {
    return this.all().find((u) => u.username === username);
  }
}

module.exports = new UserModel();
