const { ethers } = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const Marketplace = await ethers.getContractFactory("Marketplace");
  const marketplace = await Marketplace.deploy();

  await marketplace.waitForDeployment();
  const address = (await marketplace.getAddress()).trim(); // ✅ tránh lỗi ENS

  console.log("✅ Marketplace deployed to:", address);

  // Save to frontend
  const frontendDir = path.join(__dirname, "../frontend/src/contracts");

  if (!fs.existsSync(frontendDir)) {
    fs.mkdirSync(frontendDir, { recursive: true });
  }

  fs.writeFileSync(
    path.join(frontendDir, "contract-address.json"),
    JSON.stringify({ Marketplace: address }, null, 2)
  );

  console.log("📁 Address saved to:", frontendDir + "/contract-address.json");
}

main().catch((error) => {
  console.error("❌ Error deploying contract:", error);
  process.exitCode = 1;
});
