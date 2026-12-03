import { Timestamp } from "firebase/firestore";
import { PostStatus } from "./src/ultils/values";
import { Role } from "./src/utils/constants";

export type Tag = "Bán" | "Cho Thuê" | "Dự Án";

export type NotificationType = "success" | "info" | "warning" | "error";

export interface IPhoto {
  id: number;
  photoLink: string;
  photoName?: string;
}

export interface IPost {
  realEstateTitle: string;
  realEstateDescription?: string;
  appUserId?: number;
  staffId?: number;
  postStatus?: number;
  realEstateCategoryId?: number;
  realEstateSubCategoryId?: number;
  realEstatePostTypeId?: number;
  activedDate: Timestamp;
  realEstateArea?: number;
  realEstateAddress: string;
  postUser: firebase.firestore.DocumentReference;
}

export interface IContract {
  bookDate: Timestamp;
  bookUser: firebase.firestore.DocumentReference;
  postBooked: IPost;
  signedDate: Timestamp;
}

export interface IPostEdit {
  id?: string;
  activedDate: Timestamp;
  areaDistrictId: string;
  areaProvinceId: number;
  areaStreetId: string;
  areaWardId: string;
  areaDetail: string;
  contactEmail: string;
  contactPhone: string;
  images: string[];
  information: firebase.firestore.DocumentReference;
  price: firebase.firestore.DocumentReference;
  contactName: string;
  realEstateTitle: string;
  realEstateDescription?: string;
  realEstateCategoryId?: number;
  realEstatePostTypeId?: number;
  realEstateArea?: number;
  realEstateUnitPrice: number;
  realEstatePrice: string;
}

export interface ILocation {
  id: number;
  realEstateLocationFrontStreetWidth?: string;
  realEstateLocationStreetWidth?: string;
  realEstateLocationHomeNumber?: string;
  realEstateLocationHomeNumberStatus?: string;
  realEstateDirection?: string;
  lat: string;
  lng: string;
  nationId?: number;
}

export interface IContact {
  id: number;
  realEstatePhone: string;
  realEstateEmail: string;
  realEstateContacAddress: number;
  realEstateContactTypeId: number;
}

export interface IInfor {
  id: number;
  realEstateImage: IPhoto[];
  realEstateVideo?: string;
  e;
  realEstateCommonPlace?: number;
  realEstateUtil?: number;
}

export interface IUser {
  id: string;
  address: string;
  dateOfBirth: string;
  email: string;
  firstName: string;
  imageName?: string;
  imageUrl: string;
  lastName: string;
  phoneNumber: string;
  roleId?: Role;
  walletAddress?: string;
}

export interface IPrice {
  realEstateValueSalePrice: string;
  realEstateUnitPrice: number;
  realEstatePlanRentPrice: string;
  realEstatedeposits?: string;
}

export interface IHouse {
  id: number;
  realEstateHouseDirection?: string;
  realEstateBalconyDirection?: string;
  realEstateHouseFurnitureList?: string;
  realEstateHouseFurnitureList?: string;
  realEstateHouseFloors?: string;
  realEstateHouseBedRooms?: string;
  realEstateHouseToilets?: string;
  realEstateHouseKitchen?: string;
  realEstateHouseLivingRoom?: string;
}

export interface ILand {
  id: number;
  realEstateLandRealitySquare?: string;
  realEstateLandDefaultSquare?: string;
  realEstateLandRoadSquare?: string;
  realEstateLandUseSquare?: string;
  realEstateLandRealConstructionSquare?: string;
  realEstateLandLongs?: string;
  realEstateLandWidth?: string;
  realEstateLandShapeName?: string;
}

interface IPostDetailManagement
  extends IPost,
    IInfor,
    IUser,
    ILocation,
    IHouse,
    ILand,
    IPrice {}

interface IPostManagement {
  id: string;
  realEstateTitle: string;
  realEstateDescription: string;
  realEstateAddress: string;
  postStatus: PostStatus;
  realEstateImage: string[];
}

interface IPostShow {
  id: string;
  realEstateArea: number;
  realEstateDescription: string;
  realEstatePrice: string;
  realEstateTitle: string;
  realEstateUnitPrice: number;
  realEstateImage: string[];
}

interface EditableUser extends React.HTMLAttributes<HTMLElement> {
  editing: boolean;
  dataIndex: string;
  title: any;
  inputType: "number" | "text" | "select";
  record: IUserManagement;
  index: number;
  children: React.ReactNode;
}

export interface IAgencyStatic {
  position: string;
  month: string;
  value: number;
}

export interface IPostDetail {
  id: number;
  postTypeId: number;
  realEstateCategoryId: number;
  realEstateLocationId: number;
  realEstateTitle: string;
  realEstateDescription: string;
}
