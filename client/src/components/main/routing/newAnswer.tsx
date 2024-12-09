import React from "react";
import PageClass, { PageClassProps } from ".";
import NewAnswer from "../newAnswer/newAnswerView";
import { IdFunctionType } from "../../../types/functionTypes";

/**
 * A special type for the NewAnswerPageClass class
 * It is a child of the PageClassProps type
 * It includes the qid and handleAnswer properties
 */
interface NewAnswerPageClassProps
  extends Omit<PageClassProps, "qid" | "handleAnswer"> {
  qid: string;
  handleAnswer: IdFunctionType;
}

/**
 * A class to render the NewAnswer component
 */
export default class NewAnswerPageClass extends PageClass {
  qid: string;
  handleAnswer: IdFunctionType;

  constructor(props: NewAnswerPageClassProps) {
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
      handleComment: props.handleComment,
      clickTag: props.clickTag,
      handleNewQuestion: props.handleNewQuestion,
      handleNewAnswer: props.handleNewAnswer,
      handleNewComment: props.handleNewComment
    });

    this.qid = props.qid;
    this.handleAnswer = props.handleAnswer;
  }

  /**
   * A method that returns the new answer page component
   * @returns React.ReactNode
   */
  getContent(): React.ReactNode {
    return <NewAnswer qid={this.qid} handleAnswer={this.handleAnswer} />;
  }

  /**
   * A method that returns the selected item on the page
   * @returns string
   */
  getSelected(): string {
    return "";
  }
}
