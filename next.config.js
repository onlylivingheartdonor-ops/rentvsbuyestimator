/** @type {import('next').NextConfig} */
const nextConfig = {
  // This calculator now lives on MoneyWise Calculator
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://www.moneywisecalculator.com/tools/rent-vs-buy',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
