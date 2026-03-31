// Deployment Script for VotingSystem Smart Contract
// Run with: npx hardhat run scripts/deploy.js --network <network>

const hre = require("hardhat");

async function main() {
    console.log("🚀 Starting deployment of VotingSystem contract...\n");

    // Get the contract factory
    const VotingSystem = await hre.ethers.getContractFactory("VotingSystem");
    
    console.log("📝 Deploying contract...");
    
    // Deploy the contract
    const votingSystem = await VotingSystem.deploy();
    
    // Wait for deployment to complete
    await votingSystem.deployed();
    
    console.log("✅ Contract deployed successfully!\n");
    
    // Get contract information
    const contractAddress = votingSystem.address;
    const deployerAddress = await votingSystem.admin();
    
    console.log("═".repeat(60));
    console.log("📋 DEPLOYMENT INFORMATION");
    console.log("═".repeat(60));
    console.log(`Contract Address: ${contractAddress}`);
    console.log(`Deployer Address: ${deployerAddress}`);
    console.log(`Network: ${hre.network.name}`);
    console.log(`Block Number: ${votingSystem.deployTransaction.blockNumber}`);
    console.log("═".repeat(60));
    
    // Verify contract on Etherscan (if not on localhost)
    if (hre.network.name !== "localhost" && hre.network.name !== "hardhat") {
        console.log("\n🔍 Verifying contract on Etherscan...");
        try {
            await hre.run("verify:verify", {
                address: contractAddress,
                constructorArguments: [],
            });
            console.log("✅ Contract verified on Etherscan!");
        } catch (error) {
            console.log("⚠️ Verification failed:", error.message);
            console.log("You can verify manually at:");
            console.log(`${getEtherscanUrl(hre.network.name)}/${contractAddress}`);
        }
    }
    
    console.log("\n📌 NEXT STEPS:");
    console.log("1. Copy the contract address above");
    console.log("2. Update CONTRACT_ADDRESS in frontend/index.html");
    console.log("3. Test the application by creating an election");
    console.log("\n🎉 Deployment complete!\n");
    
    // Return the contract address for use in scripts
    return contractAddress;
}

function getEtherscanUrl(network) {
    const urls = {
        mainnet: "https://etherscan.io/address",
        sepolia: "https://sepolia.etherscan.io/address",
        goerli: "https://goerli.etherscan.io/address",
        polygon: "https://polygonscan.com/address",
        mumbai: "https://mumbai.polygonscan.com/address",
    };
    return urls[network] || `https://etherscan.io/address`;
}

// Run the deployment
main()
    .then(() => {
        process.exit(0);
    })
    .catch((error) => {
        console.error("❌ Deployment failed!");
        console.error(error);
        process.exit(1);
    });

// Export for use in other scripts
module.exports = main;
