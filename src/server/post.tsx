import {
  DocumentReference,
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { IPost, IPostManagement } from "../../type";

export const getAllPost = async () => {
  const posts = await getDocs(collection(db, "realEstatePost"));
  return posts;
};

export const getPost = async (postRef: DocumentReference) => {
  const post = await getDoc(postRef);
  return post;
};

export const getDataPost = async (postRef: DocumentReference) => {
  const post = await getDoc(postRef);
  return post.data();
};

export const addPost = async (data: {
  realEstateTitle: string;
  realEstateDescription?: string;
  realEstateCategoryId?: number;
  realEstateSubCategoryId?: number;
  realEstatePostTypeId?: number;
  activedDate?: Date;
  price: DocumentReference;
  realEstateArea?: number;
  realEstateAddress?: string;
  areaDistrictId?: number;
  areaProvinceId?: number;
  areaStreetId?: number;
  areaWardId?: number;
  email?: string;
  lastName?: string;
  phoneNumber?: string;
}) => {
  await addDoc(collection(db, "realEstatePost"), {
    ...data,
    price: data.price,
  });
};

export const updatePost = async (
  postId: string,
  data: {
    realEstateTitle: string;
    realEstateDescription?: string;
    realEstateCategoryId?: number;
    realEstateSubCategoryId?: number;
    realEstatePostTypeId?: number;
    activedDate?: Date;
    price: DocumentReference;
    realEstateArea?: number;
    realEstateAddress?: string;
    areaDistrictId?: number;
    areaProvinceId?: number;
    areaStreetId?: number;
    areaWardId?: number;
    email?: string;
    lastName?: string;
    phoneNumber?: string;
  }
) => {
  await setDoc(doc(db, "realEstatePost", postId), {
    ...data,
  });
};
