export type NewsItem = {
  id: number;
  title: string;
  titleRu?: string;
  date: string;
  category?: string;
  categoryRu?: string;
  summary: string;
  summaryRu?: string;
  imageUrl?: string;
};

export type Contest = {
  id: string;
  name: string;
  nameRu?: string;
  year: number;
  topic?: string;
  topicRu?: string;
  status: 'în desfășurare' | 'încheiat' | 'în pregătire';
  statusRu?: string;
  description: string;
  descriptionRu?: string;
};

export type ContestResultRow = {
  place: number | string;
  participant: string;
  school?: string;
  score?: number;
  mention?: string;
  mentionRu?: string;
};

export type ContestResults = {
  id: string;
  contestId: string;
  title: string;
  titleRu?: string;
  date: string;
  summary: string;
  summaryRu?: string;
  results: ContestResultRow[];
};

export type Language = 'ro' | 'ru';
