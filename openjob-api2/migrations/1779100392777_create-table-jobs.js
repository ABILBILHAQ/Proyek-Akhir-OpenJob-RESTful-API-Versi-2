exports.up = (pgm) => {
  pgm.createTable("jobs", {
    id: { type: "VARCHAR(50)", primaryKey: true },
    user_id: {
      type: "VARCHAR(50)",
      references: '"users"',
      onDelete: "CASCADE",
    },
    company_id: {
      type: "VARCHAR(50)",
      notNull: true,
      references: '"companies"',
      onDelete: "CASCADE",
    },
    category_id: {
      type: "VARCHAR(50)",
      notNull: true,
      references: '"categories"',
      onDelete: "CASCADE",
    },
    title: { type: "VARCHAR(100)", notNull: true },
    description: { type: "TEXT", notNull: true },
    job_type: { type: "VARCHAR(50)" },
    experience_level: { type: "VARCHAR(50)" },
    location_type: { type: "VARCHAR(50)" },
    location_city: { type: "VARCHAR(100)" },
    salary_min: { type: "BIGINT" },
    salary_max: { type: "BIGINT" },
    is_salary_visible: { type: "BOOLEAN" },
    status: { type: "VARCHAR(30)", default: "open" },
  });
};

exports.down = (pgm) => {
  pgm.dropTable("jobs");
};
