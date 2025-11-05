# 🚀 Hướng dẫn Setup Đầy Đủ

## ✅ Đã hoàn thành

- ✅ Smart Contract đã được compile thành công
- ✅ ABI đã được copy vào frontend
- ✅ Tất cả file cần thiết đã được tạo

## 📋 Các bước tiếp theo

### 1. Deploy Smart Contract

**Test trên local network (khuyến nghị để test):**
```bash
# Terminal 1: Chạy local blockchain
npm run node

# Terminal 2: Deploy contract
npm run deploy:local
```

**Deploy lên testnet:**

Trước tiên, tạo file `.env` trong root:
```env
PRIVATE_KEY=your_private_key_here
SEPOLIA_URL=https://sepolia.infura.io/v3/your_infura_key
```

Sau đó deploy:
```bash
npm run deploy:sepolia
# HOẶC
npm run deploy:mumbai
```

### 2. Cập nhật Contract Address trong Frontend

Sau khi deploy, copy địa chỉ contract và cập nhật vào `frontend/src/App.js`:
```javascript
const CONTRACT_ADDRESS = "0x..."; // Thay bằng địa chỉ contract vừa deploy
```

### 3. Cài đặt Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

### 4. Chạy Frontend

```bash
cd frontend
npm start
```

Mở http://localhost:3000 và kết nối MetaMask!

## 🔧 Scripts hữu ích

- `npm run compile` - Compile smart contract
- `npm run deploy:local` - Deploy lên local network
- `npm run deploy:sepolia` - Deploy lên Sepolia testnet
- `npm run deploy:mumbai` - Deploy lên Mumbai testnet
- `npm test` - Chạy tests
- `npm run node` - Chạy local Hardhat node
- `npm run copy-abi` - Copy ABI vào frontend (chạy sau khi compile)

## ⚠️ Lưu ý quan trọng

1. **MetaMask**: Phải cài extension và có testnet ETH
2. **Network**: Chọn đúng network trong MetaMask (Sepolia/Mumbai/Localhost)
3. **Contract Address**: Phải cập nhật đúng địa chỉ contract sau khi deploy
4. **Private Key**: KHÔNG commit file `.env` lên git!

## 🎯 Test Contract

```bash
# Test trên local
npm run node  # Terminal 1
npm run deploy:local  # Terminal 2

# Hoặc test với test suite
npm test
```

## 📝 Cấu trúc Project

```
P2P/
├── smart-contract/
│   ├── contracts/Marketplace.sol ✅
│   ├── scripts/deploy.js ✅
│   ├── test/Marketplace.test.js ✅
│   └── artifacts/ ✅ (generated)
├── frontend/
│   ├── src/
│   │   ├── App.js ✅
│   │   ├── contracts/Marketplace.json ✅ (ABI)
│   │   └── index.js ✅
│   └── package.json ✅
├── backend/ (tùy chọn)
├── hardhat.config.js ✅
└── package.json ✅
```

## 🎉 Sẵn sàng!

Project đã được setup đầy đủ. Chỉ cần:
1. Deploy contract
2. Cập nhật address
3. Chạy frontend
4. Kết nối MetaMask và bắt đầu test!

