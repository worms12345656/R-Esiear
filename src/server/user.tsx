import {
  DocumentReference,
  collection,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { IUser } from "../../type";

export const getAllUser = async () => {
  const users = await getDocs(collection(db, "user"));
  return users;
};

export const getUser = async (id?: string) => {
  const user = await getDoc(doc(db, "user", `${id || "id"}`));
  return { ...user.data(), id: user.id } as unknown as IUser;
};

export const getUserByDoc = async (doc: DocumentReference) => {
  const user = await getDoc(doc);
  return { ...user.data(), id: user.id } as unknown as IUser;
};

export const getTotalUser = async () => {
  const totalElement = await getCountFromServer(collection(db, "user"));
  return totalElement.data().count;
};

export const updateUser = async (id: string, data: IUser) => {
  await setDoc(doc(db, "user", `${id}`), data);
};
