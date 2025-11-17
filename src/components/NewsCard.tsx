import { Link } from 'react-router-dom';
import { Calendar, Tag } from 'lucide-react';
import { NewsItem } from '@/types';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

interface NewsCardProps {
  news: NewsItem;
}

export const NewsCard = ({ news }: NewsCardProps) => {
  const { language, t } = useLanguage();
  
  const title = language === 'ru' && news.titleRu ? news.titleRu : news.title;
  const summary = language === 'ru' && news.summaryRu ? news.summaryRu : news.summary;
  const category = language === 'ru' && news.categoryRu ? news.categoryRu : news.category;

  return (
    <Card className="overflow-hidden hover:shadow-card-hover transition-all duration-300 group flex flex-col h-full">
      {news.imageUrl && (
        <div className="aspect-video overflow-hidden">
          <img
            src={news.imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <CardContent className="p-6 flex-1">
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{new Date(news.date).toLocaleDateString('ro-RO')}</span>
          </div>
          {category && (
            <div className="flex items-center gap-1">
              <Tag className="h-4 w-4" />
              <span>{category}</span>
            </div>
          )}
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground line-clamp-3">
          {summary}
        </p>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild variant="outline" className="w-full">
          <Link to={`/noutati/${news.id}`}>
            {t('Citește mai mult', 'Читать далee')}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
