import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import {
  mainnet,
  polygon,
  optimism,
  arbitrum,
  base,
} from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'Cell OS',
  projectId: '0f2dcadfdae19aaacbb68a820e315f2f', // Get this from https://cloud.walletconnect.com/
  chains: [mainnet, polygon, optimism, arbitrum, base],
  ssr: true, // Enable server-side rendering support
});
