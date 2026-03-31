# Blockchain Voting System - Architecture Diagram

## System Architecture Overview

```
                                    ┌─────────────────────────────────────────────────────────────────────────────┐
                                    │                          BLOCKCHAIN VOTING SYSTEM                          │
                                    ├─────────────────────────────────────────────────────────────────────────────┤
                                    │                                                                             │
                                    │   ┌────────────────────────────────────────────────────────────────────────┐ │
                                    │   │                           USER INTERFACE LAYER                        │ │
                                    │   │                                                                         │ │
                                    │   │   ┌──────────────────┐    ┌──────────────────┐    ┌──────────────────┐ │ │
                                    │   │   │                  │    │                  │    │                  │ │ │
                                    │   │   │   Mobile App     │    │   Web Browser    │    │   Admin Panel    │ │ │
                                    │   │   │   (React Native) │    │   (React/Web3.js)│    │   (Dashboard)    │ │ │
                                    │   │   │                  │    │                  │    │                  │ │ │
                                    │   │   └────────┬─────────┘    └────────┬─────────┘    └────────┬─────────┘ │ │
                                    │   │            │                         │                        │           │ │
                                    │   │            │    ┌───────────────────┘                        │           │ │
                                    │   │            └────┼───────────────────────────────────────────┘           │ │
                                    │   │                 │                                                          │ │
                                    │   └─────────────────┼──────────────────────────────────────────────────────────┘ │
                                    │                       │                                                           │
                                    │                       ▼                                                           │
                                    │   ┌────────────────────────────────────────────────────────────────────────┐ │
                                    │   │                       FRONTEND LAYER                                    │ │
                                    │   │                                                                         │ │
                                    │   │   ┌──────────────────────────────────────────────────────────────────┐   │ │
                                    │   │   │                                                                  │   │ │
                                    │   │   │  HTML5 + CSS3 + JavaScript + Web3.js/Ethers.js                    │   │ │
                                    │   │   │  • Wallet Connection (MetaMask)                                     │   │ │
                                    │   │   │  • Election UI                                                      │   │ │
                                    │   │   │  • Vote Casting Interface                                           │   │ │
                                    │   │   │  • Real-time Results Display                                        │   │ │
                                    │   │   │                                                                  │   │ │
                                    │   │   └──────────────────────────────────────────────────────────────────┘   │ │
                                    │   │                                                                         │ │
                                    │   └───────────────────────────────────────────────────────────────────────────┘ │
                                    │                                                                             │
                                    │                                       │                                          │
                                    │                                       │ JSON-RPC                                 │
                                    │                                       │ Web3 Provider                           │
                                    │                                       ▼                                          │
                                    │   ┌────────────────────────────────────────────────────────────────────────┐ │
                                    │   │                      MIDDLEWARE LAYER                                    │ │
                                    │   │                                                                         │ │
                                    │   │   ┌──────────────────────────────────────────────────────────────────┐   │ │
                                    │   │   │                                                                  │   │ │
                                    │   │   │  Web3 Provider (Infura/Alchemy)                                    │   │ │
                                    │   │   │  • MetaMask Integration                                            │   │ │
                                    │   │   │  • Transaction Signing                                              │   │ │
                                    │   │   │  • Network Communication                                           │   │ │
                                    │   │   │                                                                  │   │ │
                                    │   │   └──────────────────────────────────────────────────────────────────┘   │ │
                                    │   │                                                                         │ │
                                    │   └───────────────────────────────────────────────────────────────────────────┘ │
                                    │                                                                             │
                                    │                                       │                                          │
                                    │                                       │                                          │
                                    │                                       ▼                                          │
                                    │   ┌────────────────────────────────────────────────────────────────────────┐ │
                                    │   │                      BLOCKCHAIN LAYER (Ethereum/Polygon)              │ │
                                    │   │                                                                         │ │
                                    │   │   ┌──────────────────────────────────────────────────────────────────┐   │ │
                                    │   │   │                    SMART CONTRACTS                                  │   │ │
                                    │   │   │                                                                  │   │ │
                                    │   │   │   ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │   │ │
                                    │   │   │   │                 │  │                 │  │                 │  │   │ │
                                    │   │   │   │  VotingSystem   │  │     ERC20       │  │   Registry      │  │   │ │
                                    │   │   │   │     .sol        │  │    Token        │  │    .sol         │  │   │ │
                                    │   │   │   │                 │  │                 │  │                 │  │   │ │
                                    │   │   │   └─────────────────┘  └─────────────────┘  └─────────────────┘  │   │ │
                                    │   │   │                                                                  │   │ │
                                    │   │   └──────────────────────────────────────────────────────────────────┘   │ │
                                    │   │                                                                         │ │
                                    │   │   ┌──────────────────────────────────────────────────────────────────┐   │ │
                                    │   │   │                    CONSENSUS LAYER                                │   │ │
                                    │   │   │                                                                  │   │ │
                                    │   │   │   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐         │   │ │
                                    │   │   │   │ Validator│   │ Validator│   │ Validator│   │ Validator│        │   │ │
                                    │   │   │   │   Node   │   │   Node   │   │   Node   │   │   Node   │        │   │ │
                                    │   │   │   │    1     │   │    2     │   │    3     │   │    4     │        │   │ │
                                    │   │   │   └────┬────┘   └────┬────┘   └────┬────┘   └────┬────┘         │   │ │
                                    │   │   │        └───────────┴───────────┴───────────┘                    │   │ │
                                    │   │   │                      (Proof of Stake)                           │   │ │
                                    │   │   │                                                                  │   │ │
                                    │   │   └──────────────────────────────────────────────────────────────────┘   │ │
                                    │   │                                                                         │ │
                                    │   │   ┌──────────────────────────────────────────────────────────────────┐   │ │
                                    │   │   │                      DATA LAYER                                  │   │ │
                                    │   │   │                                                                  │   │ │
                                    │   │   │   • Election Data        • Vote Records       • Audit Logs   │   │ │
                                    │   │   │   • Voter Registry       • Candidate Info     • Events        │   │ │
                                    │   │   │                                                                  │   │ │
                                    │   │   └──────────────────────────────────────────────────────────────────┘   │ │
                                    │   │                                                                         │ │
                                    │   └───────────────────────────────────────────────────────────────────────────┘ │
                                    │                                                                             │
                                    │                                       │                                          │
                                    │                                       │ IPFS Hash (Off-chain data)              │
                                    │                                       ▼                                          │
                                    │   ┌────────────────────────────────────────────────────────────────────────┐ │
                                    │   │                      OFF-CHAIN STORAGE (IPFS)                         │ │
                                    │   │                                                                         │ │
                                    │   │   ┌──────────────────────────────────────────────────────────────────┐   │ │
                                    │   │   │                                                                  │   │ │
                                    │   │   │  • Candidate Images                                              │   │ │
                                    │   │   │  • Campaign Documents                                             │   │ │
                                    │   │   │  • Audit Trail Logs                                               │   │ │
                                    │   │   │  • Election Metadata                                              │   │ │
                                    │   │   │                                                                  │   │ │
                                    │   │   └──────────────────────────────────────────────────────────────────┘   │ │
                                    │   │                                                                         │ │
                                    │   └───────────────────────────────────────────────────────────────────────────┘ │
                                    │                                                                             │
                                    └──────────────────────────────────────────────────────────────────────────────────┘
```

## Smart Contract Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                  VOTINGSYSTEM.SOL - MAIN CONTRACT               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                      STATE VARIABLES                       │  │
│  │                                                            │  │
│  │  • admin                   (address)                       │  │
│  │  • electionCount           (uint256)                       │  │
│  │  • elections               (mapping)                       │  │
│  │  • candidates              (mapping)                       │  │
│  │  • hasVoted                (mapping)                       │  │
│  │                                                            │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              ▼                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                        MODIFIERS                           │  │
│  │                                                            │  │
│  │  • onlyAdmin           → Restricts to admin only          │  │
│  │  • onlyRegisteredVoter → Voter must be registered         │  │
│  │  • onlyDuringElection  → Vote within time window           │  │
│  │                                                            │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              ▼                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                      CORE FUNCTIONS                        │  │
│  │                                                            │  │
│  │  ELECTION MANAGEMENT                                       │  │
│  │  ├── createElection(name, duration) → electionId          │  │
│  │  ├── addCandidate(electionId, name, party) → candidateId  │  │
│  │  ├── closeElection(electionId)                             │  │
│  │  └── getElectionDetails(electionId) → Election struct      │  │
│  │                                                            │  │
│  │  VOTER MANAGEMENT                                          │  │
│  │  ├── registerVoter(electionId, voterAddress)                │  │
│  │  ├── registerVotersBatch(electionId, addresses[])          │  │
│  │  └── isRegistered(electionId, voter) → bool                │  │
│  │                                                            │  │
│  │  VOTING                                                    │  │
│  │  ├── castVote(electionId, candidateId)                     │  │
│  │  └── verifyVote(electionId, voter) → bool                  │  │
│  │                                                            │  │
│  │  RESULTS                                                   │  │
│  │  ├── getResults(electionId) → Candidate[]                  │  │
│  │  ├── getWinner(electionId) → Candidate                     │  │
│  │  └── getTotalVotes(electionId) → uint256                   │  │
│  │                                                            │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              ▼                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                         EVENTS                             │  │
│  │                                                            │  │
│  │  • ElectionCreated(electionId, name, startTime, endTime)  │  │
│  │  • CandidateAdded(electionId, candidateId, name)           │  │
│  │  • VoterRegistered(electionId, voter)                       │  │
│  │  • VoteCast(electionId, candidateId, voter)                │  │
│  │  • ElectionClosed(electionId)                              │  │
│  │                                                            │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Network Topology

```
                              ┌─────────────────────┐
                              │   INTERNET NETWORK   │
                              └──────────┬──────────┘
                                         │
                    ┌────────────────────┼────────────────────┐
                    │                    │                     │
                    ▼                    ▼                     ▼
          ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐
          │                 │   │                 │   │                 │
          │    META MASK     │   │    INFURA       │   │    ALCHEMY      │
          │    WALLET        │   │    PROVIDER     │   │    PROVIDER     │
          │                 │   │                 │   │                 │
          └────────┬────────┘   └────────┬────────┘   └────────┬────────┘
                   │                     │                     │
                   │ JSON-RPC            │ JSON-RPC            │ JSON-RPC
                   └──────────┬──────────┘                     │
                              │                                │
                              ▼                                │
                    ┌─────────────────────────────────────────┐
                    │         ETHEREUM BLOCKCHAIN              │
                    │            (PoS Network)                 │
                    │                                          │
                    │  ┌─────────┐  ┌─────────┐  ┌─────────┐   │
                    │  │ Validator│  │ Validator│  │ Validator│  │
                    │  │  Node   │  │  Node   │  │  Node   │   │
                    │  │    1    │  │    2    │  │    3    │   │
                    │  └────┬────┘  └────┬────┘  └────┬────┘   │
                    │       └───────────┴───────────┘         │
                    │              Block Propagation           │
                    │                                          │
                    │  ┌───────────────────────────────────┐    │
                    │  │     Smart Contract: VotingSystem  │    │
                    │  │     Address: 0x1234...5678        │    │
                    │  └───────────────────────────────────┘    │
                    │                                          │
                    └──────────────────────────────────────────┘
```

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              VOTING DATA FLOW                               │
└─────────────────────────────────────────────────────────────────────────────┘

    ┌──────────┐         ┌──────────┐         ┌──────────┐         ┌──────────┐
    │  VOTER   │         │FRONTEND  │         │ MIDDLE-  │         │ BLOCKCHAIN│
    │(User)    │         │  (DApp)  │         │  WARE    │         │ NETWORK   │
    └────┬─────┘         └────┬─────┘         └────┬─────┘         └────┬─────┘
         │                    │                    │                    │
         │  1. Connect Wallet │                    │                    │
         │───────────────────►│                    │                    │
         │                    │                    │                    │
         │  2. Display UI     │                    │                    │
         │◄───────────────────│                    │                    │
         │                    │                    │                    │
         │  3. Select Candidate│                   │                    │
         │───────────────────►│                    │                    │
         │                    │                    │                    │
         │                    │  4. Build Transaction               │
         │                    │───────────────────►│                   │
         │                    │                    │                    │
         │                    │  5. Request Signature               │
         │                    │───────────────────►│                  │
         │                    │                    │                    │
         │  6. Approve in MetaMask│                  │                   │
         │◄─────────────────────────────────────────────────────────────│
         │                    │                    │                    │
         │  7. Transaction Hash│                    │                    │
         │◄───────────────────│                    │                    │
         │                    │  8. Submit to Network                   │
         │                    │───────────────────►│──►┌──────────────┐│
         │                    │                    │    │ Validators   ││
         │                    │                    │    │ Verify TX    ││
         │                    │                    │    └──────┬───────┘│
         │                    │                    │           │       │
         │                    │                    │    9. Block Mined │  
         │                    │                    │◄──────────┘       │
         │                    │                    │                    │
         │                    │ 10. Transaction Confirmed              │
         │                    │◄───────────────────│                    │
         │                    │                    │                    │
         │ 11. Show Success + │                    │                    │
         │    Receipt (TX Hash)│                   │                    │
         │◄───────────────────│                    │                    │
         │                    │                    │                    │
         │ 12. Verify Vote    │                    │                    │
         │───────────────────►│                    │                    │
         │                    │ 13. Read-only Call (no gas)          │
         │                    │────────────────────────────────────────►│
         │                    │                    │                    │
         │                    │ 14. Return: hasVoted = true           │
         │                    │◄────────────────────────────────────────│
         │                    │                    │                    │
         │ 15. Display ✓      │                    │                    │
         │◄───────────────────│                    │                    │

```

## Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | React.js / Vanilla JS | User interface for voters and admins |
| **Web3 Library** | Ethers.js | Ethereum blockchain interaction |
| **Wallet** | MetaMask | User authentication and transaction signing |
| **Blockchain** | Ethereum / Polygon | Decentralized state and logic |
| **Smart Contracts** | Solidity 0.8+ | Voting logic and data persistence |
| **Provider** | Infura / Alchemy | RPC node access |
| **Off-chain Storage** | IPFS | Candidate images, documents |
| **Testing** | Hardhat / Mocha | Smart contract testing |
| **Deployment** | Remix IDE | Contract deployment |
