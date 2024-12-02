import React, { ChangeEvent } from "react";
import PageClass, { PageClassProps } from ".";
import LoginPageView from "../loginPage/loginPageView";

export default class LoginPageClass extends PageClass {

  constructor(props: PageClassProps) {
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
    });
  }

  getContent(): React.ReactNode {
    return <LoginPageView />
  }
}
