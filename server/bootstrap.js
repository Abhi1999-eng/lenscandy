const bcrypt = require("bcryptjs");
const connectDatabase = require("./db");
const { adminEmail, adminPassword } = require("./config");
const { Admin, Product, Setting } = require("./models");

async function bootstrap() {
  await connectDatabase();

  if ((await Product.countDocuments()) === 0) {
    console.log("Empty catalog detected; running the initial seed.");
    require("./seed");
    return;
  }

  await Admin.findOneAndUpdate(
    { email: adminEmail.toLowerCase() },
    {
      $setOnInsert: {
        name: "Lenscandy Admin",
        email: adminEmail.toLowerCase(),
        passwordHash: await bcrypt.hash(adminPassword, 12),
        role: "admin",
      },
    },
    { upsert: true },
  );
  await Setting.findOneAndUpdate(
    { key: "store" },
    { $setOnInsert: { key: "store", storeName: "Lenscandy" } },
    { upsert: true },
  );

  console.log("Database bootstrap complete; existing commerce data was preserved.");
  process.exit(0);
}

bootstrap().catch((error) => {
  console.error(error);
  process.exit(1);
});
