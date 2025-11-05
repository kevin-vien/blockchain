import { useState, useEffect } from "react";
import { ethers } from "ethers";
import "./index.css";

// Import ABI và địa chỉ contract (sẽ được generate sau khi deploy)
// Sau khi compile contract, copy file này: smart-contract/artifacts/contracts/Marketplace.sol/Marketplace.json
// Vào thư mục: frontend/src/contracts/Marketplace.json
import MarketplaceABI from "./contracts/Marketplace.json";
const CONTRACT_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512".trim(); // Địa chỉ contract đã deploy

function App() {
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [provider, setProvider] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");

  // Kết nối MetaMask
  async function connectWallet() {
    if (typeof window.ethereum !== "undefined") {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setAccount(accounts[0]);

        const providerInstance = new ethers.BrowserProvider(window.ethereum);
        setProvider(providerInstance);
        
        // Kiểm tra network
        const network = await providerInstance.getNetwork();
        console.log("🌐 Network:", network);
        
        if (Number(network.chainId) !== 1337) {
          const switchNetwork = window.confirm(
            `⚠️ Bạn đang ở network Chain ID ${network.chainId}\n` +
            `Cần chuyển sang Hardhat Local (Chain ID: 1337)\n` +
            `Bạn có muốn thêm network Hardhat Local vào MetaMask không?`
          );
          
          if (switchNetwork) {
            try {
              await window.ethereum.request({
                method: "wallet_addEthereumChain",
                params: [{
                  chainId: "0x539", // 1337 in hex
                  chainName: "Hardhat Local",
                  nativeCurrency: {
                    name: "ETH",
                    symbol: "ETH",
                    decimals: 18
                  },
                  rpcUrls: ["http://127.0.0.1:8545"],
                  blockExplorerUrls: []
                }]
              });
              
              // Sau khi thêm, chuyển sang network đó
              await window.ethereum.request({
                method: "wallet_switchEthereumChain",
                params: [{ chainId: "0x539" }]
              });
              
              // Reload provider sau khi switch
              const newProvider = new ethers.BrowserProvider(window.ethereum);
              setProvider(newProvider);
              const newSigner = await newProvider.getSigner();
              const contractInstance = new ethers.Contract(
                CONTRACT_ADDRESS,
                MarketplaceABI.abi,
                newSigner
              );
              setContract(contractInstance);
              loadProducts(contractInstance);
              return;
            } catch (switchError) {
              console.error("Error switching network:", switchError);
              alert("Không thể chuyển network. Vui lòng chuyển thủ công trong MetaMask.");
            }
          }
        }
        
        const signer = await providerInstance.getSigner();
        const contractInstance = new ethers.Contract(
          CONTRACT_ADDRESS,
          MarketplaceABI.abi,
          signer
        );
        setContract(contractInstance);
        
        // Hiển thị balance
        const balance = await providerInstance.getBalance(accounts[0]);
        console.log("💰 Balance:", ethers.formatEther(balance), "ETH");
        
        loadProducts(contractInstance);
      } catch (error) {
        console.error("Error connecting wallet:", error);
        alert("Vui lòng cài đặt MetaMask!");
      }
    } else {
      alert("Vui lòng cài đặt MetaMask extension!");
    }
  }

  // Load tất cả sản phẩm
  async function loadProducts(contractInstance = contract) {
    if (!contractInstance) return;
    
    try {
      const count = await contractInstance.productCount();
      const productsList = [];
      
      for (let i = 1; i <= Number(count); i++) {
        const product = await contractInstance.products(i);
        productsList.push({
          id: i,
          name: product.name,
          price: ethers.formatEther(product.price),
          seller: product.seller,
          sold: product.sold,
        });
      }
      
      setProducts(productsList);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  }

  // Tạo sản phẩm mới
  async function createProduct(e) {
    e.preventDefault();
    if (!contract || !productName || !productPrice) {
      alert("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    try {
      setLoading(true);
      
      // Kiểm tra network
      const network = await provider.getNetwork();
      if (Number(network.chainId) !== 1337) {
        alert(`⚠️ Vui lòng chuyển sang network Hardhat Local (Chain ID: 1337)\nHiện tại: Chain ID ${network.chainId}`);
        setLoading(false);
        return;
      }
      
      // Kiểm tra balance
      const balance = await provider.getBalance(account);
      if (balance === 0n) {
        alert("⚠️ Ví của bạn không có ETH! Vui lòng import account từ Hardhat node.");
        setLoading(false);
        return;
      }
      
      const priceInWei = ethers.parseEther(productPrice);
      console.log("📝 Đang tạo sản phẩm:", { name: productName, price: productPrice, priceInWei: priceInWei.toString() });
      
      const tx = await contract.createProduct(productName, priceInWei);
      console.log("⏳ Transaction hash:", tx.hash);
      
      await tx.wait();
      console.log("✅ Transaction confirmed!");
      
      alert("Sản phẩm đã được tạo thành công! Đang tải lại...");
      setProductName("");
      setProductPrice("");
      await loadProducts();
    } catch (error) {
      console.error("❌ Error creating product:", error);
      
      let errorMessage = "Lỗi khi tạo sản phẩm: ";
      
      if (error.code === 4001) {
        errorMessage += "Bạn đã từ chối transaction trong MetaMask";
      } else if (error.code === -32603) {
        errorMessage += "Transaction bị revert. Kiểm tra console để biết chi tiết.";
      } else if (error.message) {
        errorMessage += error.message;
      } else {
        errorMessage += JSON.stringify(error);
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  // Mua sản phẩm
  async function purchaseProduct(productId, price) {
    if (!contract) {
      alert("Vui lòng kết nối ví trước!");
      return;
    }

    try {
      setLoading(true);
      const priceInWei = ethers.parseEther(price);
      const tx = await contract.purchaseProduct(productId, {
        value: priceInWei,
      });
      await tx.wait();
      
      alert("Mua hàng thành công! Đang tải lại...");
      await loadProducts();
    } catch (error) {
      console.error("Error purchasing product:", error);
      alert("Lỗi khi mua hàng: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  // Lắng nghe sự kiện từ contract
  useEffect(() => {
    if (contract && provider) {
      contract.on("ProductCreated", () => {
        loadProducts();
      });

      contract.on("ProductPurchased", () => {
        loadProducts();
      });

      return () => {
        contract.removeAllListeners();
      };
    }
  }, [contract, provider]);

  return (
    <div className="container">
      <h1>🛒 Decentralized Marketplace</h1>

      {!account ? (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <button onClick={connectWallet} style={{ fontSize: "18px", padding: "15px 30px" }}>
            Kết nối MetaMask
          </button>
        </div>
      ) : (
        <>
          <div className="account-info">
            <strong>Đã kết nối:</strong> {account.substring(0, 6)}...
            {account.substring(account.length - 4)}
          </div>

          {/* Form tạo sản phẩm */}
          <div style={{ background: "#f5f5f5", padding: "20px", borderRadius: "10px", marginBottom: "30px" }}>
            <h2 style={{ marginBottom: "15px" }}>📦 Tạo sản phẩm mới</h2>
            <form onSubmit={createProduct}>
              <div className="form-group">
                <label>Tên sản phẩm:</label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="VD: NFT Art #1"
                  required
                />
              </div>
              <div className="form-group">
                <label>Giá (ETH):</label>
                <input
                  type="text"
                  value={productPrice}
                  onChange={(e) => setProductPrice(e.target.value)}
                  placeholder="VD: 0.01"
                  required
                />
              </div>
              <button type="submit" disabled={loading}>
                {loading ? "Đang xử lý..." : "Tạo sản phẩm"}
              </button>
            </form>
          </div>

          {/* Danh sách sản phẩm */}
          <h2 style={{ marginBottom: "20px" }}>🛍️ Sản phẩm đang bán</h2>
          {products.length === 0 ? (
            <p style={{ textAlign: "center", color: "#666", padding: "40px" }}>
              Chưa có sản phẩm nào. Hãy tạo sản phẩm đầu tiên!
            </p>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <div
                  key={product.id}
                  className={`product-card ${product.sold ? "sold" : ""}`}
                >
                  <div className="product-name">{product.name}</div>
                  <div className="product-price">{product.price} ETH</div>
                  <div style={{ fontSize: "0.9em", color: "#666", marginBottom: "10px" }}>
                    Người bán: {product.seller.substring(0, 6)}...
                    {product.seller.substring(product.seller.length - 4)}
                  </div>
                  {product.sold ? (
                    <div className="sold-badge">Đã bán</div>
                  ) : (
                    <button
                      onClick={() => purchaseProduct(product.id, product.price)}
                      disabled={loading || product.seller.toLowerCase() === account.toLowerCase()}
                      style={{ width: "100%", marginTop: "10px" }}
                    >
                      {product.seller.toLowerCase() === account.toLowerCase()
                        ? "Sản phẩm của bạn"
                        : "Mua ngay"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
