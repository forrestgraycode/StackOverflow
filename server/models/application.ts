import Answers from "../models/answers";
import {
  IAnswer,
  IQuestion,
  ITag,
  IUser,
  IComment,
  IUserVote,
} from "../models/types/types";
import Questions from "./questions";
import Tags from "../models/tags";
import Tag from "../models/tags";
import User from "./users";
import Comments from "../models/comments";
import UserVote from "./userVotes";

/**
 * @file application.ts
 * @description This file has the server side code for doing things like adding tags, getting questions, etc
 */
export type SortOrder = "active" | "newest" | "unanswered";
export type ErrorWrapped<T> = { error: string } | T;

/**
 * A function to add a tag to the database
 * @param tname the tag name
 * @returns the id of an existing tag or the id of the newly added tag
 */
const addTag = async (tname: string) => {
  try {
    const tagIsExist = await Tags.findOne({ name: tname }).exec();

    if (tagIsExist) {
      return tagIsExist._id.toString();
    }

    const newTag = new Tag({ name: tname });
    const savedTag = await newTag.save();

    return savedTag._id.toString();
  } catch {
    return { error: "Error when adding tag" };
  }
};

/**
 * retrieve questions based on a specified order
 * @param order the order to sort the questions
 * @returns list of questions sorted by the specified order
 */
const getQuestionsByOrder = async (order: SortOrder) => {
  try {
    // Fetch questions without sorting in MongoDB
    const questions = await Questions.find({})
      .populate({
        path: "tags",
        select: "_id name", // Only include _id and name fields for tags
      })
      .populate({
        path: "answers",
        select: "ans_date_time", // Only include ans_date_time for answers
      })
      // .populate("comments")
      .populate({
        path: "comments",
        select: "comment_date_time text commenter", // Only include required fields
      })
      .lean(); // Use lean() for better performance if needed

    if (order === "newest") {
      return questions.sort(
        (a, b) => b.ask_date_time.getTime() - a.ask_date_time.getTime()
      );
    } else if (order === "active") {
      return questions.sort((a, b) => {
        // sort by time of last answer (most recent first)
        //latest time that is present. method to get most recent
        let indexA = new Date(0).getTime();
        for (const aRecent of a.answers) {
          if (aRecent.ans_date_time.getTime() > indexA) {
            indexA = aRecent.ans_date_time.getTime();
          }
        }
        let indexB = new Date(0).getTime();
        for (const bRecent of b.answers) {
          if (bRecent.ans_date_time.getTime() > indexB) {
            indexB = bRecent.ans_date_time.getTime();
          }
        }

        const lastAnswerTimeA =
          a.answers.length > 0 ? indexA : new Date(0).getTime();
        const lastAnswerTimeB =
          b.answers.length > 0 ? indexB : new Date(0).getTime();

        if (lastAnswerTimeB !== lastAnswerTimeA) {
          return lastAnswerTimeB - lastAnswerTimeA;
        }

        // Finally, if both answer count and last answer times are the same, sort by creation date
        return b.ask_date_time.getTime() - a.ask_date_time.getTime();
      });
    } else if (order === "unanswered") {
      return questions
        .filter((q) => q.answers.length === 0)
        .sort((a, b) => b.ask_date_time.getTime() - a.ask_date_time.getTime());
    }
    return [];
  } catch {
    return { error: "Error retrieving questions by order" };
  }
};

/**
 * A function to filter questions based on search string
 * @param qlist the list of questions to be filtered
 * @param search the filter string
 * @returns the filtered list of questions
 */
const filterQuestionsBySearch = (
  qlist: IQuestion[] | undefined,
  search: string
): IQuestion[] => {
  if (!qlist) {
    return [];
  }

  // Return all questions if search string is empty
  if (search.trim() === "") {
    return qlist;
  }

  // Extract enclosing brackets [] from search string
  const tagPattern = /\[(.+?)\]/g;
  const tags: Set<string> = new Set();
  let match;

  while ((match = tagPattern.exec(search)) !== null) {
    tags.add(match[1]);
  }

  // Remove tags from the search string for text-based filtering
  const cleanedSearch = search.replace(tagPattern, "").trim();

  // Filter questions by tags
  const tagSearchResults: Set<IQuestion> = new Set();
  if (tags.size > 0) {
    qlist.forEach((question) => {
      if (question.tags.some((tag) => tags.has(tag.name))) {
        tagSearchResults.add(question);
      }
    });
  }

  // Filter questions based on the search string
  const searchResults: Set<IQuestion> = new Set();
  if (cleanedSearch !== "") {
    qlist.forEach((question) => {
      if (
        question.title.includes(cleanedSearch) ||
        question.text.includes(cleanedSearch)
      ) {
        searchResults.add(question);
      }
    });
  }

  // Combine the two sets into one array without duplicates
  const combinedResults = new Set([...tagSearchResults, ...searchResults]);

  return Array.from(combinedResults);
};

/**
 * Function that fetches a question by id and increments the views by 1
 * @param qid
 * @returns a question object with the incremented views
 */
const fetchAndIncrementQuestionViewsById = async (
  qid: string
): Promise<ErrorWrapped<IQuestion | null>> => {
  let r: IQuestion | null = null;
  if (!qid || qid === "") {
    return { error: "Error when fetching and updating a question" };
  }
  try {
    const question = await Questions.findOneAndUpdate(
      { _id: qid },
      { $inc: { views: 1 } }
    )
      .populate("answers")
      .populate("comments")
      .populate("tags");
    r = question;
    return r;
  } catch {
    return { error: "Failed incrementing and fetching" };
  }
};

/**
 * Function that fetches a question by id for the specific userId and increments the votes by whatever vote
 * @param qid
 * @returns a question object with the incremented views
 */
const fetchAndChangeQuestionVotes = async (
  qid: string,
  userId: string,
  vote_type: "up" | "down" | null
): Promise<ErrorWrapped<IQuestion | null>> => {
  let r: IQuestion | null = null;
  if (!qid || qid === "") {
    return { error: "Error when fetching and updating a question" };
  }
  try {
    // Fetch the user's existing vote for the question
    let voteIncrement = 0;

    const userVote = await UserVote.findOne({ questionId: qid, userId }).populate("vote_type").exec();
    if (userVote?.vote_type === "up") {
      if (vote_type === null) voteIncrement = -1; //clears it
      else if (vote_type === "down") voteIncrement = -2; // change to downvote
    } else if (userVote?.vote_type === "down") {
      if (vote_type === "up") {
        voteIncrement = +2;
      } //change to upvote
      else if (vote_type === null) voteIncrement = +1; // clears it
    } else if (userVote?.vote_type === null) {
      //user never votes for it
      if (vote_type === "up") voteIncrement = +1; //upvote
      else if (vote_type === "down") voteIncrement = -1; //downvote
      else { 
        console.log("clear it");
        console.log(userVote?.vote_type);
        console.log(vote_type);
      }
    } else {
      if (vote_type === "up") voteIncrement = +1; //upvote
      else if (vote_type === "down") voteIncrement = -1; //downvote
    }

    // Update user's vote in UserVote collection
    if (vote_type) {
      if (!userVote) {
        // If no vote exists, create a new one
        const newUserVote = await UserVote.create({ questionId: qid, userId, vote_type: vote_type });
        console.log("this is the new user");
        console.log(newUserVote);
        await newUserVote.save();
      } else {
        // Update the existing vote
        if (userVote.vote_type === vote_type) {
          // Clear the vote
          userVote.vote_type = null;
          await userVote.save();
        } else {
          userVote.vote_type = vote_type;
          await userVote.save();
        }
      }
    } else {
      // Clear the user's vote if vote_type is null
      if (userVote) {
        userVote.vote_type = null;
        await userVote.save();
      }
    }
    const question = await Questions.findOneAndUpdate(
      { _id: qid },
      { $inc: { votes: voteIncrement } },
      { new: true } //TODO: check if we need this
    )
      .populate("answers")
      .populate("comments")
      .populate("tags");

    r = question;
    return r;
  } catch {
    return { error: "Failed updating the vote count" };
  }
};

/**
 * Fetches the questions for the user to vote
 * @param qid the id of the question
 * @param userId user id to grab the question for that specific user
 * @returns 
 */
const fetchQuestionUserVote = async (
  qid: string,
  userId: string
): Promise<ErrorWrapped<IUserVote | null>> => {
  let result: IUserVote | null = null;
  try {
    result = await UserVote.findOne({ questionId: qid, userId }).exec();
    if (result == null) {
      return null;
    }
    return result; //if it's null that means vote was never set
  } catch {
    return {
      error: "Failed getting the vote for this userId for this question",
    };
  }
};

/**
 * saves a question to the database
 * @param q question object to save
 * @returns the question object saved to the database
 * or an object with an error message if the save failed
 * @throws an error if the question is invalid
 */
const saveQuestion = async (q: IQuestion) => {
  try {
    if (!q || !q.title || !q.text || !q.ask_date_time) {
      return { error: "One of the parameters is empty" };
    }

    // Convert tag names to ObjectIds using the addTag function
    const tagIds = (
      await Promise.all(
        q.tags.map(async (tag) => {
          try {
            const tagId = await addTag(tag.name); // Fetch or create tag concurrently
            if (!tagId) {
              console.error(`Failed to add or retrieve tag for: ${tag.name}`);
            }
            return tagId;
          } catch (error) {
            console.error(`Error processing tag ${tag.name}: ${error}`);
            return null; // Handle any individual tag processing failure
          }
        })
      )
    ).filter((id) => id !== null); // Filter out any nulls from failed operations

    // Replace tags in the question with ObjectIds
    q.tags = tagIds as unknown as ITag[]; // Cast to match ITag array

    const savedQuestion = await Questions.create(q);
    return savedQuestion;
  } catch {
    return { error: "Error occured when saving the question" };
  }
};

/**
 * saves an answer to the database
 * @param a answer object to save
 * @returns the answer object saved to the database
 * or an object with an error message if the save failed
 * @throws an error if the answer is invalidget
 */
const saveAnswer = async (a: IAnswer): Promise<ErrorWrapped<IAnswer>> => {
  try {
    if (!a || !a.ans_by || !a.ans_date_time || !a.text) {
      return { error: "One of the parameters is empty" };
    }
    const savedAnswer = await Answers.create(a);
    return savedAnswer;
  } catch {
    return { error: "Error occured when saving answer" };
  }
};

/**
 * saves a comment to the database
 * @param a comment object to save
 * @returns the comment object saved to the database
 * or an object with an error message if the save failed
 * @throws an error if the comment is invalid
 */
const saveComment = async (c: IComment): Promise<ErrorWrapped<IComment>> => {
  try {
    if (!c || !c.commenter || !c.comment_date_time || !c.text) {
      return { error: "One of the parameters is empty" };
    }
    const savedComment = await Comments.create(c);
    return savedComment;
  } catch {
    return { error: "Error occured when saving comment" };
  }
};

/**
 * retrieves tag ids from the database
 * @param tagNames a list of tag names
 * @returns returns a string array of tag ids
 * or empty array if the tag ids could not be retrieved
 */
const getTagIds = async (tagNames: string[]) => {
  const result: string[] = [];
  try {
    for (const tagname of tagNames) {
      const tag = await Tags.findOne({ name: tagname });
      if (tag) {
        result.push(tag._id.toString());
      }
    }
    return result;
  } catch {
    return { error: "Error when getting tag IDs" };
  }
};

/**
 * save an answer in the database, add the answer to the question, and update the question in the database
 * @param qid the question id
 * @param ans the answer object to be added
 * @returns the question object with the added answer or an object with an error message if the operation failed
 */
const addAnswerToQuestion = async (
  qid: string,
  ans: IAnswer
): Promise<ErrorWrapped<IQuestion>> => {
  try {
    if (!qid) {
      return { error: "QID cannot be null" };
    }

    const question = await Questions.findById(qid).populate("answers");
    if (!question) {
      return { error: "Question was not found" };
    }

    //add answer to question's answer array
    question.answers.push(ans);

    const updatedQuestion = await question.save();
    return updatedQuestion;
  } catch {
    return { error: "Error occured when saving" };
  }
};

/**
 * save an comment in the database, add the comment to the question, and update the question in the database
 * @param qid the question id
 * @param ans the comment object to be added
 * @returns the question object with the added comment or an object with an error message if the operation failed
 */
const addCommentToQuestion = async (
  qid: string,
  comment: IComment
): Promise<ErrorWrapped<IQuestion>> => {
  try {
    if (!qid) {
      return { error: "QID cannot be null" };
    }

    const question = await Questions.findById(qid).populate("comments");
    if (!question) {
      return { error: "Question was not found" };
    }

    //add answer to question's comments array
    question.comments.push(comment);

    const updatedQuestion = await question.save();
    return updatedQuestion;
  } catch {
    return { error: "Error occured when saving" };
  }
};

/**
 * retrieves the question count of each tag in the database
 * @returns a map where the key is the tag name and the value is the count of questions with that tag
 */
const getTagCountMap = async (): Promise<
  ErrorWrapped<Map<string, number> | null>
> => {
  const tagCountMap = new Map<string, number>();
  try {
    const allTags = await Tags.find({});
    const questionWithTags = await Questions.find({}).populate("tags");

    for (const tag of allTags) {
      try {
        // Add a delay during each iteration
        await new Promise((resolve) => setTimeout(resolve, 100)); // 100 ms delay for each tag

        const questionTagCount = questionWithTags.filter((question) =>
          question.tags.some((questionTag) => {
            return questionTag._id?.toString() === tag._id.toString();
          })
        );
        tagCountMap.set(tag.name, questionTagCount.length);
      } catch {
        tagCountMap.set(tag.name, 0);
      }
    }
  } catch {
    return { error: "Error occured when getting tag count map" };
  }

  return tagCountMap;
};

/**
 * Logs a user into the system if the provided credentials exist in the DB
 * @param username input username for the user
 * @param password input password for the user
 * @returns an IUser instance, or an error if the user is not found
 */
const loginUser = async (
  username: string,
  password: string
): Promise<IUser | { message: string }> => {
  try {
    const user = await User.findOne({ username: username }).exec();
    if (!user) {
      throw new Error("User not found");
    }

    if (user.password === password) {
      return user;
    }

    return { message: "Error retrieving user with input credentials" };
  } catch (e:unknown){
    console.log(e);
    throw new Error(`Error logging in:`);
  }
};

/**
 * Registers a new user into the system and persists their information into the database
 * @param username The new user's username
 * @param password The new user's password
 * @param email The new user's email
 * @returns {IUser} The newly created user
 */
const registerUser = async (
  username: string,
  password: string,
  email: string
): Promise<IUser | { message: string }> => {
  try {
    const existingUser = await User.findOne({
      $or: [{ username: username }, { email: email }],
    }).exec();
    if (existingUser) {
      throw new Error("Error with credentials already exists in the system");
    }

    const newUser: IUser = {
      username,
      email,
      password,
      questions: [],
      liked_questions: [],
      comments: [],
    };
    const userResponse: IUser = await User.create(newUser);

    if (userResponse) {
      return userResponse;
    }

    return { message: "Error saving new user into the database" };
  } catch (e:unknown){
    console.log(e);
    console.error(`Error registering new user: `);
    return { message: `Error registering new user:` };
  }
};
/**
 * Fetches a user's questions for displaying on their profile page
 * @param username The user's username to execute the DB query
 * @returns {IQuestion[]} A list of questions queried from the database
 */
const getUserProfileQuestions = async (username: string) => {
  try {
    const questions: IQuestion[] = await Questions.find({
      asked_by: username,
    }).populate("tags");
    if (!questions) {
      throw new Error("No questions found with input parameters");
    }
    return questions;
  } catch (e:unknown){
    console.log(e);
    console.error("Error fetching questions for user profile: ");
    return { message: `Error fetching questions for profile:` };
  }
};

/**
 * Handles the deletion of a user's question
 * @param qid the id of the question to be deleted
 */
const deleteUserQuestion = async (qid: string) => {
  try {
    const result = await Questions.findByIdAndDelete(qid);
    if (!result) {
      return { message: "Question not found" };
    }
    return { message: "Question deleted successfully", data: result };
  } catch (e:unknown){
    console.log(e);
    console.error("Error deleting question: ");
    return { message: "Error deleting question:"};
  }
};

/**
 * Handles the editing/updating of a user's question within the system
 * @param title {string} title text to update
 * @param text {string} body text to update
 * @param id {string} question id to use for finding the question
 * @returns {Object} An object containing a success indicator, the new question, and a message
 */
const editUserQuestion = async (title: string, text: string, id: string) => {
  try {
    const updatedQuestion = await Questions.findByIdAndUpdate(
      id,
      { title, text },
      { new: true }
    );

    if (!updatedQuestion) {
      return { success: false, message: "Question not found" };
    }

    return {
      success: true,
      message: "Question updated successfully",
      data: updatedQuestion,
    };
  } catch (e:unknown){
    console.log(e);
    console.error("Error updating question: ");
    return { message: "Error updating question" };
  }
};

/**
 * Fetches a user's comments for displaying on their profile page
 * @param id The user's username to execute the DB query
 * @returns {IComment[]} A list of comments queried from the database
 */
const getUserProfileComments = async (username: string) => {
  try {
    const comments: IComment[] = await Comments.find({
      commenter: username,
    });
    console.log("this is the username");
    console.log(comments);
    if (!comments) {
      throw new Error("No comments found with input parameters");
    }
    return comments;
  } catch (e:unknown){
    console.log(e);
    console.log("Error fetching comments");
    return { error: `Error fetching comments for profile` };
  }
};

/**
 * Fetches a user's liked questions for displaying on their profile page
 * @param id The user's username to execute the DB query
 * @returns {IQuestion[]} A list of questions queried from the database
 */
const getUserProfileLikedQuestions = async (userId: string) => {
  try {
    const voteUps = await UserVote.find(
      {
        userId: userId,
        vote_type: 'up'
      }
    ).populate("questionId")
    .exec();
    
    if (!voteUps) {
      throw new Error("No liked questions found with input parameters");
    }

    //Get the populated questions
    const likedQuestions = voteUps.map((vote) => vote.questionId)
    console.log("These are the liked questions: ", likedQuestions);

    return likedQuestions;
  } catch (e:unknown){
    console.log(e);
    console.log("Error fetching liked questions");
    return { error: `Error fetching liked questions for profile` };
  }
};

/**
 * Handles the editing/updating of a user's comment within the system
 * @param text {string} body text to update
 * @param id {string} comment id to use for finding the question
 * @returns {Object} An object containing a success indicator, the updated comment, and a message
 */
const editUserComment = async (text: string, commentId: string) => {
  try {
    const updatedComment = await Comments.findByIdAndUpdate(
      commentId,
      { text: text },
      { new: true }
    );

    if (!updatedComment) {
      return { success: false, message: "Comment not found" };
    }
    return {
      success: true,
      message: "Comment updated successfully",
      data: updatedComment,
    };

  } catch (e:unknown){
    console.log(e);
    console.error("Error updating comment: ");
    return { message: "Error updating comment:" };
  }
};


/**
 * Handles the deletion of a user's comment
 * @param qid the id of the comment to be deleted
 */
const deleteUserComment = async (commentId: string) => {
  try {
    const result = await Comments.findByIdAndDelete(commentId);
    console.log("in application: ", result);
    if (!result) {
      return { success: false, message: "Comment not found" };
    }
    return {
      success: true,
      message: "Comment deleted successfully",
      data: result,
    };
  } catch (e:unknown){
    console.log(e);
    console.error("Error deleting comment: ");
    return { message: "Error deleting comment: " };
  }
};


export {
  addTag,
  getQuestionsByOrder,
  filterQuestionsBySearch,
  fetchAndIncrementQuestionViewsById,
  saveQuestion,
  getTagIds,
  saveAnswer,
  saveComment,
  addAnswerToQuestion,
  addCommentToQuestion,
  getTagCountMap,
  loginUser,
  registerUser,
  getUserProfileQuestions,
  deleteUserQuestion,
  editUserQuestion,
  fetchQuestionUserVote,
  fetchAndChangeQuestionVotes,
  getUserProfileComments,
  editUserComment,
  deleteUserComment,
  getUserProfileLikedQuestions,
};
