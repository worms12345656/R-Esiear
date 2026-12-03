import {
  QueryConstraint,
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
import { IPost } from "../../type";

export const getContractByUser = async ({ userId }: { userId: string }) => {
  const contractQuery = query(
    collection(db, "realEstateContract"),
    where("bookUser", "==", doc(db, "user", userId))
  );
  const contract = await getDocs(contractQuery);
  return contract;
};

export const getLatestSuccessPost = async () => {
  const now = new Date();
  const date = new Date(now.setDate(0));
  const prevDate = new Date(now.getFullYear(), now.getMonth(), 1);

  const contractQuery = query(
    collection(db, "realEstateContract"),
    orderBy("signedDate"),
    where("signedDate", "<=", date),
    where("signedDate", ">=", prevDate)
  );
  const contract = await getDocs(contractQuery);
  console.log(contract.size);

  return contract;
};
