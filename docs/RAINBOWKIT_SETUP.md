# RainbowKit Setup Guide

## ✅ Installation Complete

All required packages have been installed:
- `@rainbow-me/rainbowkit`
- `wagmi`
- `viem@2.x`
- `@tanstack/react-query`

## 📁 Files Created

1. **`/config/wagmi.ts`** - Wagmi configuration with supported chains
2. **`/components/providers/Web3Providers.tsx`** - Provider wrapper (client component)
3. **`/components/WalletConnect.tsx`** - Ready-to-use wallet connect button

## 🔧 Configuration

### 1. Get Your WalletConnect Project ID

**⚠️ IMPORTANT:** You need to obtain a free Project ID from WalletConnect Cloud:

1. Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Sign up or log in
3. Create a new project
4. Copy your Project ID
5. Replace `'YOUR_PROJECT_ID'` in `/config/wagmi.ts` with your actual Project ID

### 2. Current Configuration

**Chains Configured:**
- Ethereum Mainnet
- Polygon
- Optimism
- Arbitrum
- Base

You can add or remove chains by editing `/config/wagmi.ts`.

## 🚀 Usage

### Option 1: Use the WalletConnect Component

Import and use the pre-built component anywhere in your app:

```tsx
import { WalletConnect } from '@/components/WalletConnect';

export default function MyPage() {
  return (
    <div>
      <WalletConnect />
    </div>
  );
}
```

### Option 2: Use ConnectButton Directly

For more control, import the ConnectButton directly:

```tsx
'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';

export default function MyPage() {
  return <ConnectButton />;
}
```

### Option 3: Use Wagmi Hooks

Access wallet data and functionality using wagmi hooks:

```tsx
'use client';

import { useAccount, useBalance } from 'wagmi';

export default function WalletInfo() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({ address });

  if (!isConnected) return <div>Not connected</div>;

  return (
    <div>
      <p>Address: {address}</p>
      <p>Balance: {balance?.formatted} {balance?.symbol}</p>
    </div>
  );
}
```

## 🎨 Customization

### Custom Wallet Button

You can customize the appearance of the ConnectButton:

```tsx
<ConnectButton.Custom>
  {({
    account,
    chain,
    openAccountModal,
    openChainModal,
    openConnectModal,
    mounted,
  }) => {
    return (
      <div>
        {!mounted || !account || !chain ? (
          <button onClick={openConnectModal}>
            Connect Wallet
          </button>
        ) : (
          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={openChainModal}>
              {chain.name}
            </button>
            <button onClick={openAccountModal}>
              {account.displayName}
            </button>
          </div>
        )}
      </div>
    );
  }}
</ConnectButton.Custom>
```

### Theme Customization

Customize RainbowKit's theme in `/components/providers/Web3Providers.tsx`:

```tsx
<RainbowKitProvider theme={darkTheme()}>
  {children}
</RainbowKitProvider>
```

Import themes from RainbowKit:
```tsx
import { darkTheme, lightTheme, midnightTheme } from '@rainbow-me/rainbowkit';
```

## 🔗 Additional Features

### Smart Contract Interaction

Use wagmi hooks to interact with smart contracts:

```tsx
'use client';

import { useWriteContract } from 'wagmi';

export default function ContractInteraction() {
  const { writeContract } = useWriteContract();

  const handleMint = () => {
    writeContract({
      address: '0x...',
      abi: [...],
      functionName: 'mint',
      args: [100],
    });
  };

  return <button onClick={handleMint}>Mint</button>;
}
```

### Read Contract Data

```tsx
'use client';

import { useReadContract } from 'wagmi';

export default function ContractData() {
  const { data } = useReadContract({
    address: '0x...',
    abi: [...],
    functionName: 'totalSupply',
  });

  return <div>Total Supply: {data?.toString()}</div>;
}
```

## 📚 Resources

- [RainbowKit Documentation](https://rainbowkit.com/docs)
- [Wagmi Documentation](https://wagmi.sh/)
- [Viem Documentation](https://viem.sh/)
- [TanStack Query Documentation](https://tanstack.com/query/latest)

## 🐛 Troubleshooting

### Peer Dependency Warning

You may see a warning about wagmi peer dependency version. This is expected and should not affect functionality. RainbowKit v2.2.10 works with wagmi v3.1.0.

### SSR Issues

If you encounter SSR-related errors, make sure:
1. All components using Web3 hooks are marked with `'use client'`
2. `ssr: true` is set in the wagmi config
3. Providers are wrapped correctly in the layout

### WalletConnect Not Working

Make sure you've:
1. Replaced `YOUR_PROJECT_ID` with your actual WalletConnect Project ID
2. The project ID is valid and active on WalletConnect Cloud

## 🎯 Next Steps

1. **Get your WalletConnect Project ID** (required)
2. Update `/config/wagmi.ts` with your Project ID
3. Add the `<WalletConnect />` component to your app (e.g., in a navbar)
4. Test the wallet connection
5. Start building Web3 features using wagmi hooks!
