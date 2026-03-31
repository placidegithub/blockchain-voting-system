# MetaMask Setup Guide for Blockchain Voting System

## 🔴 ERROR: "call revert exception" or "isAdmin" 

This means MetaMask is connected to the **WRONG NETWORK**!

---

## ✅ Solution: Configure MetaMask for Hardhat Local Network

### Step 1: Add Hardhat Network

1. Open MetaMask extension
2. Click the **network dropdown** (top center, says "Ethereum Mainnet" or similar)
3. Click **"Add Network"**
4. Click **"Add a network manually"**
5. Enter these exact details:

```
Network Name:     Hardhat Local
RPC URL:          http://localhost:8545
Chain ID:         31337
Currency Symbol:  ETH
Block Explorer:   (leave empty)
```

6. Click **"Save"**

---

### Step 2: Import Admin Account

The contract was deployed by Account #0, which is the admin.

1. In MetaMask, click the **account icon** (circle in top right)
2. Click **"Import Account"**
3. Select **"Private Key"**
4. Paste this exact private key:

```
0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```

5. Click **"Import"**

You should see:
- Address: `0xf39F...2266`
- Balance: **10,000 ETH**

---

### Step 3: Switch to Hardhat Network

1. Click the **network dropdown** again
2. Select **"Hardhat Local"**
3. Make sure your imported account is selected

---

### Step 4: Access the DApp

1. Open browser
2. Go to: `http://localhost:8000`
3. Click **"Connect Wallet"**
4. MetaMask should popup - click **"Connect"**
5. You should see:
   - "Admin Panel" button appears
   - Wallet address shows in header
   - "Connected" status

---

## 🎯 Quick Checklist

| Check | Status |
|-------|--------|
| Hardhat node running? | Terminal 2 should show "Started HTTP and WebSocket JSON-RPC server" |
| Python server running? | Terminal 1 should show "Serving HTTP on :: port 8000" |
| MetaMask on Hardhat Local? | Network dropdown should show "Hardhat Local" |
| Imported admin account? | Account should show 10,000 ETH |
| Using correct contract address? | `0x5FbDB2315678afecb367f032d93F642f64180aa3` |

---

## 🚨 Common Errors

### "call revert exception"
**Cause**: MetaMask on wrong network (Ethereum mainnet/testnet)  
**Fix**: Switch to "Hardhat Local" network

### "Please install MetaMask"
**Cause**: MetaMask not installed or not detected  
**Fix**: Install MetaMask extension from metamask.io

### "Failed to connect wallet"
**Cause**: Ethers.js not loading or MetaMask locked  
**Fix**: Unlock MetaMask, refresh page

### "No elections available"
**Cause**: Contract not deployed or wrong contract address  
**Fix**: Check Terminal 2 for deployment success

---

## 📋 Contract Information

```
Contract Address: 0x5FbDB2315678afecb367f032d93F642f64180aa3
Network:          Hardhat Local (localhost:8545)
Chain ID:         31337
Admin Account:    0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Admin Balance:    10,000 ETH
```

---

## 🎉 Success Indicators

When correctly configured, you will see:
1. ✅ "Connect Wallet" changes to "Connected"
2. ✅ Wallet address displayed in header
3. ✅ "Admin Panel" button visible
4. ✅ "Available Elections" section ready
5. ✅ Can create elections and add candidates

---

## 🆘 Still Not Working?

1. **Refresh the page** (F5)
2. **Restart servers**:
   ```bash
   # Stop both terminals (Ctrl+C)
   # Then restart:
   cd blockchain-voting-system && npx hardhat node
   cd blockchain-voting-system/frontend && python -m http.server 8000
   ```
3. **Clear browser cache** (Ctrl+Shift+R)
4. **Re-import account** with private key
5. **Check MetaMask is unlocked**

---

## 📞 Support

All servers running on:
- Blockchain: http://localhost:8545
- Frontend: http://localhost:8000

Contract deployed at: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
