import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { LandlordPropertyService } from "./landlordProperty.service";

const getMyProperties = catchAsync(async (req, res) => {
  const result = await LandlordPropertyService.getMyPropertiesFromDB(req.user!.id);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Properties retrieved successfully",
    data: result,
  });
});

const getMyRentalRequests = catchAsync(async (req, res) => {
  const result = await LandlordPropertyService.getMyRentalRequestsFromDB(req.user!.id);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Rental requests retrieved successfully",
    data: result,
  });
});

const getMyPropertyById = catchAsync(async (req, res) => {
  const result = await LandlordPropertyService.getMyPropertyByIdFromDB(
    req.params.id as string,
    req.user!.id
  );

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Property retrieved successfully",
    data: result,
  });
});

const createProperty = catchAsync(async (req, res) => {
  const result = await LandlordPropertyService.createPropertyIntoDB(
    req.body,
    req.user!.id
  );

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "Property created successfully",
    data: result,
  });
});

const updateProperty = catchAsync(async (req, res) => {
  const result = await LandlordPropertyService.updatePropertyIntoDB(
    req.params.id as string,
    req.body
  );

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Property updated successfully",
    data: result,
  });
});


const deleteProperty = catchAsync(async (req, res) => {
  const result = await LandlordPropertyService.deletePropertyFromDB(
    req.params.id as string
  );

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Property deleted successfully",
    data: result,
  });
});

const updateRentalRequestStatus = catchAsync(async (req, res) => {
  const result = await LandlordPropertyService.updateRentalRequestStatusIntoDB(
    req.params.id as string,
    req.body.status
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Rental request updated successfully",
    data: result,
  });
});


export const LandlordPropertyController = {
  getMyProperties,
  getMyPropertyById,
  getMyRentalRequests,
  createProperty,
  updateProperty,
  deleteProperty,
  updateRentalRequestStatus
};