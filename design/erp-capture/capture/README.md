# Automated capture

Takes the showcase screenshots of an EalSuite workspace with Playwright driving the installed Chrome,
in a separate profile. Page area only, 1800×900 at 2× (3600×1800 PNG). The trial banner is hidden and
the sidebar is kept in view when scrolled. Read-only: no saves.

    npm i playwright@1.48.2        # in a scratch folder, copy these three files there
    node login.js                  # you sign in once in the window that opens; it closes itself
    node shoot.js                  # all shots -> design/erp-capture/shots/uae/raw/
    node shoot.js D1,M07 --scale 1 --out ./test   # retake some, small

`shots.js` holds the shot list (URL + read-only steps). Delete the `profile/` folder afterwards: it
holds the signed-in session. For India, copy `shots.js`, change the host in `shoot.js`/`login.js`
and the record ids.
