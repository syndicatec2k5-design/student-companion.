# Campus directory

Campus maps combines two separate sources:

- `src/data/campus-sources.ts`: official university guides and campus-specific links where a source identifies the campus. Link labels say when a guide applies at university level. These links do not depend on Overpass.
- `src/lib/osm-places.ts`: live OpenStreetMap results around an approximate campus centre. They can include places off campus and may omit facilities. Access restrictions, current opening hours and exact entrances must be confirmed with the university or venue.

When adding or correcting a campus, check the university's name and address with an official source and record the location source. Add an exact key matching the campus selector if an official guide or library branch specifically covers that campus. Do not make up a building pin, branch name or operating hours. Regional study centres and satellite sites may exist beyond the current selector; the official guides cover gaps better than an inferred pin.

Test a campus switch on a narrow screen, including one institution with several campuses. Simulate Overpass failing and check that the official guide links still work. Use the map's OpenStreetMap link to report missing places upstream.

## Campus-area research

`src/data/campus-areas-{west,east,gauteng}.ts` covers all campuses currently selectable in the app. The official campus link supports each locality; every place links to a university, municipality, service provider or operator. The wider-area references are not a promise of proximity, transport time, opening hours, accessibility or service availability. This is a curated starting directory, not an exhaustive roster of South African teaching sites, regional centres, or community facilities.

The isolated Vercel test build selects Nitro when `VERCEL=1`, is marked noindex, and does not run the owner's advertising scripts. The ordinary build still targets the existing Cloudflare setup.
