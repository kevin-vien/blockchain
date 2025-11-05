# 🚀 Hướng dẫn nhanh

## Bước 1: Cài đặt dependencies

```bash
# Root (Smart Contract)
npm install

# Frontend
cd frontend
npm install
cd ..
```

## Bước 2: Cấu hình .env

Tạo file `.env` trong root:
```
PRIVATE_KEY=0x...
SEPOLIA_URL=https://sepolia.infura.io/v3/YOUR_KEY
```

## Bước 3: Compile và Deploy Contract

```bash
# Compile
npx hardhat compile

# Deploy (chọn một trong hai)
npx hardhat run smart-contract/scripts/deploy.js --network sepolia
# HOẶC test local
npx hardhat node
npx hardhat run smart-contract/scripts/deploy.js --network localhost
```

Sau khi deploy, copy địa chỉ contract và paste vào `frontend/src/App.js`:
```javascript
const CONTRACT_ADDRESS = "0x..."; // Địa chỉ vừa deploy
```

## Bước 4: Copy ABI vào Frontend

```bash
# Tạo thư mục
mkdir -p frontend/src/contracts

# Copy ABI
copy smart-contract\artifacts\contracts\Marketplace.sol\Marketplace.json frontend\src\contracts\Marketplace.json
```

Trên Linux/Mac:
```bash
mkdir -p frontend/src/contracts
cp smart-contract/artifacts/contracts/Marketplace.sol/Marketplace.json frontend/src/contracts/Marketplace.json
```

## Bước 5: Chạy Frontend

```bash
cd frontend
npm start
```

Mở http://localhost:3000 và kết nối MetaMask!

## ⚠️ Lưu ý

- Phải có testnet ETH trong MetaMask
- Chọn đúng network (Sepolia/Mumbai) trong MetaMask
- Contract address phải đúng trong App.js


