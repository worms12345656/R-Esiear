import {
  DocumentReference,
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { IPrice } from "../../type";

export const getPrice = async (id?: string) => {
  const price = await getDoc(doc(db, "realEstatePrice", `${id} || "id`));
  return { ...price.data(), id: price.id } as unknown as IPrice;
};

export const getPriceByDoc = async (doc: DocumentReference) => {
  const price = await getDoc(doc);
  return price;
};

export const addPrice = async (data: IPrice) => {
  const priceRef = await addDoc(collection(db, "realEstatePrice"), data);
  return priceRef;
};
export const updatePrice = async (
  priceDoc: DocumentReference,
  data: IPrice
) => {
  const priceRef = await setDoc(priceDoc, data);
  return priceRef;
};
