console.log("🟢 Starting the app...");

try {
  const express = require('express');
  console.log("🟢 Express loaded successfully");

  const app = express();
  console.log("🟢 Express app created");

  const PORT = process.env.PORT || 3000;
  console.log(`🟢 Using port: ${PORT}`);

  app.get('/', (req, res) => {
    console.log("🟢 '/' route hit");
    res.send('✅ Hello World from Pxxl!');
  });

  app.listen(PORT, () => {
    console.log(`🟢 Server running on port ${PORT}`);
  });

} catch (err) {
  console.error("🔴 App failed to start!", err);
  process.exit(1); // make sure container stops if fatal
}