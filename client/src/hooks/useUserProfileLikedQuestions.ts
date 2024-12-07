import { useState, useEffect } from "react";
import { getUserProfileLikedQuestions } from "../services/userService";
import { Question } from "../types/entityTypes";
import { useAuth } from "../tool/AuthContext";

export const useUserProfileLikedQuestions = () => {
    const { user } = useAuth();
    const [likedQuestions, setLikedQuestions] = useState<Question[] | []>([]);
    const [loadingLikedQuestions, setLoading] = useState(true);

    useEffect(() => {
        const fetchLikedQuestions = async () => {
        try {
            const response = await getUserProfileLikedQuestions(user?._id as string);
            console.log("inside hook to get the questions", response.data);
            setLikedQuestions(response.data.likedQuestions);
            setLoading(false);
        } catch (error :any) {
            console.error("Error fetching liked questions:", error.message);
            setLoading(false);
        }
        };

        fetchLikedQuestions();
    }, []);

    return { likedQuestions, loadingLikedQuestions };
};
