const { USDT_NETWORK, USDT_RECEIVING_ADDRESS, USDT_AMOUNT } = process.env
const amount = Number(USDT_AMOUNT)
const checks = {
  supportedExampleNetwork: USDT_NETWORK === 'TRC20',
  plausibleTronAddress: /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(USDT_RECEIVING_ADDRESS || ''),
  controlledPositiveAmount: Number.isFinite(amount) && amount > 0,
}
console.log(JSON.stringify(checks, null, 2))
if (Object.values(checks).includes(false)) process.exitCode = 1
