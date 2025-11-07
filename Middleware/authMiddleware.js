import jwt from "jsonwebtoken";

const Acces_Token_Secret = process.env.ACCESS_TOKEN_SECRET;
const authMiddleWare = (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  if (!token) return res.status(400).json({ message: "Token not found" });
  // verify token
  const decoded = jwt.decode(token);

  console.log(decoded);
  req.customer = decoded;
  next();
};

export default authMiddleWare;
