export interface MockUser {
  displayName: string;
  email: string;
  photoURL: string;
}

// Inline SVG avatar so profile image works offline with zero external requests
const DEMO_AVATAR = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f2957"/><stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient></defs>
    <rect width="96" height="96" rx="48" fill="url(#g)"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#f0f9ff" font-family="system-ui,sans-serif" font-size="34" font-weight="500">AL</text>
  </svg>`
)}`;

// BACKEND INTEGRATION POINT: Replace with real Google OAuth sign-in (e.g., Firebase Auth / OAuth 2.0)
export async function signInWithGoogleMock(): Promise<MockUser> {
  await new Promise((r) => setTimeout(r, 950));
  return {
    displayName: 'Alex Lin',
    email: 'alex.lin@example.com',
    photoURL: DEMO_AVATAR,
  };
}

// BACKEND INTEGRATION POINT: Clear auth session token on backend when integrated
export async function signOutMock(): Promise<void> {
  await new Promise((r) => setTimeout(r, 150));
}
