# United Against Poverty · UAP site

One static site for the UAP desk, published with GitHub Pages:

- `index.html`: home page and watchlist
- `desk/`: the UAP Terminal Desk Newsletter (Home, Read, Watchlist, Futures, Calendar, Scenarios, ...)
- `geopolicy/`: the Geopolicy Reader (central banks, hedge-fund positioning, flow map) and UAP Flex (liquidity scan and the rotating paper portfolio)
- `data/*.json`: the latest desk read, written by the two scheduled runs each weekday (London open, US open); `flow.json` and `flex.json` feed `geopolicy/`
- `pine/UAP_Desk_Engine.pine`: the UAP Desk Engine for TradingView (Pine Script v6), shown with Copy and Download on the Desk page's Learn tab (`desk/#pinecode`); the master copy lives in `UAP\engine`
- `assets/`: logo, fonts, book cover and PDF
- `.github/workflows/discord.yml`: posts each new desk read to the floor traders' Discord channel (needs the `DISCORD_WEBHOOK_URL` repository secret)

