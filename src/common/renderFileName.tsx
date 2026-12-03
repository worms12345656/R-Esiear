import { v4 as uuidv4 } from "uuid";

const renderFileName = (name: string) => {
  const index = name.lastIndexOf(".");
  return name.slice(0, index) + uuidv4() + name.slice(index, name.length);
};

export default renderFileName;
