import jwt from "jsonwebtoken";
const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;
const refreshTokenSecret = process.env.ACCESS_TOKEN_SECRET;

// access token
export const signAccessToken = (user) => {
  const accessToken = jwt.sign(user.toObject(), accessTokenSecret, {
    expiresIn: process.env.ACCESS_EXPIRE_TIME + "h",
  });
  return accessToken;
};

// refresh token
export const signRefreshToken = (user) => {
  const refreshToken = jwt.sign(user.toObject(), refreshTokenSecret, {
    expiresIn: process.env.REFRESH_EXPIRE_TIME + "d",
  });
  return refreshToken;
};

// verify token
export const verifyRefreshToken = (token) => {
  const decoded = jwt.verify(token, refreshTokenSecret);
  return decoded;
};
