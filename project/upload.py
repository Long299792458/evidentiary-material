import serial
import hashlib
import json
import time
from web3 import Web3

# 读取配置
config = json.load(open("config.json"))

w3 = Web3(Web3.HTTPProvider(config["rpc"]))
acct = w3.eth.account.from_key(config["private_key"])

contract_abi = [
    {
        "inputs": [
            {"internalType": "string", "name": "deviceId", "type": "string"},
            {"internalType": "bytes32", "name": "dataHash", "type": "bytes32"}
        ],
        "name": "storeData",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
]

contract = w3.eth.contract(
    address=config["contract"],
    abi=contract_abi
)

# 串口（改成你的端口）
ser = serial.Serial("COM3", 115200)

def send_to_chain(temp, hum):
    raw = f"{temp}-{hum}-{time.time()}"
    data_hash = Web3.keccak(text=raw)

    tx = contract.functions.storeData(
        config["device_id"],
        data_hash
    ).build_transaction({
        "from": acct.address,
        "nonce": w3.eth.get_transaction_count(acct.address),
        "gas": 200000,
        "gasPrice": w3.to_wei("10", "gwei")
    })

    signed = acct.sign_transaction(tx)
    tx_hash = w3.eth.send_raw_transaction(signed.raw_transaction)

    print("📦 上链成功:", tx_hash.hex())

while True:
    line = ser.readline().decode().strip()

    if "TEMP" in line:
        parts = line.split(",")
        temp = parts[0].split(":")[1]
        hum = parts[1].split(":")[1]

        print("📡 数据:", temp, hum)
        send_to_chain(temp, hum)

    time.sleep(1)