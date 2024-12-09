import { Question } from "../../../../types/entityTypes";
import "../userProfileView.css";

/**
 * A props type for the vote card component
 */
interface VoteCardProps {
    likedQuestion: Question;
}

/**
 * A component that renders a vote card on the user profile page
 * @param param0 A props object that contains a question
 * @returns 
 */
const VoteCard = ({ likedQuestion }:VoteCardProps) => {
    return (
        <div className="col-12 mb-3 qCard">
            <div className="card shadow-sm">
                <div className="card-body">
                <h4 className="card-title green fw-bold">{likedQuestion.title}</h4>
                <p className="card-text">Number of total votes: {likedQuestion.votes}</p>
            </div>
            </div>
        </div>
    );
};

export default VoteCard;
