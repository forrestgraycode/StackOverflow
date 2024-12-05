import { useState, useEffect } from "react";
import { useAuth } from "../tool/AuthContext";
import { getUserProfileQuestions } from "../services/userService";
import { Question } from "../types/entityTypes";

export const useUserProfileQuestions = () => {
  const { user } = useAuth();
  const [questions, setQuestions] = useState<Question[]>([]);
  console.log("Hook user: ", user);

  const fetchQuestions = async () => {
    if (!user) {
      return;
    }

    try {
      const response = await getUserProfileQuestions(user.username, user._id);
      if (response && response.data) {
        const questions = response.data;
        setQuestions(questions);
      }
    } catch (err: any) {
        console.error("Error feetching questions: ", err.message);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  useEffect(() => {
    console.log("Questions: ", questions);
  }, [questions]);

  return { user, questions, setQuestions };
};
