# Polygon Area Dissection Board

Build a polygon and inspect its signed edge contributions to the shoelace formula on a coordinate grid.

[Open the browser app](https://surfingcoder.com/apps/polygon-area-dissection-board/)

![Browser capture of the running app](docs/demo.webp)

Use a preset, click a grid location, or type coordinates and add vertices. The last vertex connects back to the first. Select an edge from the list to see its origin triangle. Reverse the order to flip the signed contributions.

## Run locally

Run `python -m http.server 8000` in this directory and open [localhost:8000](http://localhost:8000/). The application uses browser JavaScript with no package installation.

## Verify

Select an edge term, enter new coordinates, and choose **Move vertex** to change the start of that edge while keeping the polygon's vertex order.

Run `node --test` with Node.js 22 or newer.
