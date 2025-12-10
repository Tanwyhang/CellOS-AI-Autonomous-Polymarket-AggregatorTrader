/**
 * Example: Adding Wallet Connection to Dashboard
 * 
 * This example shows how to add the WalletConnect button to your dashboard page.
 * Simply import the component and place it where you want the button to appear.
 */

'use client';

import { WalletConnect } from '@/components/WalletConnect';
import { useAccount } from 'wagmi';

export default function DashboardWithWallet() {
  const { address, isConnected } = useAccount();

  return (
    <div className="p-8">
      {/* Header with Wallet Button */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <WalletConnect />
      </div>

      {/* Content based on connection status */}
      {isConnected ? (
        <div>
          <p className="text-green-500 mb-4">✅ Wallet Connected</p>
          <p className="text-gray-600">Address: {address}</p>
          {/* Your dashboard content here */}
        </div>
      ) : (
        <div>
          <p className="text-yellow-500">⚠️ Please connect your wallet to continue</p>
        </div>
      )}
    </div>
  );
}
