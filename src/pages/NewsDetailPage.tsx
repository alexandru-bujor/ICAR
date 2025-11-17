import { useParams, Link } from 'react-router-dom';
import { useJsonData } from '@/hooks/useJsonData';
import { NewsItem, ContestResults } from '@/types';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { SectionTitle } from '@/components/SectionTitle';
import { NewsCard } from '@/components/NewsCard';
import { ResultCard } from '@/components/ResultCard';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const NewsDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: news, loading, error } = useJsonData<NewsItem[]>('/data/news.json');
  const { data: results } = useJsonData<ContestResults[]>('/data/results.json');
  const { t, language } = useLanguage();

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;

  const newsItem = news?.find(n => n.id === Number(id));

  if (!newsItem) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold mb-4">
            {t('Noutate negăsită', 'Новость не найдена')}
          </h1>
          <Button asChild>
            <Link to="/noutati">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('Înapoi la noutăți', 'Назад к новостям')}
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const title = language === 'ru' && newsItem.titleRu ? newsItem.titleRu : newsItem.title;
  const category = language === 'ru' && newsItem.categoryRu ? newsItem.categoryRu : newsItem.category;
  const summary = language === 'ru' && newsItem.summaryRu ? newsItem.summaryRu : newsItem.summary;

  const latestNews = news?.filter(n => n.id !== newsItem.id).slice(0, 3);
  const latestResults = results?.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <article className="py-12 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" className="mb-6">
            <Link to="/noutati">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('Înapoi la noutăți', 'Назад к новостям')}
            </Link>
          </Button>

          {newsItem.imageUrl && (
            <img 
              src={newsItem.imageUrl} 
              alt={title}
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
          )}

          <div className="bg-card p-8 rounded-lg shadow-sm border border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">
                {category}
              </span>
              <span className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                {new Date(newsItem.date).toLocaleDateString(language === 'ru' ? 'ru-RU' : 'ro-RO', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>

            <h1 className="text-3xl font-bold mb-6">{title}</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed">{summary}</p>
            </div>
          </div>
        </div>
      </article>

      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title={t('Ultimele noutăți', 'Последние новости')}
            subtitle={t('Alte noutăți care te-ar putea interesa', 'Другие новости, которые могут вас заинтересовать')}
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
            title={t('Ultimele rezultate', 'Последние результаты')}
            subtitle={t('Rezultatele recente ale concursurilor', 'Недавние результаты конкурсов')}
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

export default NewsDetailPage;
