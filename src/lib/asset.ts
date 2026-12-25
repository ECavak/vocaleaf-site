/** A file in `public/`, under whatever base path the site is served from. */
export const asset = (path: string) => import.meta.env.BASE_URL + path
