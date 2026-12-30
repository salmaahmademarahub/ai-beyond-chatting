# AI Beyond Chatting · Learning Hub

Run it with `python3 serve.py`, then open http://localhost:8765. Nothing to install.

- `docs/` is the whole website. `docs/js/components/` has one file per screen; the resource list is at the top of `Main.js`.
- Sign-ups are saved to `signups.csv` next to `serve.py`. It holds personal data, so keep it private.
- Every resource has its own link, such as `#/resource/time`.

## Connect your Google Sheet

1. Create a Google Sheet. In its menu choose Extensions > Apps Script.
2. Delete what is there, paste in everything from `google-sheet-script.gs`, and save.
3. Choose Deploy > New deployment. Click the gear and pick Web app. Set "Execute as" to **Me** and "Who has access" to **Anyone**, then click Deploy.
4. Approve the access request. Google may warn that the app isn't verified, because it is your own script; continue only if the project is the one you just made.
5. Copy the web app address, which ends in `/exec`, and paste it into `docs/js/config.js`.

"Anyone" lets visitors send a sign-up. It does not let them see the sheet, so keep the sheet itself unshared.
If you change the script later, use Deploy > Manage deployments > Edit > New version, so the address stays the same.

## Put it online

The website is the `docs/` folder, which GitHub Pages can publish as it is.

1. In the repository on GitHub, open Settings > Pages.
2. Under "Build and deployment", choose "Deploy from a branch", then branch `main` and folder `/docs`. Save.
3. When the address appears, download a PDF there with your own email and check that a row lands in the "Sign-ups" tab.

If a sign-up can't be saved, the visitor sees an error and the PDF doesn't download.
