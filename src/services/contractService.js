const { ethers } = require('ethers');

// Using Sepolia testnet with Infura RPC
const RPC_URL = process.env.RPC_URL;

// Simple ERC20 Contract ABI (balanceOf function)
const CONTRACT_ABI = [
    'function balanceOf(address account) public view returns (uint256)',
    'function totalSupply() public view returns (uint256)',
    'function name() public view returns (string)',
    'function symbol() public view returns (string)'
];


// Alternative: Use Etherscan API for ETH balance
const getContractData = async (walletAddress) => {
    try {
        const validatedAddress = ethers.getAddress(walletAddress);
        const provider = new ethers.JsonRpcProvider(RPC_URL);
        const balance = await provider.getBalance(validatedAddress);
        
        return {
            success: true,
            data: {
                walletAddress: validatedAddress,
                ethBalance: ethers.formatEther(balance),
                currency: "ETH"
            }
        };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

module.exports = { getContractData };