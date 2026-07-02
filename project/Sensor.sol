
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Sensor {

    struct Record {
        uint256 timestamp;
        bytes32 dataHash;
    }

    struct Device {
        address owner;
        string name;
        bool exists;
    }

    mapping(string => Device) public devices;
    mapping(string => Record[]) public records;

    event DeviceRegistered(string deviceId, address owner);
    event DataStored(string deviceId, bytes32 dataHash, uint256 timestamp);

    // 1. 注册设备
    function registerDevice(string memory deviceId, string memory name) public {
        require(!devices[deviceId].exists, "Device already exists");

        devices[deviceId] = Device({
            owner: msg.sender,
            name: name,
            exists: true
        });

        emit DeviceRegistered(deviceId, msg.sender);
    }

    // 2. 存储传感数据
    function storeData(string memory deviceId, bytes32 dataHash) public {
        require(devices[deviceId].exists, "Device not found");

        records[deviceId].push(Record({
            timestamp: block.timestamp,
            dataHash: dataHash
        }));

        emit DataStored(deviceId, dataHash, block.timestamp);
    }

    // 3. 查询数量
    function getRecordCount(string memory deviceId) public view returns (uint) {
        return records[deviceId].length;
    }

    // 4. 获取单条记录
    function getRecord(string memory deviceId, uint index)
        public view returns (uint256, bytes32)
    {
        Record memory r = records[deviceId][index];
        return (r.timestamp, r.dataHash);
    }
}