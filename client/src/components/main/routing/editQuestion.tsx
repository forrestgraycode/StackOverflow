import React, { Dispatch, SetStateAction } from "react";
import { Question } from "../../../types/entityTypes";
import PageClass, { PageClassProps } from ".";
import EditQuestionView from "../../editQuestion/editQuestionView";

interface EditQuestionPageProps extends PageClassProps {
  setPageInstance: Dispatch<SetStateAction<PageClass>>;
  question: Question;
  returnToProfile: () => void
}

export default class EditQuestionPageClass extends PageClass {
  setPageInstance: Dispatch<SetStateAction<PageClass>>;
  question: Question;
  returnToProfile: () => void;
  constructor(props: EditQuestionPageProps) {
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
    this.question = props.question
    this.returnToProfile = props.returnToProfile
  }

  getContent(): React.ReactNode {
    return <EditQuestionView question={this.question} returnToProfile={this.returnToProfile} />
  }
}
