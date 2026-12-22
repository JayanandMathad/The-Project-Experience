# The Project Experience

[Play the simulator](https://jayanandmathad.github.io/The-Project-Experience/)

Take charge of six fictional projects. Read the charter, meet the stakeholders and decide how to respond to delays, competing priorities and changes in scope. Follow the project in 3D and review your decisions at handover.

Start with Pine Quay, where ferry passengers sometimes pay twice for a ticket. Can you get a valid ticket onto their phones before boarding?

The simulator runs in a browser without registration. Progress is stored locally on this site and device. A different browser or site address starts a separate game.

## Run locally

From the repository root, run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000/). Use an HTTP server so the browser can load JavaScript modules.

Run `node tests/test.mjs` to check decisions, project outcomes, charter roles, handovers, 3D states and restarts.

## Credits

Jayanand Mathad · Independent learning project

The simulator uses [Three.js](vendor/THREE-LICENSE.txt), [DM Sans](fonts/OFL-dm-sans.txt) and [Nunito](fonts/OFL-nunito.txt).
