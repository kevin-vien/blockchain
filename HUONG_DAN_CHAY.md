# 🚀 HƯỚNG DẪN CHẠY DỰ ÁN

## 📋 Bước 1: Cài đặt Dependencies

### Cài đặt Smart Contract dependencies (Root folder):
```bash
npm install --legacy-peer-deps
```

**Lưu ý:** Nếu gặp lỗi ERESOLVE về chai version, dùng flag `--legacy-peer-deps` hoặc đã được fix trong package.json.

### Cài đặt Frontend dependencies:
```bash
cd frontend
npm install
cd ..
```

### Cài đặt Backend dependencies (tùy chọn):
```bash
cd backend
npm install
cd ..
```

---

## 📝 Bước 2: Cấu hình môi trường

Tạo file `.env` trong thư mục gốc (root) của project:

```env
PRIVATE_KEY=your_private_key_here_without_0x
SEPOLIA_URL=https://sepolia.infura.io/v3/your_infura_key
MUMBAI_URL=https://rpc-mumbai.maticvigil.com
```

**Lưu ý:** 
- Private key không cần có prefix `0x`
- Có thể lấy Sepolia testnet ETH từ faucet: https://sepoliafaucet.com/

---

## 🔨 Bước 3: Compile Smart Contract

```bash
npm run compile
```

Kiểm tra xem đã compile thành công:
```bash
✅ Compiled 1 Solidity file successfully
```

---

## 🌐 Bước 4: Deploy Smart Contract

### Cách 1: Deploy lên Local Network (Khuyến nghị để test)

**Terminal 1 - Chạy Hardhat node:**
```bash
npm run node
```

Giữ terminal này chạy, mở **Terminal 2** và deploy:
```bash
npm run deploy:local
```

Sau khi deploy, bạn sẽ thấy:
```
Marketplace deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

**Copy địa chỉ contract này!**

### Cách 2: Deploy lên Sepolia Testnet

```bash
npm run deploy:sepolia
```

**Lưu ý:** Cần có:
- Testnet ETH trong ví
- File `.env` đã cấu hình đúng
- Private key của ví có Sepolia ETH

### Cách 3: Deploy lên Mumbai Testnet (Polygon)

```bash
npm run deploy:mumbai
```

---

## 🔧 Bước 5: Cập nhật Contract Address trong Frontend

Mở file `frontend/src/App.js` và tìm dòng:
```javascript
const CONTRACT_ADDRESS = "0xYOUR_CONTRACT_ADDRESS";
```

Thay thế bằng địa chỉ contract vừa deploy:
```javascript
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Địa chỉ của bạn
```

---

## 🎨 Bước 6: Chạy Frontend

```bash
cd frontend
npm start
```

Frontend sẽ tự động mở tại: **http://localhost:3000**

---

## 🖥️ Bước 7: Kết nối MetaMask

### Nếu deploy Local Network:

1. Mở MetaMask
2. Vào Settings → Networks → Add Network
3. Thêm network mới:
   - **Network Name:** Hardhat Local
   - **RPC URL:** http://127.0.0.1:8545
   - **Chain ID:** 1337
   - **Currency Symbol:** ETH
4. Import account từ Hardhat node (sử dụng private key từ terminal `npm run node`)

### Nếu deploy Testnet:

1. Đảm bảo MetaMask đã kết nối đúng network (Sepolia hoặc Mumbai)
2. Đảm bảo ví có testnet ETH

---

## ✅ Bước 8: Sử dụng ứng dụng

1. Trên trang web, click **"Kết nối MetaMask"**
2. Chọn account và confirm trong MetaMask
3. Tạo sản phẩm mới:
   - Nhập tên sản phẩm
   - Nhập giá (ETH)
   - Click "Tạo sản phẩm"
   - Confirm transaction trong MetaMask
4. Mua sản phẩm:
   - Click "Mua ngay" trên sản phẩm
   - Confirm transaction
   - ETH sẽ được chuyển từ người mua sang người bán

---

## 🧪 Test Smart Contract (Tùy chọn)

Chạy test suite:
```bash
npm test
```

---

## 📊 Cấu trúc Commands

| Command | Mô tả |
|---------|-------|
| `npm run compile` | Compile smart contract |
| `npm run deploy:local` | Deploy lên local network |
| `npm run deploy:sepolia` | Deploy lên Sepolia testnet |
| `npm run deploy:mumbai` | Deploy lên Mumbai testnet |
| `npm test` | Chạy test suite |
| `npm run node` | Chạy Hardhat local node |
| `npm run copy-abi` | Copy ABI vào frontend |

---

## ❗ Xử lý lỗi thường gặp

### Lỗi: "Cannot find module"
```bash
# Xóa node_modules và cài lại
rm -rf node_modules package-lock.json
npm install
```

### Lỗi: "MetaMask not detected"
- Đảm bảo đã cài MetaMask extension
- Refresh trang web

### Lỗi: "Insufficient funds"
- Cần có testnet ETH trong ví
- Hoặc import account từ Hardhat node (nếu test local)

### Lỗi: "Network mismatch"
- Kiểm tra network trong MetaMask phải khớp với network đã deploy
- Local: Chain ID 1337
- Sepolia: Chain ID 11155111
- Mumbai: Chain ID 80001

---

## 🎯 Checklist trước khi chạy

- [ ] Đã cài đặt Node.js (>= 16.x)
- [ ] Đã cài đặt MetaMask extension
- [ ] Đã cài đặt tất cả dependencies
- [ ] Đã tạo file `.env` với PRIVATE_KEY và SEPOLIA_URL
- [ ] Đã compile smart contract thành công
- [ ] Đã deploy contract và copy địa chỉ
- [ ] Đã cập nhật CONTRACT_ADDRESS trong App.js
- [ ] MetaMask đã kết nối đúng network
- [ ] Ví có testnet ETH (hoặc import account từ Hardhat node)

---

## 🎉 Hoàn thành!

Bây giờ bạn đã sẵn sàng sử dụng Decentralized Marketplace!

Nếu gặp vấn đề, kiểm tra:
1. Console trong browser (F12)
2. Terminal logs
3. MetaMask transaction history

**Chúc bạn thành công!
<!-- =========================================CacsBuowcs========================= -->
Bước 1. Chạy Hardhat node

Mở terminal mới, trong thư mục project:

npx hardhat node


Nó sẽ chạy local blockchain tại:
📍 http://127.0.0.1:8545

Giữ terminal này mở suốt (đừng tắt).

Bước 2. Deploy contract vào node đang chạy

Mở terminal thứ hai, chạy:

npx hardhat run --network localhost scripts/deploy.js


Sau đó terminal sẽ in ra dòng như:

Marketplace deployed to: 0x1234abcd56Ef...789


Copy địa chỉ đó.

Bước 3. Cập nhật lại frontend

Mở file App.js và thay:

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3".trim();


👉 bằng địa chỉ mới:

const CONTRACT_ADDRESS = "0x1234abcd56Ef...789";


Lưu file, rồi chạy lại frontend:

npm start

Bước 4. Kết nối MetaMask đúng mạng

MetaMask phải ở đúng network Hardhat local:

Mục	Giá trị
Network Name	Hardhat Local
RPC URL	http://127.0.0.1:8545

Chain ID	1337
Symbol	ETH

Sau đó import 1 account từ terminal npx hardhat node (nó in ra danh sách 20 account + private key).
➡️ Copy 1 private key và import vào MetaMask.
Đảm bảo ví đó có ~10,000 ETH (testnet).

Bước 5. Tạo sản phẩm

Trên web:

Nhấn “Kết nối MetaMask”

Nhập tên + giá (VD: "Laptop", 0.01)

Xác nhận giao dịch trong MetaMask.

Khi transaction xong:

Hàm ProductCreated trong contract sẽ được emit.

React useEffect lắng nghe → gọi lại loadProducts().

Giao diện tự cập nhật sản phẩm mới.