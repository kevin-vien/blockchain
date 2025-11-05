const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Marketplace", function () {
  let marketplace;
  let owner;
  let buyer;
  let seller;

  beforeEach(async function () {
    [owner, seller, buyer] = await ethers.getSigners();

    const Marketplace = await ethers.getContractFactory("Marketplace");
    marketplace = await Marketplace.deploy();
    await marketplace.waitForDeployment();
  });

  it("Should create a product", async function () {
    const tx = await marketplace
      .connect(seller)
      .createProduct("Test Product", ethers.parseEther("0.1"));
    await tx.wait();

    const product = await marketplace.products(1);
    expect(product.name).to.equal("Test Product");
    expect(product.price).to.equal(ethers.parseEther("0.1"));
    expect(product.seller).to.equal(seller.address);
    expect(product.sold).to.be.false;
  });

  it("Should purchase a product", async function () {
    // Create product
    await marketplace
      .connect(seller)
      .createProduct("Test Product", ethers.parseEther("0.1"));

    // Purchase product
    const tx = await marketplace
      .connect(buyer)
      .purchaseProduct(1, { value: ethers.parseEther("0.1") });
    await tx.wait();

    const product = await marketplace.products(1);
    expect(product.sold).to.be.true;
  });

  it("Should not allow purchase with wrong price", async function () {
    await marketplace
      .connect(seller)
      .createProduct("Test Product", ethers.parseEther("0.1"));

    await expect(
      marketplace
        .connect(buyer)
        .purchaseProduct(1, { value: ethers.parseEther("0.05") })
    ).to.be.revertedWith("Incorrect price");
  });
});
