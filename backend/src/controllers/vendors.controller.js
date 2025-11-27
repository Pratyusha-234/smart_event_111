import {
  listVendors,
  createVendor,
  getVendor,
  updateVendor,
  deleteVendor,
} from '../services/vendor.service.js';
import { success } from '../utils/response.js';

export const getVendors = async (req, res, next) => {
  try {
    const vendors = await listVendors();
    return success(res, vendors);
  } catch (error) {
    return next(error);
  }
};

export const postVendor = async (req, res, next) => {
  try {
    const vendor = await createVendor(req.body);
    return success(res, vendor, 'Vendor created', 201);
  } catch (error) {
    return next(error);
  }
};

export const getVendorById = async (req, res, next) => {
  try {
    const vendor = await getVendor(req.params.id);
    return success(res, vendor);
  } catch (error) {
    return next(error);
  }
};

export const patchVendor = async (req, res, next) => {
  try {
    const vendor = await updateVendor(req.params.id, req.body);
    return success(res, vendor, 'Vendor updated');
  } catch (error) {
    return next(error);
  }
};

export const removeVendor = async (req, res, next) => {
  try {
    await deleteVendor(req.params.id);
    return success(res, {}, 'Vendor removed', 204);
  } catch (error) {
    return next(error);
  }
};

