# Farcaster Playground

A clean React template with wallet connection setup, ready for building Farcaster integrations.

## Template Structure

This template includes:
- ✅ **Wagmi** - Ethereum wallet connections
- ✅ **ConnectKit** - Beautiful wallet connection UI
- ✅ **Vite** - Fast development server
- ✅ **React** - UI framework
- ✅ **Styled components** - Inline styles matching the design system

### Pre-configured Chains
- Mainnet
- Base (Farcaster's primary chain)
- Optimism
- Sepolia (testnet)

## Getting Started

```bash
# Install dependencies
bun install

# Start development server
bun run dev
```

## Project Structure

```
src/
├── App.jsx          # Main app component with sections template
├── main.jsx         # React entry point with providers
└── wagmi.js         # Wagmi configuration
```

## Design System

The template includes a complete dark theme design system:
- Color palette optimized for dark mode
- Reusable card components
- Success/error message styling
- Form input styling
- Button states (normal, disabled, loading)

## Sections Template

The App.jsx includes a two-column grid layout with:
- Section One: Example with input, button, loading states
- Section Two: Empty section ready for customization

All sections include:
- Wallet connection check
- Loading states
- Error handling
- Success messages

## Customization

Replace the placeholder sections in `App.jsx` with your Farcaster-specific logic:
- Fetch Farcaster user data
- Create casts
- Interact with channels
- Build frames
- etc.

## Built From

This template was extracted from the Lens Manager playground, keeping only the wallet connection infrastructure and removing all Lens-specific code.
