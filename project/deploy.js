npm init -y
npm install --save-dev hardhat
npx hardhat
npm install @nomicfoundation/hardhat-toolbox dotenv
require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: "0.8.20",
  networks: {
    sepolia: {
      url: process.env.RPC_URL,
      accounts: [process.env.PRIVATE_KEY]
    }
  }
};

RPC_URL=https://sepolia.infura.io/v3/xxxx
PRIVATE_KEY=你的钱包私钥

const hre = require("hardhat");

async function main() {
  const Sensor = await hre.ethers.getContractFactory("Sensor");
  const sensor = await Sensor.deploy();
  await sensor.waitForDeployment();

  console.log("Sensor deployed to:", await sensor.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia
