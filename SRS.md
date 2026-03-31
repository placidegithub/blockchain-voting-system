# Blockchain Voting System - SRS Document

## Section 1: System Requirements Identification

### 1. Use Case
**Project Statement:** A decentralized blockchain-based voting system that enables secure, transparent, and tamper-proof elections where voters can cast their ballots remotely while ensuring voter anonymity and real-time result verification.

### 2. Stakeholder Analysis

| Stakeholder | Role | Description |
|-------------|------|-------------|
| **Voters** | End Users | Citizens eligible to vote in elections; need simple interface to cast votes securely |
| **Election Administrators** | Operators | Officials who create/manage elections, add candidates, and monitor voting process |
| **Election Auditors** | Observers | Independent parties who verify election integrity and validate vote counts |
| **Blockchain Network** | Infrastructure | Nodes that validate and record all voting transactions |

### 3. Platform & Consensus Selection

**Platform:** Ethereum (or Polygon for lower fees)

**Consensus Mechanism:** Proof of Stake (PoS)

**Rationale:**
- **Smart Contract Support:** Ethereum provides mature Solidity support for implementing voting logic
- **Eco-Friendly:** PoS consumes 99.95% less energy than Proof of Work
- **Security:** Ethereum's network has proven security with billions of dollars secured
- **Decentralization:** Wide distribution of validators ensures no single point of failure
- **Transparency:** All transactions are publicly verifiable on-chain

### 4. Requirements Translation

#### Functional Requirements

| ID | Requirement | Description |
|----|-------------|-------------|
| FR-01 | Voter Registration | System must allow authorized voters to register with their wallet address |
| FR-02 | Election Creation | Administrators must be able to create new elections with start/end times |
| FR-03 | Candidate Management | Administrators must be able to add/remove candidates to elections |
| FR-04 | Vote Casting | Registered voters must be able to cast one vote per election |
| FR-05 | Vote Anonymity | Individual votes must not be traceable to specific voters |
| FR-06 | Real-time Results | System must display live vote counts during election period |
| FR-07 | Election Closure | System must automatically close voting when election ends |
| FR-08 | Vote Verification | Voters must be able to verify their vote was recorded |

#### Non-Functional Requirements

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-01 | Transaction Confirmation | Votes must be confirmed in < 15 seconds |
| NFR-02 | Scalability | System must handle 1,000+ concurrent voters |
| NFR-03 | Data Integrity | Vote records must be immutable once confirmed |
| NFR-04 | Availability | System must be available 99.9% during election periods |
| NFR-05 | User Accessibility | Interface must be usable by non-technical users |
| NFR-06 | Gas Efficiency | Minimize transaction costs for voters |

---

## Section 2: System Architecture Design

### 1. System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           BLOCKCHAIN VOTING SYSTEM                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ┌──────────────┐         ┌──────────────────┐        ┌─────────────────┐  │
│   │              │         │                  │        │                 │  │
│   │  Mobile App  │         │   Web Browser    │        │  Admin Portal   │  │
│   │  (DApp)      │         │   (DApp)         │        │  (DApp)         │  │
│   │              │         │                  │        │                 │  │
│   └──────┬───────┘         └────────┬─────────┘        └────────┬────────┘  │
│          │                           │                           │          │
│          │    ┌──────────────────────┐│                           │          │
│          └────┤   FRONTEND LAYER    │┴───────────────────────────┘          │
│               │   (HTML/CSS/JS)     │                                     │
│               └──────────┬──────────┘                                     │
│                          │                                                 │
│                          │ Web3.js / Ethers.js                             │
│                          │                                                 │
│               ┌──────────┴──────────┐                                      │
│               │  MIDDLEWARE LAYER  │                                      │
│               │  (Web3 Provider)  │                                      │
│               │  MetaMask Wallet  │                                      │
│               └──────────┬──────────┘                                      │
│                          │                                                 │
│                          │ JSON-RPC                                         │
│                          │                                                 │
│   ┌──────────────────────┴──────────────────────────────────────────────┐  │
│   │                      BLOCKCHAIN NETWORK LAYER                       │  │
│   │                                                                      │  │
│   │    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐        │  │
│   │    │  Node   │    │  Node   │    │  Node   │    │  Node   │        │  │
│   │    │    1    │◄──►│    2    │◄──►│    3    │◄──►│    4    │        │  │
│   │    └─────────┘    └─────────┘    └─────────┘    └─────────┘        │  │
│   │         ▲              ▲              ▲              ▲            │  │
│   │         └──────────────┴──────────────┴──────────────┘              │  │
│   │                         Validators (Proof of Stake)                 │  │
│   │                                                                      │  │
│   └──────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│   ┌──────────────────────────────────────────────────────────────────────┐  │
│   │                      OFF-CHAIN STORAGE (IPFS)                       │  │
│   │   • Candidate Images    • Campaign Materials    • Audit Logs        │  │
│   └──────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 2. Network Design

| Property | Value | Rationale |
|----------|-------|-----------|
| **Network Type** | Public Permissioned | Public for transparency, but voter registration creates implicit permissions |
| **Consensus** | Proof of Stake | Energy efficient, fast finality |
| **Number of Nodes** | 4+ Validator Nodes | Minimum for BFT tolerance (3f+1) |
| **Block Time** | ~12 seconds | Ethereum mainnet standard |
| **Gas Limit** | 8,000,000 | Sufficient for batch vote processing |

### 3. Smart Contract Design

#### Contract: `VotingSystem.sol`

```solidity
// Core Data Structures
struct Election {
    uint id;
    string name;
    uint startTime;
    uint endTime;
    bool isActive;
    mapping(address => bool) registeredVoters;
    mapping(uint => uint) voteCounts;
}

struct Candidate {
    uint id;
    string name;
    string party;
    uint voteCount;
}

// Key Functions
function createElection(string memory name, uint duration) → uint electionId
function addCandidate(uint electionId, string memory name, string memory party)
function registerVoter(uint electionId, address voter)
function castVote(uint electionId, uint candidateId)
function getResults(uint electionId) → Candidate[]
function verifyVote(uint electionId, address voter) → bool
```

---

## Section 3: System Evaluation

### 1. Performance Metrics

| Metric | Target | Achievable |
|--------|--------|------------|
| **TPS (Transactions Per Second)** | 15-30 TPS | Yes (Ethereum PoS: ~15-30 TPS) |
| **Vote Confirmation Time** | < 15 seconds | Yes (~12 seconds block time) |
| **Concurrent Users** | 1,000+ | Yes (via transaction queuing) |
| **Query Response Time** | < 2 seconds | Yes (read-only calls are instant) |

**Scalability Strategy for 1,000+ Users:**
- Batch multiple registration transactions
- Use Layer 2 solutions (Polygon) for higher TPS if needed
- Implement off-chain vote aggregation with on-chain final verification

### 2. Security Assessment

| Vulnerability | Risk Level | Mitigation |
|---------------|------------|------------|
| **Reentrancy Attack** | Low | Use checks-effects-interactions pattern; Solidity 0.8+ built-in protections |
| **Double Voting** | Medium | Track voter status in mapping; require one-time signature verification |
| **Sybil Attack** | Low | Voter registration managed off-chain; admin whitelist required |
| **Front-Running** | Low | Vote transactions have no economic incentive for front-running |
| **IPFS Data Tampering** | Low | Use IPFS CID verification; hash stored on-chain |

**Security Measures:**
- Input validation on all functions
- Time-bound access controls
- Cryptographic proof of vote submission
- Immutable audit trail

### 3. User Experience (UX)

| Feature | Implementation |
|---------|----------------|
| **Wallet Connection** | MetaMask integration with clear "Connect Wallet" button |
| **Status Messages** | "Pending..." → "Transaction Confirmed!" → "Vote Recorded ✓" |
| **Error Handling** | Clear messages: "Already Voted", "Not Registered", "Election Closed" |
| **Progress Indicators** | Loading spinners during blockchain transactions |
| **Confirmation Receipt** | Transaction hash displayed for verification |

---

## Section 4: Documentation Specifications

### 1. Technical Documentation
- Source code in `/contracts` and `/frontend` directories
- README.md with installation and deployment instructions
- API documentation for smart contract functions

### 2. User Documentation
- Step-by-step wallet setup guide
- Voting process walkthrough
- Troubleshooting FAQ

---

## Final Deliverables Checklist

- [x] SRS Document (this file)
- [ ] Architecture Diagram (see ARCHITECTURE.md)
- [ ] Audited Smart Contract (see /contracts/VotingSystem.sol)
- [ ] Frontend Application (see /frontend/index.html)
- [ ] GitHub Repository
