const express = require("express");
const cors = require("cors");
const connectDatabase = require("./db");
const { port, frontendUrl } = require("./config");
const routes = require("./routes");
const { errorHandler, notFound } = require("./middleware");

async function start() {
  await connectDatabase();
  const app = express();

  app.disable("x-powered-by");
  app.use(cors({ origin: frontendUrl, credentials: true }));
  app.use(express.json({ limit: "2mb" }));
  app.use("/api", routes);
  app.use(notFound);
  app.use(errorHandler);

  app.listen(port, () => {
    console.log(`Lenscandy API running at http://localhost:${port}/api`);
  });
}

start().catch((error) => {
  console.error("Backend failed to start:", error.message);
  process.exit(1);
});
