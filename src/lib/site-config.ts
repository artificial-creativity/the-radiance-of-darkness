/**
 * Public configuration for the static edition.
 *
 * `VITE_TRAILER_URL` is optional and is intentionally not a secret: Vite
 * embeds VITE_* values in the browser bundle. Leave it empty to use a local
 * `public/videos/trailer.mp4` file instead.
 */
const configuredTrailerUrl = import.meta.env.VITE_TRAILER_URL?.trim();

export const siteConfig = {
  trailerUrl:
    configuredTrailerUrl || `${import.meta.env.BASE_URL}videos/trailer.mp4`,
  trailerPoster: `${import.meta.env.BASE_URL}opengraph.jpg`,
} as const;
