import { REACT_APP_API_URL, api } from "./config";
import { AnswerType, AnswerResponseType } from "../types/entityTypes";

const ANSWER_API_URL = `${REACT_APP_API_URL}/answer`;

/**
 * Function to send a new answer to the backend for persistence
 * @param uid the user's uid
 * @param qid the qid of the question for the new answer
 * @param ans the new answer
 * @returns A promise containing an answer response
 */
const addAnswer = async (
  uid: string,
  qid: string,
  ans: AnswerType
): Promise<AnswerResponseType> => {
  const data = { qid: qid, ans: ans };
  try {
    const res = await api.post(`${ANSWER_API_URL}/addAnswer/${uid}`, data);
    if (res.status !== 200) {
      throw new Error("Error while creating a new answer");
    }
    return res.data;
  } catch (error) {
    console.error("Error adding answer:", error);
    throw error;
  }
};

export { addAnswer };
