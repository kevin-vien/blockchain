# 🛒 Decentralized Marketplace

Marketplace phi tập trung sử dụng Smart Contract trên Ethereum/Polygon testnet.

## 📋 Yêu cầu

- Node.js >= 16.x
- MetaMask extension (Chrome/Firefox)
- Testnet ETH (Sepolia hoặc Mumbai)
- MongoDB (tùy chọn, cho backend)

## 🚀 Cài đặt

### 1. Cài đặt dependencies

```bash
# Root directory (Smart Contract)
npm install

# Frontend
cd frontend
npm install
cd ..

# Backend (tùy chọn)
cd backend
npm install
cd ..
```

### 2. Cấu hình môi trường

Tạo file `.env` trong root directory:

```env
PRIVATE_KEY=your_private_key_here
SEPOLIA_URL=https://sepolia.infura.io/v3/your_infura_key
MUMBAI_URL=https://rpc-mumbai.maticvigil.com
```

### 3. Deploy Smart Contract

```bash
# Deploy lên Sepolia testnet
npx hardhat run smart-contract/scripts/deploy.js --network sepolia

# Hoặc deploy lên Mumbai testnet
npx hardhat run smart-contract/scripts/deploy.js --network mumbai
```

**Lưu ý:** Sau khi deploy, copy địa chỉ contract và cập nhật vào `frontend/src/App.js`:
```javascript
const CONTRACT_ADDRESS = "0x..."; // Địa chỉ contract vừa deploy
```

### 4. Copy ABI vào frontend

Sau khi compile contract, copy file ABI:
```bash
# Copy từ artifacts vào frontend
cp smart-contract/artifacts/contracts/Marketplace.sol/Marketplace.json frontend/src/artifacts/contracts/Marketplace.sol/
```

### 5. Chạy ứng dụng

**Frontend:**
```bash
cd frontend
npm start
```

**Backend (tùy chọn):**
```bash
cd backend
npm start
```

## 📁 Cấu trúc Project

```
P2P/
├── smart-contract/
│   ├── contracts/
│   │   └── Marketplace.sol
│   ├── scripts/
│   │   └── deploy.js
│   └── test/
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   └── index.js
│   └── public/
├── backend/
│   └── server.js
├── hardhat.config.js
└── package.json
```

## 🔧 Chức năng

- ✅ Kết nối MetaMask
- ✅ Tạo sản phẩm mới
- ✅ Xem danh sách sản phẩm
- ✅ Mua sản phẩm trực tiếp
- ✅ Giao dịch P2P qua Smart Contract
- ✅ Ghi nhận trên blockchain

## 🧪 Test

```bash
# Test Smart Contract
npx hardhat test

# Test trên local network
npx hardhat node
npx hardhat run scripts/deploy.js --network localhost
```

## 📝 Lưu ý

1. Đảm bảo có testnet ETH trong ví MetaMask
2. Chọn đúng network (Sepolia/Mumbai) trong MetaMask
3. Contract address phải được cập nhật đúng trong frontend

## 🎯 Next Steps

- Thêm tính năng đánh giá sản phẩm
- Hỗ trợ NFT
- Tích hợp IPFS cho lưu trữ hình ảnh
- Thêm tính năng đấu giá

## 📄 License

MIT


