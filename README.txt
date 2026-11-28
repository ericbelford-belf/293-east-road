293 East Road Property Archive
GitHub Pages static export

This package contains the complete website from published version 1, exported
November 27, 2026. All HTML, CSS, JavaScript, photographs, aerial imagery, parcel
artwork and the 3D lidar data used by the site are bundled locally.

Publish on GitHub Pages

1. Extract this ZIP.
2. Copy its contents to the root of your GitHub repository, with index.html,
   .nojekyll and the assets folder at that level. Commit the files to main.
3. In the repository, open Settings > Pages. Choose Deploy from a branch,
   select main and / (root), then save.
4. Open the URL shown in Pages after deployment completes.

The files are ready to serve directly. Relative paths support both a repository
URL and a custom domain. The empty .nojekyll file enables direct static hosting.

Package contents

index.html                  Main website
style.css                   Website styles
records.js                  Property research, citations and record tabs
atlas.js                    Aerial year selector and comparison slider
model.html, model.js        Interactive 3D viewer
assets/east-road.jpg        House photograph
assets/aerial-1990s.jpg     Historical aerial image
assets/aerial-2021.jpg      2021 aerial image
assets/aerial-2025.jpg      2025 aerial image
assets/parcels.svg          Two-parcel illustration
assets/lidar.bin            27,035 measured 3D points, including RGB colors

For local preview, serve the extracted folder with a static HTTP server. The
3D viewer loads its binary through fetch and needs an HTTP or HTTPS origin.

Source citations, linked documents and the optional ArcGIS satellite viewer
open online. Credits and source links are preserved in the website.

GitHub Pages setup documentation
https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site