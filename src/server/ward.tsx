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

export const getWardByDistrict = async (districtId: string) => {
  const districtRef = doc(db, "district", districtId);
  const wardQuery = query(
    collection(db, "ward"),
    where("district", "==", districtRef)
  );
  const wards = await getDocs(wardQuery);
  return wards;
};

export const getWardById = async (id?: string) => {
  const ward = await getDoc(doc(db, "ward", `${id}`));
  return ward.data()?.name;
};
