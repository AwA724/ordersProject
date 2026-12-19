console.log("🔍 Starting backend diagnosis...");

const modules = [
  "./config",
  "./util/logger",
  "./middlewares/requestLogger",
  "./swagger",
  "./routes"
];

async function diagnose() {
  for (const moduleName of modules) {
    console.log(`\n⏳ Loading ${moduleName}...`);

    try {
      await import(moduleName);
      console.log(`✅ ${moduleName} loaded successfully`);
    } catch (error) {
      console.error(`❌ Failed to load ${moduleName}`);
      console.error(error);
      return;
    }
  }

  console.log("\n🎉 All modules loaded successfully!");
}

diagnose().catch(console.error);