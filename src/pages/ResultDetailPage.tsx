import { useParams, Link } from 'react-router-dom';
import { useJsonData } from '@/hooks/useJsonData';
import { NewsItem, ContestResults, Contest } from '@/types';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { SectionTitle } from '@/components/SectionTitle';
import { NewsCard } from '@/components/NewsCard';
import { ResultCard } from '@/components/ResultCard';
import { ResultsTable } from '@/components/ResultsTable';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, Trophy } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const ResultDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: results, loading, error } = useJsonData<ContestResults[]>('/data/results.json');
  const { data: news } = useJsonData<NewsItem[]>('/data/news.json');
  const { data: contests } = useJsonData<Contest[]>('/data/contests.json');
  const { t, language } = useLanguage();

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;

  const result = results?.find(r => r.id === id);

  if (!result) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold mb-4">
            {t('Rezultate negăsite', 'Результаты не найдены')}
          </h1>
          <Button asChild>
            <Link to="/rezultate">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('Înapoi la rezultate', 'Назад к результатам')}
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const title = language === 'ru' && result.titleRu ? result.titleRu : result.title;
  const summary = language === 'ru' && result.summaryRu ? result.summaryRu : result.summary;

  const contest = contests?.find(c => c.id === result.contestId);
  const contestName = contest ? (language === 'ru' && contest.nameRu ? contest.nameRu : contest.name) : '';

  const latestNews = news?.slice(0, 3);
  const latestResults = results?.filter(r => r.id !== result.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <article className="py-12 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" className="mb-6">
            <Link to="/rezultate">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('Înapoi la rezultate', 'Назад к результатам')}
            </Link>
          </Button>

          <div className="bg-card p-8 rounded-lg shadow-sm border border-border">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-accent/10 rounded-lg">
                <Trophy className="h-8 w-8 text-accent" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{title}</h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(result.date).toLocaleDateString(language === 'ru' ? 'ru-RU' : 'ro-RO', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                  {contestName && (
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">
                      {contestName}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <p className="text-muted-foreground mb-8">{summary}</p>

            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-4">
                {t('Clasament complet', 'Полный рейтинг')}
              </h2>
              <ResultsTable results={result.results} />
            </div>
          </div>
        </div>
      </article>

      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title={t('Ultimele noutăți', 'Последние новости')}
            subtitle={t('Fii la curent cu cele mai recente informații', 'Будьте в курсе последних новостей')}
          />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestNews?.map((item) => (
              <NewsCard key={item.id} news={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title={t('Alte rezultate', 'Другие результаты')}
            subtitle={t('Rezultatele altor concursuri', 'Результаты других конкурсов')}
          />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestResults?.map((result) => (
              <ResultCard key={result.id} result={result} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResultDetailPage;
