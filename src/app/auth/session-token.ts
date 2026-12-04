// Authentication belongs to this page instance, not persistent browser storage.
let token = '';
export function getSessionToken(): string { return token; }
export function setSessionToken(value: string): void { token = value; }
export function clearSessionToken(): void { token = ''; }
