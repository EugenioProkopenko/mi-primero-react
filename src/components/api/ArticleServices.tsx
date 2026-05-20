import axios from 'axios';
import type { Article } from '../types/article';

interface ArticleRespons {
  hits: Article[];
}

export const getArticles = async (topic: string) => {
  const res = await axios.get<ArticleRespons>(
    'https://hn.algolia.com/api/v1/search?querty=',
    {
      params: { query: topic },
    }
  );
  const resData = res.data.hits;
  return resData;
};
