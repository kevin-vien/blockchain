// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Marketplace {
    struct Product {
        uint256 id;
        address payable seller;
        string name;
        uint256 price;
        bool sold;
    }

    uint256 public productCount = 0;
    mapping(uint256 => Product) public products;

    event ProductCreated(uint256 id, address seller, string name, uint256 price);
    event ProductPurchased(uint256 id, address buyer, uint256 price);

    function createProduct(string memory _name, uint256 _price) public {
        require(_price > 0, "Price must be greater than zero");
        productCount++;
        products[productCount] = Product({
            id: productCount,
            seller: payable(msg.sender),
            name: _name,
            price: _price,
            sold: false
        });
        emit ProductCreated(productCount, msg.sender, _name, _price);
    }

    function purchaseProduct(uint256 _id) public payable {
        Product storage product = products[_id];
        require(product.id > 0 && product.id <= productCount, "Invalid product");
        require(msg.value == product.price, "Incorrect price");
        require(!product.sold, "Already sold");

        product.seller.transfer(msg.value);
        product.sold = true;
        emit ProductPurchased(_id, msg.sender, msg.value);
    }
}


