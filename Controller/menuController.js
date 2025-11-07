import { asyncHandler } from "../Utils/asyncHandler.js";
import { uploadToCloudinary } from "../Utils/Cloudinary.js";
import menuModel from "../Models/menu.js";

export const createMenu = asyncHandler(async (req, res) => {
  console.log("/create menu");
  const {
    restaurantId,
    name,
    category,
    price,
    isVeg,
    isNonVeg,
    currency,
    isAvailable,
    preparationTime,
    ingredients,
  } = req.body;

  const result = uploadToCloudinary(req.file.path);
  fs.unlinkSync(req.file.path);

  const menu = new menuModel({
    restaurantId,
    name,
    category,
    price,
    isVeg,
    isNonVeg,
    currency,
    isAvailable,
    preparationTime,
    ingredients,
    imageUrl: result.url,
  });
  await menu.save();

  return res.status(403).json({
    success: true,
    status: "success",
    data: menu,
    message: "Menu created successfully",
  });
});

export const getMenu = asyncHandler(async (req, res) => {
  const menus = await menuModel.find().limit(10);
  if (!menus)
    return res.status(200).json({
      success: true,
      status: "success",
      data: [],
      message: "No Menu Found",
    });
  res.status(200).json({
    success: true,
    status: "success",
    data: menus,
    message: "Menus fetched successfully",
  });
});

export const updateMenuById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const updatedMenu = await menuModel.findByIdAndUpdate(id, req.body, {
    new: true,
  });
  res.status(200).json({
    success: true,
    status: "error",
    data: updatedMenu,
    message: "Menu Updated",
  });
});

export const deleteMenuById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deletedMenu = await menu.findByIdAndDelete(id);
  res.status(200).json({
    success: true,
    status: "success",
    data: deletedMenu,
    message: "Menu deleted",
  });
});

export const getMenuByRestaurant = asyncHandler(async (req, res) => {
  const { restaurantId } = req.params;

  const menus = await menuModel.find({ restaurantId: restaurantId });
  if (!menus) return res.status(404).json({ message: "Not found" });

  return res.status(200).json({ data: menus });
});

export const getPaginatedMenu = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page);
  const limit = parseInt(req.query.limit);

  const skip = (page - 1) * limit;

  const menus = await menuModel.find({}).skip(skip).limit(limit);

  return res.status(200).json({
    success: true,
    status: "success",
    data: menus,
    message: "Menus fetched successfully",
    page: page,
    limit: limit,
  });
});
