# Deploy `dist/` to Netlify

Options:

- From Netlify UI: drag-and-drop the `dist/` folder to your Netlify Sites dashboard.
- Using Netlify CLI (recommended for one-off deploys):

```bash
# install/authorize once
npx netlify-cli login

# deploy the prepared `dist/` folder (interactive first run)
npx netlify-cli deploy --dir=dist --prod
```

Notes:
- `_redirects` and `netlify.toml` are included to support SPA routing.
- If you want, I can run the CLI deploy now — you'll need to authorize via the browser.
