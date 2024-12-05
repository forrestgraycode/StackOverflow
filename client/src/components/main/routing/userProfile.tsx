import { Dispatch, SetStateAction } from "react";
import PageClass, { PageClassProps } from ".";
import UserProfileView from "../userProfile/userProfileView";

interface UserProfileProps extends PageClassProps {
    setPageInstance: Dispatch<SetStateAction<PageClass>>;
  }

export default class UserProfilePageClass extends PageClass {
  setPageInstance: Dispatch<SetStateAction<PageClass>>;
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
  }

  getContent(): React.ReactNode {
    return <UserProfileView />
  }
}
