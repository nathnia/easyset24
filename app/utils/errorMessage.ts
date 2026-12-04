export const errorMessage = (e: any, fallback: string): string =>
  e?.data?.statusMessage || e?.statusMessage || fallback;