# Wiltshire Websites demos

One Next.js site per top-level folder. Pushing to `main` deploys every folder the push changed.

## Adding a site
1. Add the folder, with `output: "standalone"` in `next.config.ts`.
2. On the server: `/root/add-demo.sh <folder> <port> <subdomain>`.
3. Point the subdomain's DNS at 91.98.199.211, then push.
