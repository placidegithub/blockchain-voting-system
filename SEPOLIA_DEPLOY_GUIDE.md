# Deploy to Sepolia Testnet - Step by Step Guide

## 📋 Prerequisites
- MetaMask with Sepolia ETH (get from https://sepoliafaucet.com/)
- Infura or Alchemy account (free)

## Step 1: Create .env File

Create a file named `.env` in the `blockchain-voting-system` folder:

```bash
cd blockchain-voting-system
copy .env.example .env
```

Edit `.env` with your values:
```env
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
PRIVATE_KEY=your_wallet_private_key_without_0x
```

## Step 2: Get Your Private Key from MetaMask

1. Open MetaMask
2. Click the 3 dots menu next to your account
3. Click "Account Details"
4. Click "Export Private Key"
5. Enter your password
6. Copy the private key (without 0x prefix)

## Step 3: Deploy Contract

```bash
cd blockchain-voting-system
npx hardhat run scripts/deploy.js --network sepolia
```

## Step 4: Update Frontend

After deployment, you'll see:
```
Contract Address: 0x...
```

Copy this address and update `frontend/index.html`:
```javascript
const CONTRACT_ADDRESS = "0x...your_sepolia_address...";
```

## Step 5: Access Your DApp

1. Open http://localhost:8000
2. MetaMask will auto-detect Sepolia network
3. Click "Connect Wallet"
4. You're ready!

## 📍 Contract on Sepolia

Your contract will be visible at:
https://sepolia.etherscan.io/address/YOUR_CONTRACT_ADDRESS

## 🎯 Benefits of Sepolia
- ✅ Accessible from anywhere
- ✅ Real blockchain (testnet)
- ✅ No local setup needed
- ✅ Can share with others
