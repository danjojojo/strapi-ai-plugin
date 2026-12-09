type AuthHeader = {
  Authorization: `Bearer ${string}`;
  'Content-Type': 'application/json';
}

export function buildAuthHeader(token: string): AuthHeader {
  if (!token) {
    throw new Error('Token must be passed in the authorization header!');
  }

  const headers: AuthHeader = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };

  return headers;
}
