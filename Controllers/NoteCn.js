import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import fs from "fs";
import { __dirname } from "../app.js";
import Note from "../Models/NoteMd.js";

export const create = catchAsync(async (req, res, next) => {
  const note = await Note.create({ userId: req.userId, ...req.body });
  res.status(201).json({
    success: true,
    data: note,
  });
});

export const getAll = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Note, req?.query, req?.role)
    .addManualFilters(req.role == "admin" ? {} : { userId: req.userId })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();
  const result = await features.execute();
  return res.status(200).json(result);
});

export const getOne = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Note, req?.query, req?.role)
    .addManualFilters(
      req.role == "admin"
        ? { _id: req.params.id }
        : { _id: req.params.id, userId: req.userId }
    )
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();
  const result = await features.execute();
  return res.status(200).json(result);
});

export const update = catchAsync(async (req, res, next) => {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  return res.status(200).json({
    success: true,
    data: note,
  });
});

export const remove = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const note = await Note.findByIdAndDelete(id);
  if (!note) {
    return next(new HandleERROR("Note not found", 404));
  }
  return res.status(200).json({
    success: true,
    data: null,
    message: "Note deleted successfully",
  });
});
