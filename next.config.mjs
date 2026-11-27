/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*": {
        // Run the Tailwind loader only on plain CSS. CSS Modules
        // (*.module.css) must keep Turbopack's built-in module handling,
        // otherwise their class exports resolve to `undefined`.
        condition: {
          all: [
            { path: /\.css$/ },
            { not: { path: /\.module\.css$/ } },
          ],
        },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
