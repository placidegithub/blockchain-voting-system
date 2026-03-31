# 🗳️ Blockchain Voting System - User Guide

A step-by-step guide for voters and administrators to use the Blockchain Voting System.

## 📖 Table of Contents

- [For Voters](#for-voters)
  - [Setting Up Your Wallet](#setting-up-your-wallet)
  - [Connecting to the Voting System](#connecting-to-the-voting-system)
  - [How to Vote](#how-to-vote)
  - [Verifying Your Vote](#verifying-your-vote)
  - [Understanding Transaction Status](#understanding-transaction-status)
- [For Administrators](#for-administrators)
  - [Admin Panel Overview](#admin-panel-overview)
  - [Creating an Election](#creating-an-election)
  - [Adding Candidates](#adding-candidates)
  - [Registering Voters](#registering-voters)
  - [Closing an Election](#closing-an-election)
- [Troubleshooting](#troubleshooting)
- [Frequently Asked Questions](#frequently-asked-questions)

---

## For Voters

### Setting Up Your Wallet

#### Step 1: Install MetaMask

MetaMask is a cryptocurrency wallet that serves as your gateway to blockchain applications.

1. **Download MetaMask**
   - Visit [metamask.io](https://metamask.io)
   - Click "Download"
   - Choose your browser (Chrome, Firefox, Brave, or Edge)

2. **Install the Extension**
   - Click "Install MetaMask for [Your Browser]"
   - Add the extension to your browser
   - Click "Get Started"

3. **Create a New Wallet**
   - Click "Create a Wallet"
   - Create a strong password (at least 8 characters)
   - Confirm your password
   - Watch the backup video (optional but recommended)

4. **Secure Your Recovery Phrase**
   ⚠️ **CRITICAL**: Your recovery phrase is the ONLY way to recover your wallet if you lose access.
   
   - Click "Next" when ready to reveal seed phrase
   - Write down ALL 12 words in EXACT order
   - Store them in a SECURE location (not on your computer)
   - Do NOT share these words with ANYONE
   - Click each word in order to confirm
   - Click "Complete"

5. **Your Wallet is Ready!**
   - You now have a unique Ethereum wallet address
   - The address looks like: `0x1234...5678`

#### Step 2: Get Test ETH (For Testnet)

If using a test network, you'll need free test ETH:

1. **Open MetaMask**
   - Click the MetaMask icon in your browser
   - Make sure you're on a test network (e.g., Sepolia)

2. **Get Test ETH**
   - Go to a testnet faucet:
     - [Sepolia Faucet](https://sepoliafaucet.com/)
     - [Alchemy Faucet](https://www.alchemy.com/faucet)
   - Paste your wallet address
   - Complete any verification
   - Wait for ETH to arrive (usually within 1 minute)

#### Step 3: Switch Networks

To use the voting system:

1. **Open MetaMask**
2. **Click the network selector** (top center)
3. **Choose your network**:
   - **Ethereum Mainnet**: Real voting (requires real ETH)
   - **Sepolia Testnet**: Testing (free test ETH)
4. **Network is ready!**

---

### Connecting to the Voting System

#### Step 1: Open the Application

1. **Navigate to the voting system URL**
   ```
   https://your-voting-system-url.com
   ```

2. **You'll see the main page with the header**
   ```
   ┌──────────────────────────────────────────────┐
   │ 🗳️ Blockchain Voting          [Connect Wallet] │
   └──────────────────────────────────────────────┘
   ```

#### Step 2: Connect Your Wallet

1. **Click "Connect Wallet" button**
   ```
   ┌──────────────────────────────────────────────┐
   │ 🗳️ Blockchain Voting                         │
   │                                    🔗 Connect │
   └──────────────────────────────────────────────┘
   ```

2. **MetaMask Will Open**
   ```
   ┌──────────────────────────────────────────────┐
   │ MetaMask Connection Request                  │
   │                                              │
   │ The site wants to connect to MetaMask        │
   │                                              │
   │ [Your Wallet Address]                        │
   │                                              │
   │Permissions:                                  │
   │ ✓ View your wallet address                   │
   │                                              │
   │                    [Cancel]  [Connect]       │
   └──────────────────────────────────────────────┘
   ```

3. **Click "Connect"**
   - MetaMask may ask you to select accounts
   - Click "Next" then "Connect"

4. **Connection Confirmed!**
   ```
   ┌──────────────────────────────────────────────┐
   │ 🗳️ Blockchain Voting                         │
   │                        Ethereum • 0x1234... ✓│
   └──────────────────────────────────────────────┘
   ```

#### What You'll See After Connecting

- ✅ Your wallet address (truncated)
- ✅ Network status indicator
- ✅ List of available elections

---

### How to Vote

#### Step 1: Select an Election

1. **View Available Elections**
   ```
   ┌──────────────────────────────────────────────┐
   │ 📋 Available Elections                       │
   │                                              │
   │ ┌──────────────────────────────────────────┐ │
   │ │ 2024 Presidential Election               │ │
   │ │ Vote for your preferred candidate        │ │
   │ │                                          │ │
   │ │ [Active] [5 Candidates] [1,234 Votes]   │ │
   │ │ ⏰ 2h 30m remaining                       │ │
   │ │                                          │ │
   │ │         [View Election]                   │ │
   │ └──────────────────────────────────────────┘ │
   │                                              │
   │ ┌──────────────────────────────────────────┐ │
   │ │ Board Member Election 2024              │ │
   │ │ [Closed] [3 Candidates] [500 Votes]     │ │
   │ │                                          │ │
   │ │         [View Election]                  │ │
   │ └──────────────────────────────────────────┘ │
   └──────────────────────────────────────────────┘
   ```

2. **Click "View Election"** on an active election

#### Step 2: Check Your Status

```
┌──────────────────────────────────────────────┐
│ 📝 Your Registration Status                  │
│                                              │
│ ✓ You are registered to vote in this        │
│   election                                    │
└──────────────────────────────────────────────┘
```

⚠️ **Important**: If you see "NOT registered", contact your election administrator.

#### Step 3: Select Your Candidate

1. **View Candidates**
   ```
   Select Your Candidate
   
   ○ John Smith (Democratic Party) - 45 votes
   ○ Jane Doe (Republican Party) - 38 votes
   ○ Bob Johnson (Independent) - 22 votes
   ```

2. **Click on Your Choice**
   - Your selection will be highlighted
   - A radio button will be filled

3. **Click "Cast Your Vote"**
   ```
   ┌──────────────────────────────────────────────┐
   │                 [Cast Your Vote]              │
   └──────────────────────────────────────────────┘
   ```

#### Step 4: Confirm in MetaMask

1. **MetaMask Transaction Window Opens**
   ```
   ┌──────────────────────────────────────────────┐
   │ ⚠️ Transaction Confirmation                  │
   │                                              │
   │ Estimate Gas: ~0.0005 ETH ($0.50)            │
   │                                              │
   │ This site wants to:                          │
   │ • Submit a transaction to the blockchain    │
   │ • Cast your vote for: John Smith            │
   │                                              │
   │                       [Cancel]  [Confirm]   │
   └──────────────────────────────────────────────┘
   ```

2. **Review the Details**
   - Check the estimated gas fee
   - Verify you're voting for the correct candidate

3. **Click "Confirm"**
   - ⚠️ This action is irreversible!

#### Step 5: Wait for Confirmation

```
⏳ Confirming your vote...
   This may take up to 15 seconds
```

#### Step 6: Vote Confirmed! 🎉

```
┌──────────────────────────────────────────────┐
│ ✓ Vote Successfully Recorded                 │
│                                              │
│ Transaction Hash:                            │
│ 0x1234...5678                                │
│                                              │
│ Candidate Voted: John Smith                  │
│ Block Number: 12345678                       │
│ Timestamp: March 31, 2026, 10:30 AM         │
│                                              │
│ 📌 Your vote has been recorded on the         │
│ blockchain. You can verify this on Etherscan.│
└──────────────────────────────────────────────┘
```

---

### Verifying Your Vote

#### Method 1: In the Application

1. **Return to the election**
   - Click "Back to Elections"
   - Select the same election

2. **Check your status**
   ```
   ✓ You have already voted in this election
   ```

#### Method 2: On Etherscan

1. **Copy your transaction hash**
   ```
   0x1234567890abcdef1234567890abcdef12345678
   ```

2. **Go to Etherscan**
   - Open [etherscan.io](https://etherscan.io) (mainnet)
   - Or [sepolia.etherscan.io](https://sepolia.etherscan.io) (testnet)

3. **Search for your transaction**
   - Paste the transaction hash
   - Press Enter

4. **Verify the details**
   - Status: ✅ Success
   - To: [Contract Address]
   - Method: castVote
   - Your candidate should be listed

#### Understanding Transaction Status

| Status | Meaning | Action |
|--------|---------|--------|
| ⏳ Pending | Transaction submitted | Wait for confirmation |
| ✅ Success | Vote recorded | Your vote is confirmed |
| ❌ Failed | Transaction failed | Retry or contact support |

---

## For Administrators

### Admin Panel Overview

Access the admin panel to manage elections, candidates, and voters.

```
⚙️ Admin Panel

┌──────────────────────────────────────────────┐
│ [Admin Panel]                                │
└──────────────────────────────────────────────┘

Admin Features:
├── Create New Election
├── Add Candidate
├── Register Voters
└── Close Election
```

---

### Creating an Election

#### Step 1: Navigate to Admin Panel

1. **Click "Admin Panel"** button in the header
   ```
   [Admin Panel]
   ```

2. **You'll see the admin interface**
   ```
   ⚙️ Admin Panel
   
   Create New Election
   ├── Election Name: [________________]
   ├── Description:   [________________]
   ├── Duration:      [________] seconds
   └── [Create Election]
   ```

#### Step 2: Fill in Election Details

1. **Election Name** (required)
   - Example: "2024 Presidential Election"
   - Max: 100 characters

2. **Description** (required)
   - Example: "Vote for your preferred presidential candidate"
   - Max: 500 characters

3. **Duration** (required)
   - Time in seconds
   - Examples:
     ```
     3600 = 1 hour
     86400 = 1 day
     604800 = 1 week
     ```

#### Step 3: Create the Election

1. **Click "Create Election"**
   ```
   [Create Election]
   ```

2. **MetaMask Opens**
   ```
   ⚠️ Transaction Confirmation
   
   Create New Election
   Est. Gas: ~0.001 ETH
   
   [Cancel] [Confirm]
   ```

3. **Click "Confirm"**

4. **Wait for confirmation** (12-15 seconds)

5. **Election Created! ✅**
   ```
   ✓ Election created successfully!
   Election ID: 1
   ```

#### What Happens Next

- Election is created with unique ID
- Election is automatically active
- Voters can now be registered
- Candidates can be added

---

### Adding Candidates

#### Step 1: Navigate to Add Candidate Section

```
Add Candidate

Election ID:      [1________]
Candidate Name:   [__________]
Party/Organization:[__________]

[Add Candidate]
```

#### Step 2: Enter Candidate Details

1. **Election ID**
   - The ID of the election you created
   - Example: `1` for first election

2. **Candidate Name**
   - Full name of the candidate
   - Example: "John Smith"

3. **Party/Organization**
   - Political party or organization
   - Example: "Democratic Party" or "Independent"

#### Step 3: Add the Candidate

1. **Click "Add Candidate"**

2. **Confirm in MetaMask**

3. **Candidate Added! ✅**
   ```
   ✓ Candidate added successfully!
   Candidate ID: 1
   ```

#### Adding Multiple Candidates

Repeat the process for each candidate:
```
Election ID: 1
Candidate: Jane Doe
Party: Republican Party
→ Add Candidate

Election ID: 1
Candidate: Bob Johnson
Party: Independent
→ Add Candidate
```

---

### Registering Voters

#### Option 1: Register Individual Voter

```
Register Voters

Election ID:  [1________]
Voter Address:[0x........]

[Register Voter]
```

1. **Enter Election ID** (the election for voter registration)

2. **Enter Voter Address**
   - Must be a valid Ethereum address
   - Example: `0x1234567890123456789012345678901234567890`

3. **Click "Register Voter"**

4. **Confirm in MetaMask**

5. **Voter Registered! ✅**

#### Option 2: Batch Registration

For registering multiple voters:

1. **Prepare a list of addresses**
   ```
   0x1234567890123456789012345678901234567890
   0x2345678901234567890123456789012345678901
   0x3456789012345678901234567890123456789012
   ```

2. **Use the batch function in smart contract**
   ```javascript
   await contract.registerVotersBatch(electionId, voterAddresses);
   ```

3. **Gas savings**: Up to 90% gas savings vs individual registration

#### Registering Voters Best Practices

1. **Verify addresses first**
   - Double-check Ethereum addresses
   - Incorrect addresses cannot be recovered

2. **Batch when possible**
   - More gas-efficient
   - Faster registration

3. **Communicate with voters**
   - Let voters know they're registered
   - Provide clear voting instructions

---

### Closing an Election

#### When to Close

- Election time limit reached
- All registered voters have voted
- Emergency situation requiring immediate closure

#### How to Close

1. **Navigate to Close Election Section**
   ```
   Close Election
   
   Election ID: [1________]
   
   [Close Election]
   ```

2. **Enter the Election ID**

3. **Click "Close Election"**

4. **Confirm in MetaMask**

5. **Election Closed! ✅**
   ```
   ✓ Election closed successfully!
   Total Votes: 1,234
   ```

#### After Closing

- Voters can no longer cast votes
- Results are finalized
- Winners can be determined
- Audit can be performed

---

## Troubleshooting

### Common Issues and Solutions

#### Issue: "You are NOT registered to vote"

**Cause**: Your wallet address hasn't been registered

**Solution**:
1. Contact your election administrator
2. Provide your wallet address
3. Administrator will register you

#### Issue: "You have already voted"

**Cause**: You previously cast a vote in this election

**Solution**:
- This is intentional security
- One person can only vote once
- Contact admin if you believe this is an error

#### Issue: "Election is not active"

**Cause**: Election hasn't started or has ended

**Solution**:
- Wait for election to start
- Check if election has closed
- Contact admin for timing

#### Issue: MetaMask Transaction Stuck

**Solution**:
1. **Option A**: Wait for timeout (usually 5 minutes)
2. **Option B**: Speed up in MetaMask
   - Click pending transaction
   - Click "Speed Up"
   - Increase gas price
3. **Option C**: Cancel transaction
   - Click pending transaction
   - Click "Cancel"

#### Issue: "Transaction Underpriced"

**Solution**:
1. Wait for lower network congestion
2. Increase gas price in MetaMask
3. Try again later

#### Issue: Wrong Network

**Solution**:
1. Open MetaMask
2. Click network selector
3. Choose correct network
4. Refresh the page

---

## Frequently Asked Questions

### General Questions

**Q: Is my vote anonymous?**
A: Yes! Individual votes are not traceable to specific wallet addresses. Only the vote count per candidate is visible.

**Q: Can I change my vote after casting?**
A: No. Votes are immutable once recorded. This ensures vote integrity.

**Q: What happens if MetaMask closes during voting?**
A: Check the blockchain - if transaction shows "Success", your vote was recorded. If pending, wait or retry.

**Q: Can I vote from my phone?**
A: Yes! The system is mobile-responsive. Use MetaMask mobile app with browser access.

**Q: What networks are supported?**
A: Ethereum Mainnet, Polygon, and testnets (Sepolia, Goerli).

### Technical Questions

**Q: How long does a vote take to confirm?**
A: Typically 12-15 seconds (one Ethereum block).

**Q: How much does voting cost?**
A: Gas fees are usually $0.10-$1.00 depending on network congestion.

**Q: What if I lose my wallet?**
A: Unfortunately, votes tied to that wallet cannot be recovered. Always backup your seed phrase.

**Q: Can the admin see who I voted for?**
A: No. Only aggregate vote counts are visible. Individual votes are private.

### Administrator Questions

**Q: Can I extend election time?**
A: Yes, using the `reopenElection` function.

**Q: Can I remove a candidate?**
A: No. Once added, candidates cannot be removed. This ensures fairness.

**Q: What if there's a tie?**
A: The first candidate added wins (by vote count order).

**Q: Can I export election results?**
A: Yes, using `getResults()` and `getWinner()` functions.

---

## 🎯 Quick Reference

### MetaMask Setup
1. Install from metamask.io
2. Create wallet
3. Save 12-word recovery phrase
4. Get test ETH from faucet

### Voting Steps
1. Connect wallet
2. View elections
3. Select candidate
4. Confirm in MetaMask
5. Wait for confirmation
6. Verify on Etherscan

### Admin Functions
- Create Election: 100,000 gas
- Add Candidate: 80,000 gas
- Register Voter: 50,000 gas
- Cast Vote: 60,000 gas
- Close Election: 30,000 gas

### Networks
- Mainnet: real ETH
- Sepolia: test ETH
- Polygon: lower fees

---

## 📞 Need Help?

- **Documentation**: [GitHub Wiki](link)
- **Issues**: [GitHub Issues](link)
- **Email**: support@example.com
- **Discord**: [Community Server](link)

---

**Thank you for using the Blockchain Voting System! 🗳️**
