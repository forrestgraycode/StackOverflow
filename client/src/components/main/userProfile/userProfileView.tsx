import { useUserProfileQuestions } from "../../../hooks/useUserProfileQuestions";

const UserProfileView = () => {
    const { questions, user } = useUserProfileQuestions();
    return <div> User Profile! </div>;
}

export default UserProfileView