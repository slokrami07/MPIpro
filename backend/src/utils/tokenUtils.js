import { randomUUID } from 'crypto';

export const generateToken = () => randomUUID();

export const buildClaimUrl = (token, baseUrl) => {
  return `${baseUrl}/claim/${token}`;
};
