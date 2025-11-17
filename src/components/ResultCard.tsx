import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, Calendar } from 'lucide-react';
import { ContestResults } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface ResultCardProps {
  result: ContestResults;
}

export const ResultCard = ({ result }: ResultCardProps) => {
  const { t, language } = useLanguage();
  const title = language === 'ru' && result.titleRu ? result.titleRu : result.title;
  const summary = language === 'ru' && result.summaryRu ? result.summaryRu : result.summary;

  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start gap-3">
          <div className="p-2 bg-accent/10 rounded-lg">
            <Trophy className="h-5 w-5 text-accent" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-lg mb-2">{title}</CardTitle>
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 mr-1" />
              {new Date(result.date).toLocaleDateString(language === 'ru' ? 'ru-RU' : 'ro-RO', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground line-clamp-3">{summary}</p>
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-sm font-medium">
            {t('Premiul I:', 'Первое место:')} {result.results[0]?.participant}
          </p>
          {result.results[0]?.score && (
            <p className="text-xs text-muted-foreground">
              {t('Punctaj:', 'Баллы:')} {result.results[0].score}
            </p>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild variant="outline" className="w-full">
          <Link to={`/rezultate/${result.id}`}>
            {t('Vezi clasamentul complet', 'Посмотреть полный рейтинг')}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
