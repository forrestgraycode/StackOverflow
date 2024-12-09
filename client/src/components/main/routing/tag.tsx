import React from "react";
import PageClass from ".";
import TagPage from "../tagPage/tagPageView";

/**
 * A class to render the TagPage component
 */
export default class TagPageClass extends PageClass {
  /**
   * A method that returns the tag page component
   * @returns React.ReactNode
   */
  getContent(): React.ReactNode {
    return (
      <TagPage
        clickTag={this.clickTag}
        handleNewQuestion={this.handleNewQuestion}
      />
    );
  }

  getSelected(): string {
    return "t";
  }
}
