exports.up = (pgm) => {
  pgm.createTable("companies", {
    id: { type: "VARCHAR(50)", primaryKey: true },
    name: { type: "VARCHAR(100)", notNull: true },
    location: { type: "VARCHAR(100)" },
    description: { type: "TEXT" },
    logo: { type: "TEXT" },
    website: { type: "VARCHAR(255)" },
  });
};

exports.down = (pgm) => {
  pgm.dropTable("companies");
};
