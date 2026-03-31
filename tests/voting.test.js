// Test Suite for VotingSystem Smart Contract
// Run with: npx hardhat test

const { expect } = require("chai");
const { ethers } = require("hardhat");
require("@nomicfoundation/hardhat-chai-matchers");

describe("VotingSystem", function () {
    let votingSystem;
    let admin;
    let voter1;
    let voter2;
    let voter3;
    let addrs;

    // Contract deployment before each test
    beforeEach(async function () {
        // Get signers
        [admin, voter1, voter2, voter3, ...addrs] = await ethers.getSigners();

        // Deploy the contract
        const VotingSystem = await ethers.getContractFactory("VotingSystem");
        votingSystem = await VotingSystem.deploy();
        await votingSystem.deployed();
    });

    describe("Deployment", function () {
        it("Should set the admin as the deployer", async function () {
            const contractAdmin = await votingSystem.admin();
            expect(contractAdmin).to.equal(admin.address);
        });

        it("Should set initial election count to 0", async function () {
            const count = await votingSystem.electionCount();
            expect(count).to.equal(0);
        });
    });

    describe("Election Management", function () {
        let electionId;

        beforeEach(async function () {
            // Create an election for testing
            const tx = await votingSystem.createElection(
                "Test Election",
                "This is a test election",
                3600 // 1 hour duration
            );
            const receipt = await tx.wait();
            
            // Get election ID from event
            const event = receipt.events.find(e => e.event === "ElectionCreated");
            electionId = event.args.electionId;
        });

        it("Should create an election with correct parameters", async function () {
            const election = await votingSystem.elections(electionId);
            
            expect(election.name).to.equal("Test Election");
            expect(election.description).to.equal("This is a test election");
            expect(election.isActive).to.equal(true);
            expect(election.isClosed).to.equal(false);
        });

        it("Should increment election count", async function () {
            const count = await votingSystem.electionCount();
            expect(count).to.equal(1);
        });

        it("Should emit ElectionCreated event", async function () {
            const tx = await votingSystem.createElection(
                "Second Election",
                "Another test",
                7200
            );
            const receipt = await tx.wait();
            const event = receipt.events.find(e => e.event === "ElectionCreated");
            
            expect(event).to.not.be.undefined;
            expect(event.args.name).to.equal("Second Election");
        });

        it("Should allow admin to add a candidate", async function () {
            const tx = await votingSystem.addCandidate(
                electionId,
                "John Doe",
                "Democratic Party"
            );
            await tx.wait();
            
            const candidate = await votingSystem.candidates(electionId, 1);
            expect(candidate.name).to.equal("John Doe");
            expect(candidate.party).to.equal("Democratic Party");
            expect(candidate.voteCount).to.equal(0);
        });

        it("Should close an election", async function () {
            await votingSystem.closeElection(electionId);
            
            const election = await votingSystem.elections(electionId);
            expect(election.isClosed).to.equal(true);
            expect(election.isActive).to.equal(false);
        });

        it("Should not allow non-admin to create election", async function () {
            await expect(
                votingSystem.connect(voter1).createElection(
                    "Unauthorized Election",
                    "Should fail",
                    3600
                )
            ).to.be.revertedWith("Only admin can perform this action");
        });
    });

    describe("Voter Registration", function () {
        let electionId;

        beforeEach(async function () {
            const tx = await votingSystem.createElection(
                "Test Election",
                "Test",
                3600
            );
            const receipt = await tx.wait();
            electionId = receipt.events.find(e => e.event === "ElectionCreated").args.electionId;
        });

        it("Should allow admin to register a voter", async function () {
            await votingSystem.registerVoter(electionId, voter1.address);
            
            const isRegistered = await votingSystem.registeredVoters(electionId, voter1.address);
            expect(isRegistered).to.equal(true);
        });

        it("Should allow batch voter registration", async function () {
            const voters = [voter1.address, voter2.address, voter3.address];
            await votingSystem.registerVotersBatch(electionId, voters);
            
            expect(await votingSystem.registeredVoters(electionId, voter1.address)).to.equal(true);
            expect(await votingSystem.registeredVoters(electionId, voter2.address)).to.equal(true);
            expect(await votingSystem.registeredVoters(electionId, voter3.address)).to.equal(true);
        });

        it("Should emit VoterRegistered event", async function () {
            const tx = await votingSystem.registerVoter(electionId, voter1.address);
            const receipt = await tx.wait();
            const event = receipt.events.find(e => e.event === "VoterRegistered");
            
            expect(event).to.not.be.undefined;
            expect(event.args.voter).to.equal(voter1.address);
        });

        it("Should not register the same voter twice", async function () {
            await votingSystem.registerVoter(electionId, voter1.address);
            
            await expect(
                votingSystem.registerVoter(electionId, voter1.address)
            ).to.be.revertedWith("Voter is already registered");
        });
    });

    describe("Voting", function () {
        let electionId;

        beforeEach(async function () {
            // Create election
            const tx1 = await votingSystem.createElection(
                "Test Election",
                "Test",
                3600
            );
            const receipt1 = await tx1.wait();
            electionId = receipt1.events.find(e => e.event === "ElectionCreated").args.electionId;
            
            // Add candidates
            await votingSystem.addCandidate(electionId, "John Doe", "Party A");
            await votingSystem.addCandidate(electionId, "Jane Smith", "Party B");
            
            // Register voters
            await votingSystem.registerVoter(electionId, voter1.address);
            await votingSystem.registerVoter(electionId, voter2.address);
        });

        it("Should allow registered voter to cast a vote", async function () {
            await votingSystem.connect(voter1).castVote(electionId, 1);
            
            const hasVoted = await votingSystem.hasVoted(electionId, voter1.address);
            expect(hasVoted).to.equal(true);
        });

        it("Should increment candidate vote count", async function () {
            await votingSystem.connect(voter1).castVote(electionId, 1);
            
            const candidate = await votingSystem.candidates(electionId, 1);
            expect(candidate.voteCount).to.equal(1);
        });

        it("Should prevent double voting", async function () {
            await votingSystem.connect(voter1).castVote(electionId, 1);
            
            await expect(
                votingSystem.connect(voter1).castVote(electionId, 2)
            ).to.be.revertedWith("You have already voted in this election");
        });

        it("Should prevent unregistered voter from voting", async function () {
            await expect(
                votingSystem.connect(voter3).castVote(electionId, 1)
            ).to.be.revertedWith("You are not registered to vote in this election");
        });

        it("Should emit VoteCast event", async function () {
            const tx = await votingSystem.connect(voter1).castVote(electionId, 1);
            const receipt = await tx.wait();
            const event = receipt.events.find(e => e.event === "VoteCast");
            
            expect(event).to.not.be.undefined;
            expect(event.args.voter).to.equal(voter1.address);
            expect(event.args.candidateId).to.equal(1);
        });

        it("Should update election total votes", async function () {
            await votingSystem.connect(voter1).castVote(electionId, 1);
            await votingSystem.connect(voter2).castVote(electionId, 1);
            
            const election = await votingSystem.elections(electionId);
            expect(election.totalVotes).to.equal(2);
        });
    });

    describe("Results", function () {
        let electionId;

        beforeEach(async function () {
            const tx = await votingSystem.createElection(
                "Test Election",
                "Test",
                3600
            );
            const receipt = await tx.wait();
            electionId = receipt.events.find(e => e.event === "ElectionCreated").args.electionId;
            
            await votingSystem.addCandidate(electionId, "John Doe", "Party A");
            await votingSystem.addCandidate(electionId, "Jane Smith", "Party B");
            
            await votingSystem.registerVoter(electionId, voter1.address);
            await votingSystem.registerVoter(electionId, voter2.address);
            
            await votingSystem.connect(voter1).castVote(electionId, 1);
            await votingSystem.connect(voter2).castVote(electionId, 1);
        });

        it("Should return correct results", async function () {
            const results = await votingSystem.getResults(electionId);
            
            expect(results[0]).to.equal(2); // Candidate 1 has 2 votes
            expect(results[1]).to.equal(0); // Candidate 2 has 0 votes
        });

        it("Should return winner correctly", async function () {
            const winner = await votingSystem.getWinner(electionId);
            
            expect(winner.name).to.equal("John Doe");
            expect(winner.voteCount).to.equal(2);
        });

        it("Should allow voter to verify their vote", async function () {
            const hasVoted = await votingSystem.voterChoice(electionId, voter1.address);
            expect(hasVoted).to.equal(1);
        });
    });

    describe("Access Control", function () {
        it("Should allow admin to add another admin", async function () {
            await votingSystem.addAdmin(voter1.address);
            
            const isAdmin = await votingSystem.isAdmin(voter1.address);
            expect(isAdmin).to.equal(true);
        });

        it("Should allow admin to remove an admin", async function () {
            await votingSystem.addAdmin(voter1.address);
            await votingSystem.removeAdmin(voter1.address);
            
            const isAdmin = await votingSystem.isAdmin(voter1.address);
            expect(isAdmin).to.equal(false);
        });

        it("Should not allow removing the main admin", async function () {
            await expect(
                votingSystem.removeAdmin(admin.address)
            ).to.be.revertedWith("Cannot remove the main admin");
        });

        it("Should allow new admin to create election", async function () {
            await votingSystem.addAdmin(voter1.address);
            
            await expect(
                votingSystem.connect(voter1).createElection(
                    "Admin Election",
                    "Test",
                    3600
                )
            ).to.not.be.reverted;
        });
    });

    describe("Input Validation", function () {
        it("Should not allow empty election name", async function () {
            await expect(
                votingSystem.createElection("", "Description", 3600)
            ).to.be.revertedWith("Election name cannot be empty");
        });

        it("Should not allow zero duration", async function () {
            await expect(
                votingSystem.createElection("Test", "Description", 0)
            ).to.be.revertedWith("Duration must be greater than zero");
        });

        it("Should not allow empty candidate name", async function () {
            const tx = await votingSystem.createElection(
                "Test",
                "Test",
                3600
            );
            const receipt = await tx.wait();
            const electionId = receipt.events.find(e => e.event === "ElectionCreated").args.electionId;
            
            await expect(
                votingSystem.addCandidate(electionId, "", "Party")
            ).to.be.revertedWith("Candidate name cannot be empty");
        });

        it("Should not allow invalid voter address", async function () {
            const tx = await votingSystem.createElection(
                "Test",
                "Test",
                3600
            );
            const receipt = await tx.wait();
            const electionId = receipt.events.find(e => e.event === "ElectionCreated").args.electionId;
            
            await expect(
                votingSystem.registerVoter(electionId, "0x0000000000000000000000000000000000000000")
            ).to.be.revertedWith("Invalid voter address");
        });
    });

    describe("Security", function () {
        it("Should prevent voting after election is closed", async function () {
            const tx = await votingSystem.createElection(
                "Test",
                "Test",
                3600
            );
            const receipt = await tx.wait();
            const electionId = receipt.events.find(e => e.event === "ElectionCreated").args.electionId;
            
            await votingSystem.addCandidate(electionId, "John Doe", "Party");
            await votingSystem.registerVoter(electionId, voter1.address);
            await votingSystem.closeElection(electionId);
            
            await expect(
                votingSystem.connect(voter1).castVote(electionId, 1)
            ).to.be.revertedWith("Election is not active");
        });

        it("Should not allow adding candidates to closed election", async function () {
            const tx = await votingSystem.createElection(
                "Test",
                "Test",
                3600
            );
            const receipt = await tx.wait();
            const electionId = receipt.events.find(e => e.event === "ElectionCreated").args.electionId;
            
            await votingSystem.closeElection(electionId);
            
            await expect(
                votingSystem.addCandidate(electionId, "New Candidate", "Party")
            ).to.be.revertedWith("Cannot add candidate to closed election");
        });

        it("Should track multiple elections independently", async function () {
            const tx1 = await votingSystem.createElection("Election 1", "Desc 1", 3600);
            const tx2 = await votingSystem.createElection("Election 2", "Desc 2", 7200);
            
            const receipt1 = await tx1.wait();
            const receipt2 = await tx2.wait();
            
            const electionId1 = receipt1.events.find(e => e.event === "ElectionCreated").args.electionId;
            const electionId2 = receipt2.events.find(e => e.event === "ElectionCreated").args.electionId;
            
            await votingSystem.addCandidate(electionId1, "Candidate 1", "Party");
            await votingSystem.addCandidate(electionId2, "Candidate 2", "Party");
            
            await votingSystem.registerVoter(electionId1, voter1.address);
            await votingSystem.connect(voter1).castVote(electionId1, 1);
            
            // Should not have voted in election 2
            const hasVotedInElection2 = await votingSystem.hasVoted(electionId2, voter1.address);
            expect(hasVotedInElection2).to.equal(false);
        });
    });

    describe("Edge Cases", function () {
        it("Should handle time remaining correctly", async function () {
            const tx = await votingSystem.createElection(
                "Test",
                "Test",
                3600
            );
            const receipt = await tx.wait();
            const electionId = receipt.events.find(e => e.event === "ElectionCreated").args.electionId;
            
            const timeRemaining = await votingSystem.getTimeRemaining(electionId);
            expect(timeRemaining).to.be.closeTo(3600, 10); // Within 10 seconds of 1 hour
        });

        it("Should return zero time remaining for expired election", async function () {
            // Create election with 0 duration (immediately expired)
            const tx = await votingSystem.createElection(
                "Expired",
                "Test",
                0
            );
            const receipt = await tx.wait();
            const electionId = receipt.events.find(e => e.event === "ElectionCreated").args.electionId;
            
            const timeRemaining = await votingSystem.getTimeRemaining(electionId);
            expect(timeRemaining).to.equal(0);
        });

        it("Should get all active elections", async function () {
            await votingSystem.createElection("Active 1", "Desc", 3600);
            await votingSystem.createElection("Active 2", "Desc", 3600);
            await votingSystem.createElection("Active 3", "Desc", 3600);
            
            const activeElections = await votingSystem.getActiveElections();
            expect(activeElections.length).to.equal(3);
        });

        it("Should get contract information", async function () {
            const info = await votingSystem.getContractInfo();
            
            expect(info.version).to.equal("1.0.0");
            expect(info.totalElections).to.equal(0);
            expect(info.totalCandidates).to.equal(0);
        });
    });
});
