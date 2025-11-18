
export function extractToken(authHeader: string): string {
  if (!authHeader) return "";
  return authHeader.startsWith("Bearer ")
    ? authHeader.substring(7)
    : authHeader;
}