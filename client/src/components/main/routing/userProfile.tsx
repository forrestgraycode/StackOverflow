import { Dispatch, SetStateAction } from "react";
import { Question, Comment } from "../../../types/entityTypes";
import PageClass, { PageClassProps } from ".";
import UserProfileView from "../userProfile/userProfileView";

interface UserProfileProps extends PageClassProps {
    setPageInstance: Dispatch<SetStateAction<PageClass>>;
    handleEditQuestion: (question: Question, returnToProfile: () => void) => void;
    handleEditComment: (comment: Comment, returnToProfile: () => void) => void;
  }

export default class UserProfilePageClass extends PageClass {
  setPageInstance: Dispatch<SetStateAction<PageClass>>;
  handleEditQuestion: (question: Question, returnToProfile: () => void) => void;
  handleEditComment: (comment: Comment, returnToProfile: () => void) => void;
  constructor(props: UserProfileProps) {
    super({
      search: props.search,
      title: props.title,
      setQuestionPage: props.setQuestionPage,
      questionOrder: props.questionOrder,
      setQuestionOrder: props.setQuestionOrder,
      qid: props.qid,
      handleQuestions: props.handleQuestions,
      handleTags: props.handleTags,
      handleAnswer: props.handleAnswer,
      clickTag: props.clickTag,
      handleNewQuestion: props.handleNewQuestion,
      handleNewAnswer: props.handleNewAnswer,
      handleNewComment: props.handleNewComment,
      handleComment: props.handleComment,
    });
    this.setPageInstance = props.setPageInstance;
    this.handleEditQuestion = props.handleEditQuestion;
    this.handleEditComment = props.handleEditComment;
  }

  returnToProfile = (): void => {
    this.setPageInstance(new UserProfilePageClass(
        {
            search: this.search,
            title: this.title,
            setQuestionPage: this.setQuestionPage,
            questionOrder: this.questionOrder,
            setQuestionOrder: this.setQuestionOrder,
            qid: this.qid,
            handleQuestions: this.handleQuestions,
            handleTags: this.handleTags,
            handleAnswer: this.handleAnswer,
            clickTag: this.clickTag,
            handleNewQuestion: this.handleNewQuestion,
            handleNewAnswer: this.handleNewAnswer,
            handleNewComment: this.handleNewComment,
            handleComment: this.handleComment,
            setPageInstance: this.setPageInstance,
            handleEditQuestion: this.handleEditQuestion,
            handleEditComment: this.handleEditComment
          }
    ))
  }

  getContent(): React.ReactNode {
    return <UserProfileView handleEditQuestion={this.handleEditQuestion} handleEditComment={this.handleEditComment} returnToProfile={this.returnToProfile} />
  }
}
