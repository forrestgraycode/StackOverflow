import { Question } from "../../../../types/entityTypes";
import "../userProfileView.css";

interface VoteCardProps {
    likedQuestion: Question;
}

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
