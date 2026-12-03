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

export const addPostInformation = async (data: any) => {
  const postInformationRef = await addDoc(
    collection(db, "realEstateInformation"),
    data
  );
  return postInformationRef;
};

export const updatePostInformation = async (
  postInformationDoc: DocumentReference,
  data: any
) => {
  const postInformationRef = await setDoc(postInformationDoc, data);
  return postInformationRef;
};

export const getPostInformationByDoc = async (doc: DocumentReference) => {
  const postInformation = await getDoc(doc);
  return postInformation;
};
