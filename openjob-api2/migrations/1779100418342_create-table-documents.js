exports.up = (pgm) => {
  pgm.createTable("documents", {
    id: { type: "VARCHAR(50)", primaryKey: true },
    user_id: {
      type: "VARCHAR(50)",
      notNull: true,
      references: '"users"',
      onDelete: "CASCADE",
    },
    filename: { type: "TEXT", notNull: true },
    original_name: { type: "TEXT", notNull: true },
    file_path: { type: "TEXT", notNull: true },
    file_size: { type: "INTEGER" },
    mime_type: { type: "VARCHAR(100)" },
    uploaded_at: {
      type: "TIMESTAMP",
      notNull: true,
      default: pgm.func("current_timestamp"),
    },
  });
};

exports.down = (pgm) => {
  pgm.dropTable("documents");
};
