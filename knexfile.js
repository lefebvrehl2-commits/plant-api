module.exports = {
  development: {
    client: "mysql2",
    connection: {
      host: "localhost",
      user: "root",
      password: "root",   // ← change si ton mot de passe est différent
      database: "plant_db"
    }
  }
};
