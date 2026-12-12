export function formatSlug(value: string) {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '') // strip characters other than letters, numbers, spaces, hyphens
        .replace(/\s+/g, '-')         // convert spaces to hyphens
        .replace(/-+/g, '-')         // collapse multiple hyphens into one
        .replace(/^-+|-+$/g, '');     // trim leading and trailing hyphens
}