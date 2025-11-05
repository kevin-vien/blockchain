const { ethers } = require("hardhat");

async function main() {
  console.log("\n📋 Danh sách Account từ Hardhat Node:\n");
  
  // Hardhat node mặc định tạo 20 account
  const accounts = await ethers.getSigners();
  
  console.log("=" .repeat(80));
  console.log("Account # | Address                                    | Private Key");
  console.log("=" .repeat(80));
  
  // Lấy private keys từ hardhat config
  // Note: Hardhat node sử dụng deterministic accounts
  const hre = require("hardhat");
  const network = await hre.ethers.provider.getNetwork();
  
  // Hardhat mặc định sử dụng mnemonic: "test test test test test test test test test test test junk"
  // Và các account được derive từ mnemonic này
  const mnemonic = "test test test test test test test test test test test junk";
  const hdNode = ethers.utils.HDNode.fromMnemonic(mnemonic);
  
  for (let i = 0; i < Math.min(accounts.length, 5); i++) {
    const account = accounts[i];
    const derivedNode = hdNode.derivePath(`m/44'/60'/0'/0/${i}`);
    const privateKey = derivedNode.privateKey;
    const balance = await ethers.provider.getBalance(account.address);
    const balanceInEth = ethers.utils.formatEther(balance);
    
    console.log(
      `   ${i}      | ${account.address} | ${privateKey}`
    );
    console.log(`          | Balance: ${balanceInEth} ETH`);
    console.log("-".repeat(80));
  }
  
  console.log("\n💡 Hướng dẫn:");
  console.log("1. Copy một private key ở trên");
  console.log("2. Mở MetaMask → Import Account");
  console.log("3. Dán private key vào");
  console.log("4. Đảm bảo MetaMask đang ở network Hardhat Local (Chain ID: 1337)");
  console.log("\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

