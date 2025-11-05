const fs = require("fs");
const path = require("path");

const artifactPath = path.join(__dirname, "../smart-contract/artifacts/contracts/Marketplace.sol/Marketplace.json");
const targetPath = path.join(__dirname, "../frontend/src/contracts/Marketplace.json");

try {
  // Read artifact
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  
  // Create target directory if it doesn't exist
  const targetDir = path.dirname(targetPath);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  
  // Write ABI to frontend
  fs.writeFileSync(targetPath, JSON.stringify(artifact, null, 2));
  console.log("✅ ABI copied successfully to:", targetPath);
} catch (error) {
  console.error("❌ Error copying ABI:", error.message);
  console.log("\nTrying alternative path...");
  
  // Try alternative paths
  const altPaths = [
    path.join(__dirname, "../artifacts/contracts/Marketplace.sol/Marketplace.json"),
    path.join(process.cwd(), "smart-contract/artifacts/contracts/Marketplace.sol/Marketplace.json"),
    path.join(process.cwd(), "artifacts/contracts/Marketplace.sol/Marketplace.json"),
  ];
  
  for (const altPath of altPaths) {
    if (fs.existsSync(altPath)) {
      const artifact = JSON.parse(fs.readFileSync(altPath, "utf8"));
      const targetDir = path.dirname(targetPath);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      fs.writeFileSync(targetPath, JSON.stringify(artifact, null, 2));
      console.log("✅ ABI copied from:", altPath);
      console.log("✅ To:", targetPath);
      process.exit(0);
    }
  }
  
  console.error("❌ Could not find Marketplace.json artifact. Please compile first: npm run compile");
  process.exit(1);
}

