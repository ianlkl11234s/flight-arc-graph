# Flight Arc

**Real flights around the world's airports, drawn as light on a 3D map.**

Pick an airport and watch a day of takeoffs and landings. Combine airports, compare dates, or record the view as a video.
It runs in your browser. It is free, and you don't need to sign up.

### [▶ Open the map](https://flight-arc.itsmigu.com/)

The interface is in Chinese. It works best on a computer.

**English** · [繁體中文](README.zh-TW.md) · [Changelog](docs/changelog.md) (in Chinese) · [Report a problem](https://github.com/ianlkl11234s/flight-arc-graph/issues)

[![Flight paths around Taiwan drawn as glowing lines](screenshots/capture-all-taiwan.png)](https://flight-arc.itsmigu.com/)

## How much is on the map

| What | How much |
|---|---|
| Recorded flights | About 126,000 |
| Airports with flight paths | About 3,800 |
| Days with data | 57, between 17 February and 25 October 2026 |

Coverage as of 20 November 2026. **Most airports have only one day of data**, 18 February 2026. Major airports in Taiwan, Japan, Hong Kong and South Korea have more. See the [full coverage table](docs/TECHNICAL.md#軌跡資料量track-coverage) (in Chinese).

## Start here

| You want to | Go to |
|---|---|
| See a day at Taiwan's busiest airport | [Open the map](https://flight-arc.itsmigu.com/), which starts at Taoyuan (TPE) |
| Look up one airport's flights, airlines and aircraft | [Airport pages](https://flight-arc.itsmigu.com/airports/) |
| Read what the data shows, such as flights during a typhoon | [Articles](https://flight-arc.itsmigu.com/notes/) (in Chinese) |

## What you can do

- **Explore**: find airports on a globe. Color shows how complete the data is, and size shows how busy the airport was.
- **Combine airports**: search by name, city, country or code, then view several airports together.
- **Play back a day**: watch flights move, and select one to follow it.
- **Compare dates**: put different days on the same map, such as before and during a typhoon.
- **Filter and count**: by airline, aircraft type, purpose or flight time.
- **See airspace**: show restricted and controlled areas in 3D.
- **Change the map**: center it on one airport, so that distance and direction from it are correct.
- **Record**: set camera moves and export a video of up to 4K.
- **Share**: copy a link that opens the same view.

![Flight paths passing through restricted airspace around Taiwan](screenshots/capture-airspace.png)

## Before you use the data

- **This is not live.** It shows recorded flights from chosen dates.
- **Blank does not mean no flights.** It means we did not collect that airport or date.
- **Airport totals can mislead.** An airport may show only flights linked to another airport we collected. Check the color on the map first.
- **Phones have fewer features.** Use a computer for analysis and recording.

Don't use this map for navigation or flight planning.

## Where the data comes from

| Data | Source |
|---|---|
| Flight paths | Flightradar24 API |
| Airspace snapshots | OpenSky Network |
| Restricted and controlled airspace | OpenAIP (CC BY-NC-SA 4.0, non-commercial use only) |
| Base maps | Mapbox, OpenStreetMap |

## How it works

- **One airport, one day, one file.** Flight paths are split by airport and date, so choosing a busy airport doesn't download every day we have. See [`flightLoader.ts`](src/data/flightLoader.ts).
- **Wide views use a lighter copy.** Region and world views read a simplified file, not every full path.
- **Memory has a limit.** The site counts path points, not files, because one busy day can be far larger than another. When the limit is reached, it drops the data you used longest ago.
- **Late answers are thrown away.** If you switch airports quickly, the site cancels the old request, so it can't replace your new choice.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or later and a [Mapbox access token](https://account.mapbox.com/access-tokens/).

1. Download the code and install packages.

   ```bash
   git clone --depth 1 https://github.com/ianlkl11234s/flight-arc-graph.git
   cd flight-arc-graph
   npm ci
   cp .env.example .env
   ```

2. Open `.env` and put your Mapbox token in `VITE_MAPBOX_TOKEN`. Leave the other values empty.
3. Start the site, then open the address it prints, usually <http://localhost:5173>.

   ```bash
   npm run dev
   ```

Flight paths are not in this repository. The site reads them from our storage.

Built with React, TypeScript, Vite, Mapbox GL JS and Three.js. For data loading, performance and deployment, see the [technical guide](docs/TECHNICAL.md) (in Chinese).

## License

The code uses the [MIT License](LICENSE). You are free to use and change it.

**The MIT License does not cover the data.** Each source sets its own terms, and some do not allow commercial use or sharing.

---

A personal project by Migu. Say hello on [Threads](https://www.threads.com/@ianlkl1314). To draw large numbers of paths on your own globe, see [Globe Custom Layers](https://github.com/ianlkl11234s/globe-custom-layers).
