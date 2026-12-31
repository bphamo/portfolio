import { config } from "@/config";

/**
 * Mail apps show "+" literally, so spaces must be %20: no URLSearchParams.
 * Line breaks must be CRLF (RFC 6068).
 */
export function emailLink(fields: { subject?: string; body?: string } = {}): string {
  const query = Object.entries(fields)
    .map(([key, value]) => `${key}=${encodeURIComponent(value.replace(/\r?\n/g, "\r\n"))}`)
    .join("&");
  return `mailto:${config.contactEmail}${query && `?${query}`}`;
}

export const mailto = emailLink();
