import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SectionTitle } from '@/components/SectionTitle';
import { ResultsTable } from '@/components/ResultsTable';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { useJsonData } from '@/hooks/useJsonData';
import { Contest, ContestResults } from '@/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trophy } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const ResultsPage = () => {
  const [searchParams] = useSearchParams();
  const { data: contests } = useJsonData<Contest[]>('/data/contests.json');
  const { data: results, loading, error } = useJsonData<ContestResults[]>('/data/results.json');
  const { t, language } = useLanguage();
  
  const contestIdFromUrl = searchParams.get('contest');
  const [selectedContestId, setSelectedContestId] = useState<string>('');

  useEffect(() => {
    if (contestIdFromUrl && contests) {
      const contestExists = contests.some(c => c.id === contestIdFromUrl);
      if (contestExists) {
        setSelectedContestId(contestIdFromUrl);
      }
    }
  }, [contestIdFromUrl, contests]);

  const selectedResults = useMemo(() => {
    if (!results || !selectedContestId) return null;
    return results.find(r => r.contestId === selectedContestId);
  }, [results, selectedContestId]);

  const selectedContest = useMemo(() => {
    if (!contests || !selectedContestId) return null;
    return contests.find(c => c.id === selectedContestId);
  }, [contests, selectedContestId]);

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title={t('Rezultate', 'Результаты')}
          subtitle={t('Consultă clasamentele concursurilor', 'Посмотрите рейтинги конкурсов')}
          centered
        />

        <div className="mt-12 max-w-2xl mx-auto">
          <div className="mb-8">
            <label className="block text-sm font-medium text-foreground mb-2">
              {t('Selectează concursul', 'Выберите конкурс')}
            </label>
            <Select value={selectedContestId} onValueChange={setSelectedContestId}>
              <SelectTrigger>
                <SelectValue placeholder={t('Alege un concurs...', 'Выберите конкурс...')} />
              </SelectTrigger>
              <SelectContent>
                {contests?.map((contest) => {
                  const name = language === 'ru' && contest.nameRu ? contest.nameRu : contest.name;
                  return (
                    <SelectItem key={contest.id} value={contest.id}>
                      {name} ({contest.year})
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {loading && <LoadingState />}
          {error && <ErrorState message={error} />}

          {!loading && !error && !selectedContestId && (
            <div className="text-center py-12">
              <Trophy className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {t('Selectează un concurs pentru a vedea rezultatele.', 'Выберите конкурс, чтобы увидеть результаты.')}
              </p>
            </div>
          )}

          {!loading && !error && selectedContestId && !selectedResults && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {t('Nu există rezultate disponibile pentru acest concurs.', 'Для этого конкурса нет доступных результатов.')}
              </p>
            </div>
          )}

          {!loading && !error && selectedResults && selectedContest && (
            <div>
              <div className="mb-6 p-4 bg-muted/30 rounded-lg">
                <h3 className="font-semibold text-lg mb-1">
                  {language === 'ru' && selectedContest.nameRu ? selectedContest.nameRu : selectedContest.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ru' && selectedContest.topicRu ? selectedContest.topicRu : selectedContest.topic} • {selectedContest.year}
                </p>
              </div>
              <ResultsTable results={selectedResults.results} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
