const contractAddress = "0xYourContractAddress";

const abi = [
  "function getRecordCount(string) view returns (uint256)",
  "function getRecord(string,uint256) view returns (uint256,bytes32)"
];

const provider = new ethers.BrowserProvider(window.ethereum);

async function load() {
  await provider.send("eth_requestAccounts", []);
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(contractAddress, abi, signer);

  const device = document.getElementById("device").value;

  const count = await contract.getRecordCount(device);

  let result = "";

  for (let i = 0; i < count; i++) {
    const r = await contract.getRecord(device, i);
    result += `时间: ${new Date(Number(r[0]) * 1000)}\n哈希: ${r[1]}\n\n`;
  }

  document.getElementById("out").innerText = result;
}