import React from "react";
import PageClass from ".";
import NewQuestion from "../newQuestion/newQuestionView";

/**
 * A class to render the NewQuestion component
 */
export default class NewQuestionPageClass extends PageClass {
  /**
   * A method that renders the new question page component
   * @returns React.ReactNode
   */
  getContent(): React.ReactNode {
    return <NewQuestion handleQuestions={this.handleQuestions} />;
  }

  /**
   * A method that returns the selected item on the page
   * @returns string
   */
  getSelected(): string {
    return "";
  }
}
