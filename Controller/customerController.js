import customerModel from "../Models/customer.js";
import { asyncHandler } from "../Utils/asyncHandler.js";
import bcrypt from "bcryptjs";

import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../Utils/GenerateTokens.js";

const options = {
  httpOnly: true,
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const getAllCustomer = async (req, res) => {
  const customers = await customerModel.find().select("name email phone");
  if (!customers.length)
    return res.status(200).json({
      success: true,
      status: "success",
      data: customers,
      message: "No Users",
    });

  res.status(200).json({
    success: true,
    status: "success",
    data: customers,
    message: "customers fetched successfully",
  });
};

export const createCustomer = asyncHandler(async (req, res) => {
  const { name, phone, email, address, password } = req.body;
  // validate user data
  if (!name || !phone || !password) {
    res.status(401).json({ message: "Invalid credentials" });
  }

  const existCustomer = await customerModel.findOne({ phone });
  if (existCustomer)
    return res.status(400).json({
      success: false,
      status: "error",
      error: {
        code: "ACCOUNT_ALREADY_EXIST",
        message: "Account already exist",
      },
    });

  //  hash passowrd
  const hashed = await bcrypt.hash(password, 10);

  const customer = await customerModel.create({
    name,
    phone,
    email: email || "",
    address: address || "",
    password: hashed,
  });

  // generate access token and refresh token
  const accessToken = signAccessToken(customer);
  const refreshToken = signRefreshToken(customer);
  customer.refreshToken = await bcrypt.hash(refreshToken, 10);

  await customer.save();
  const cus = customer.toObject();
  delete cus.password;
  delete cus.refreshToken;

  res.cookie("refreshToken", refreshToken, options);
  res.status(201).json({
    success: true,
    status: "success",
    data: cus,
    accessToken: accessToken,
    message: "Account created successfully",
  });
});

export const CustomerLogin = asyncHandler(async (req, res) => {
  const { phone, password } = req.body;

  let customer = await customerModel.findOne({ phone });
  // check if customer registered
  if (!customer) {
    res.status(400).json({ message: "Invalid credentials" });
  }

  const valid = await bcrypt.compare(password, customer.password);
  if (!valid) return res.status(400).json({ message: "Invalid password" });

  // generate tokens
  const accessToken = signAccessToken(customer);
  const refreshToken = signRefreshToken(customer);

  const hashToken = await bcrypt.hash(refreshToken, 10);

  await customerModel.findOneAndUpdate({ phone }, { refreshToken: hashToken });

  customer = customer.toObject();
  delete customer.password;
  delete customer.refreshToken;
  res.cookie("refreshToken", refreshToken, options);
  res.status(200).json({
    success: true,
    status: "success",
    data: customer,
    accessToken: accessToken,
    message: "login successfully",
  });
});

export const updateCustomer = async (req, res) => {
  try {
    const updatedCustomer = await customer.findByIdAndUpdate(
      req.params.id,
      req.body
    );
    if (!updatedCustomer.length)
      return res.status(400).json({ message: "customer not found" });

    res.status(300).json(updatedCustomer);
  } catch (err) {
    res.status(500).json({ error: err });
  }
};

export const deleteCustomer = async (req, res) => {
  try {
    const deletedCustomer = await customer.findByIdAndDelete(req.params.id);
    if (!deletedCustomer.length)
      return res.status(400).json({ message: "customer not found" });
    res.status(300).json({ message: "customer deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const refreshToken = asyncHandler(async (req, res) => {
  if (!req.cookies.refreshToken)
    return res.status(401).json({ message: "refresh token null" });

  //  decode customer info
  const decoded = await verifyRefreshToken(req.cookies.refreshToken);

  if (!decoded)
    return res.status(400).json({ message: "inavlid token or expired token" });

  const customer = await customerModel.find(decoded._id);

  // check token validity
  const validToken = await bcrypt.compare(
    req.cookies.refreshToken,
    customer.refreshToken
  );
  if (!validToken) return res.status(400).json({ message: "Invalid Token" });

  const accessToken = signAccessToken(customer);
  const refreshToken = signRefreshToken(customer);

  const hashtoken = await bcrypt.hash(refreshToken, 10);
  await customerModel.findByIdAndUpdate(
    { _id: customer._id },
    { refreshToken: hashtoken }
  );
  res.cookie("refreshToken", refreshToken, options);
  res.status(200).json({
    success: true,
    status: "success",
    accessToken: accessToken,
    data: customer,
  });
});

export const customerLogout = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.status(200).json({ message: "Alreday logged out" });

  const decoded = verifyRefreshToken(token);
  if (!decoded) return res.status(400).json({ message: "Invalid token" });

  await customerModel.findByIdAndUpdate(
    { _id: decoded._id },
    { refreshToken: null }
  );

  return res.status(200).json({ message: "Logged out succcessfully" });
});
