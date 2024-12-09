import { useEffect, useState } from "react";
import { getTagsWithQuestionNumber } from "../services/tagService";
import { TagResponseType } from "../types/entityTypes";

/**
 * A hook to fetch tags with the number of questions associated with them
 */
export const useTagPage = () => {
  const [tlist, setTlist] = useState<TagResponseType[]>([]);

  /**
   * Fetches for tags when the hook is instantiated
   */
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getTagsWithQuestionNumber();
        console.log(res);
        setTlist(res || []);
      } catch (e) {
        console.error("Error fetching tags:", e);
      }
    };

    fetchData();
  }, []);

  return { tlist };
};
