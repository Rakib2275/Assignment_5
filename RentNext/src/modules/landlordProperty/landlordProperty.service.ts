import { RentalStatus } from "../../../generated/prisma/enums";
import { prisma } from "../../lib/prisma";
import { ICreateProperty } from "./landlordProperty.interface";

const createPropertyIntoDB = async (
  payload: ICreateProperty,
  landlordId: string
) => {
  const property = await prisma.property.create({
    data: {
      ...payload,
      landlordId,
    },
    include: {
      landlord: {
        omit: {
          password: true,
        },
      },
      category: true,
    },
  });

  return property;
};

const getMyPropertiesFromDB = async (landlordId: string) => {
  return prisma.property.findMany({
    where: { landlordId },
    include: {
      category: true,
    },
    orderBy: { createdAt: "desc" },
  });
};

const getMyPropertyByIdFromDB = async (id: string, landlordId: string) => {
  return prisma.property.findFirstOrThrow({
    where: { id, landlordId },
    include: {
      category: true,
    },
  });
};

const getMyRentalRequestsFromDB = async (landlordId: string) => {
  return prisma.rentalRequest.findMany({
    where: {
      property: { landlordId },
    },
    include: {
      property: true,
      tenant: {
        omit: {
          password: true,
        },
      },
      payment: true,
    },
    orderBy: { createdAt: "desc" },
  });
};

const updatePropertyIntoDB = async(id:string,payload:any)=>{
  const updateProperty = await prisma.property.update({
    where: {id},
    data: payload,
    include:{
      landlord : {
        omit: {
          password : true
        }
      }
    }
  })
  return updateProperty
}

const deletePropertyFromDB = async(id:string) =>{
  const deletedProperty = await prisma.property.delete({
    where : {
      id
    }
  })
  return deletedProperty
}

const updateRentalRequestStatusIntoDB = async (
  id: string,
  status: RentalStatus
) => {
  return prisma.rentalRequest.update({
    where: {
      id,
    },
    data: {
      status,
    },
  });
};

export const LandlordPropertyService = {
  getMyPropertiesFromDB,
  getMyPropertyByIdFromDB,
  getMyRentalRequestsFromDB,
    createPropertyIntoDB,
    updatePropertyIntoDB,
    deletePropertyFromDB,
    updateRentalRequestStatusIntoDB
}
