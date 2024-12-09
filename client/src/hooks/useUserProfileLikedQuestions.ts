import { useState, useEffect } from "react";
import { getUserProfileLikedQuestions } from "../services/userService";
import { Question } from "../types/entityTypes";
import { useAuth } from "../tool/AuthContext";

/**
 * A hook that handles fetching a user's liked questions for their profile
 * @returns A list of questions
 */
export const useUserProfileLikedQuestions = () => {
    const { user } = useAuth();
    const [likedQuestions, setLikedQuestions] = useState<Question[] | []>([]);
    const [loadingLikedQuestions, setLoading] = useState(true);

    /**
     * Fetches for liked questions when the hook is instantiated
     */
    useEffect(() => {
        const fetchLikedQuestions = async () => {
        try {
            const response = await getUserProfileLikedQuestions(user?._id as string);
            setLikedQuestions(response.data.likedQuestions);
            setLoading(false);
        } catch {
            console.error("Error fetching liked questions");
            setLoading(false);
        }
        };

        fetchLikedQuestions();
    });

    return { likedQuestions, loadingLikedQuestions };
};
