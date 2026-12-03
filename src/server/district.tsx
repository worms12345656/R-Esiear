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

export const getDistrictByCity = async (cityId: number) => {
  const districtQuery = query(
    collection(db, "district"),
    where("city", "==", cityId)
  );
  const districts = await getDocs(districtQuery);
  return districts;
};

export const getDistrictById = async (id?: string) => {
  const district = await getDoc(doc(db, "district", `${id}`));
  return district.data()?.name;
};
