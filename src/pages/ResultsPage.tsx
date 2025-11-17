import { useSearchParams } from 'react-router-dom';
import { SectionTitle } from '@/components/SectionTitle';
import { ResultCard } from '@/components/ResultCard';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { useJsonData } from '@/hooks/useJsonData';
import { ContestResults } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';

const ResultsPage = () => {
  const [searchParams] = useSearchParams();
  const { data: results, loading, error } = useJsonData<ContestResults[]>('/data/results.json');
  const { t } = useLanguage();
  
  const contestIdFromUrl = searchParams.get('contest');

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title={t('Rezultate Concursuri', 'Результаты конкурсов')}
          subtitle={t('Consultă rezultatele concursurilor recent finalizate', 'Посмотрите результаты недавно завершенных конкурсов')}
          centered
        />

        {loading && <LoadingState />}
        {error && <ErrorState message={error} />}

        {!loading && !error && results && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((result) => (
              <ResultCard key={result.id} result={result} />
            ))}
          </div>
        )}

        {!loading && !error && (!results || results.length === 0) && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {t('Nu există rezultate disponibile.', 'Нет доступных результатов.')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsPage;
