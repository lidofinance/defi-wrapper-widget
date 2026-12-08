# 0.6.0

- Improved deposit UI guardrails: deposit is blocked while the vault is in quarantine or when the deposit would receive 0 vault shares, a warning is shown when the vault has less than 0.1 ETH of assets, and all deposit alerts are merged into a single prioritized view
- Dependency housekeeping: updated wagmi, viem, react-query, zod, reef-knot 9 , Lido SDK, react-hook-form and build tooling (vite 8, vitest 5, TypeScript 6)
- `VITE_PORT`, `VITE_BASE_URL`, `VITE_OUT_DIR` are now `PORT`, `BASE_URL`, `OUT_DIR`. Older envs are still supported but are deprecated due to leakage to frontend bundle.
- Fixed strategy exit request edge-case leaving dust after max withdrawal
- Default withdrawal waiting time on the forms is now ~7 days, matching the success message

# 0.5.0

- Added SRI hashes for scripts
- [stvStrategyPool] add deposit warning for healing deposits that do not mint steth shares

- improved withdrawal validation error message
- WalletConnect is disabled when no VITE_WALLETCONNECT_PROJECT_ID is provided
- [stvStrategyPool] fix processable request being disabled on wrong condition
- [stvStrategyPool] fix strategy apy calculation 
- removed deprecated code for GGV strategy pool
- tests and various code improvements

# 0.4.3

- tx error when deposit capacity is full for lido earn strategy
- Fix wallet connections issues 

# 0.4.2
- correct user value calc for disconnected vault state
- display withdrawal requests for stvStrategyPool when below min withdrawal value

# 0.4.1

- update abi to fit mainnet deploy of lido earn strategy adapter
- fix APY fetching and display 

# 0.4.0

- Add functionality to claim distribution rewards for StvStrategyPool
- Fix withdrawal amount calculation for StvStrategyPool to account for disconnected vault state
- Show distribution rewards in vault status all pools
- Show icons for known tokens in vault details

# 0.3.0
- support new strategy type

# 0.2.1
- Fixed a bug for StvStethPool withdrawals where rebalance ration was calculated incorrectly
- Reworked min withdrawal value validation to be sync and be more optimized

# 0.2.0
Removed unused `useURLParams` and `truncateAddress` utilities

# 0.1.0
- Supported StvPool and StvStethPool
