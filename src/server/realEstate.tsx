import {
  QueryConstraint,
  QueryFieldFilterConstraint,
  addDoc,
  collection,
  doc,
  endAt,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  startAt,
  where,
} from "firebase/firestore";
import { db, storage } from "../firebase/config";
import { IPost, IPostDetailManagement, IPostEdit, IPrice } from "../../type";

export const getAllAvailableRealEstate = async ({
  postType,
  categoryType,
  city,
  searchWord,
}: {
  postType?: number;
  categoryType?: number;
  city?: number;
  searchWord?: string | null;
}) => {
  const searchParams: QueryConstraint[] = [];
  postType && searchParams.push(where("realEstatePostTypeId", "==", postType));
  categoryType &&
    searchParams.push(where("realEstateCategoryId", "==", categoryType));
  city && searchParams.push(where("areaProvinceId", "==", city));

  const queryRef = query(
    collection(db, "realEstatePost"),
    orderBy("activedDate"),
    where("postStatus", "==", 1),
    ...searchParams
  );
  const doc = await getDocs(queryRef);

  return doc;
};

export const getAllRealEstateByUser = async ({
  userId,
  postType,
  categoryType,
  city,
}: {
  userId: string;
  postType?: number;
  categoryType?: number;
  city?: number;
}) => {
  const searchParams: QueryConstraint[] = [];
  postType && searchParams.push(where("realEstatePostTypeId", "==", postType));
  categoryType &&
    searchParams.push(where("realEstateCategoryId", "==", categoryType));
  city && searchParams.push(where("areaProvinceId", "==", city));

  const queryRef = query(
    collection(db, "realEstatePost"),
    orderBy("activedDate", "asc"),
    where("postUser", "==", doc(db, "user", userId)),
    ...searchParams
  );
  const postDoc = await getDocs(queryRef);

  return postDoc;
};

export const getTotalRealEstate = async () => {
  const totalElement = await getCountFromServer(
    collection(db, "realEstatePost")
  );
  return totalElement.data().count;
};

export const getLastestRealEstate = async () => {
  const queryRef = query(
    collection(db, "realEstatePost"),
    orderBy("activedDate", "desc"),
    limit(3)
  );
  const postDoc = await getDocs(queryRef);
  return postDoc;
};

export const getRealEstate = async (id?: string) => {
  const reaEstate = await getDoc(doc(db, "realEstatePost", `${id}`));
  return { ...(reaEstate.data() as IPostEdit), id };
};

export const getRealEstateForChart = async () => {
  const now = new Date();
  const date = new Date();
  const prevDate = new Date(date.setMonth(date.getMonth() - 5));

  const queryRef = query(
    collection(db, "realEstatePost"),
    orderBy("activedDate", "asc"),
    where("activedDate", "<=", now),
    where("activedDate", ">=", prevDate)
  );
  const reaEstate = await getDocs(queryRef);
  return reaEstate;
};

// update real estate
export const addRealEstate = async (data: any) => {
  await addDoc(collection(db, "realEstatePost"), data);
};
