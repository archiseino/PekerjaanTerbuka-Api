export type RefreshAuthenticationInput = {
  refreshToken: string;
};

export type SignInput = {
  email: string;
  password: string;
};

export type AuthenticationRecord = {
  id: string;
  token: string;
};

export type AuthenticationResponse = {
  id: string;
  token: string;
};

export type SignResponse = {
  accessToken: string;
  refreshToken: string;
};

export type RefreshAuthenticationResponse = {
  accessToken: string;
};
