import { REACT_APP_API_URL, api } from "./config";
import { TagResponseType } from "../types/entityTypes";

const TAG_API_URL = `${REACT_APP_API_URL}/tag`;

/**
 * A function to retrieve all tags with their corresponding question numbers
 * @returns A map of all tags with their question counts
 */
const getTagsWithQuestionNumber = async (): Promise<TagResponseType[]> => {
  try {
    const res = await api.get(`${TAG_API_URL}/getTagsWithQuestionNumber`);
    if (res.status !== 200) {
      throw new Error("Error when fetching tags with question number");
    }
    return res.data;
  } catch (error) {
    console.error("Error fetching tags:", error);
    throw error;
  }
};

export { getTagsWithQuestionNumber };
