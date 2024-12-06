import { useState, useEffect } from "react";
import { useAuth } from "../tool/AuthContext";
import { deleteUserQuestion, getUserProfileQuestions } from "../services/userService";
import { Question } from "../types/entityTypes";

/**
 * A hook that handles fetching questions for the user profile page
 * @returns An object containing the user, questions, and the setter functions.
 */
export const useUserProfileQuestions = () => {
  const { user } = useAuth();
  const [questions, setQuestions] = useState<Question[] | []>([]);
  const [loading, setLoading] = useState<true | false>(true);

  /**
   * Fetches the questions from the backend and sets them into state
   * @returns void
   */
  const fetchQuestions = async () => {
    if (!user) {
      return;
    }

    try {
      const response = await getUserProfileQuestions(user.username, user._id);
      if (response && response.data) {
        const questionsData = response.data;
        setQuestions(questionsData.questions);
        setLoading(false);
        console.log(questions);
      }
    } catch (err: any) {
        console.error("Error feetching questions: ", err.message);
    }
  };
  
  /**
   * Handles the deletion of a question that's executed from the user profile
   * @param qid the id of the question to delete
   * @param userId the id of the user for route validation on the backend
   */
  const handleDeleteQuestion = async (qid: string, userId:string) => {
    try {
        const response = await deleteUserQuestion(userId, qid)
        if (response.success) {
            setQuestions(questions.filter((question) => question._id !== qid));
        }
    } catch (err: any) {
        console.error("Error deleting question: " , err.message);
    }
  }

  /**
   * Ensures that questions are fetched when the hook is instantiated
   */
  useEffect(() => {
    fetchQuestions();
    console.log("LET'S GET THE QUESTIONS");
  }, []);

  return { user, questions, setQuestions, loading, handleDeleteQuestion };
};
