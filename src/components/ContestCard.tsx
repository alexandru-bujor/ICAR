import { Trophy, Calendar, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Contest } from '@/types';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

interface ContestCardProps {
  contest: Contest;
}

export const ContestCard = ({ contest }: ContestCardProps) => {
  const { language, t } = useLanguage();
  
  const name = language === 'ru' && contest.nameRu ? contest.nameRu : contest.name;
  const topic = language === 'ru' && contest.topicRu ? contest.topicRu : contest.topic;
  const description = language === 'ru' && contest.descriptionRu ? contest.descriptionRu : contest.description;
  const status = language === 'ru' && contest.statusRu ? contest.statusRu : contest.status;

  const getStatusColor = (status: string) => {
    if (status.toLowerCase().includes('încheiat') || status.toLowerCase().includes('завершен')) {
      return 'bg-muted text-muted-foreground';
    }
    if (status.toLowerCase().includes('desfășurare') || status.toLowerCase().includes('процессе')) {
      return 'bg-accent text-accent-foreground';
    }
    return 'bg-secondary text-secondary-foreground';
  };

  return (
    <Card className="hover:shadow-card-hover transition-all duration-300">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-gold" />
            <span className="text-sm font-medium text-muted-foreground">{contest.year}</span>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
            {status}
          </span>
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-2">{name}</h3>
        
        {topic && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <Tag className="h-4 w-4" />
            <span>{topic}</span>
          </div>
        )}

        <p className="text-muted-foreground mb-4 line-clamp-3">{description}</p>

        {status.toLowerCase().includes('încheiat') || status.toLowerCase().includes('завершен') ? (
          <Button asChild variant="outline" className="w-full">
            <Link to={`/rezultate?contest=${contest.id}`}>
              {t('Vezi rezultatele', 'Смотреть результаты')}
            </Link>
          </Button>
        ) : null}
      </div>
    </Card>
  );
};
