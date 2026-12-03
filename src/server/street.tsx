import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { IPost } from "../../type";

export const getStreetByWard = async (wardId: string) => {
  const wardRef = doc(db, "ward", wardId);
  const streetQuery = query(
    collection(db, "street"),
    where("ward", "==", wardRef)
  );
  const streets = await getDocs(streetQuery);
  return streets;
};

export const getStreetById = async (id?: string) => {
  const street = await getDoc(doc(db, "street", `${id}`));
  return street.data()?.name;
};
