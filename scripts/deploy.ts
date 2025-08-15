import { ethers } from "hardhat";

async function main() {
  // Example: Lockable ERC-20 token with name, symbol, and initial supply
  const name = "LockableToken";
  const symbol = "LKT";
  const initialSupply = ethers.parseUnits("1000", 18); // 1000 tokens

  console.log("Deploying LockableToken...");
  const LockableToken = await ethers.getContractFactory("LockableToken");
  const token = await LockableToken.deploy(name, symbol, initialSupply);

  await token.waitForDeployment();

  console.log(`✅ LockableToken deployed to: ${token.target}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});