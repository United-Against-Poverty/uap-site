# United Against Poverty · UAP site

One static site for the UAP desk, published with GitHub Pages:

- `index.html`: home page and watchlist
- `desk/`: the UAP Terminal Desk Newsletter (Home, Read, Watchlist, Futures, Calendar, Scenarios, ...)
- `geopolicy/`: the Geopolicy Reader (central banks, hedge-fund positioning, flow map) and UAP Flex (liquidity scan and the rotating paper portfolio)
- `data/*.json`: the latest desk read, written by the two scheduled runs each weekday (London open, US open); `flow.json` and `flex.json` feed `geopolicy/`
- `assets/`: logo, fonts, book cover and PDF
- `.github/workflows/discord.yml`: posts each new desk read to the floor traders' Discord channel (needs the `DISCORD_WEBHOOK_URL` repository secret)

Learning and review for the UAP time test. Practice scenarios, not trade calls. Not financial advice.
