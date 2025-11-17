import { useState, useMemo } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { ContestCard } from '@/components/ContestCard';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { useJsonData } from '@/hooks/useJsonData';
import { Contest } from '@/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';

const ContestsPage = () => {
  const { data: contests, loading, error } = useJsonData<Contest[]>('/data/contests.json');
  const { t } = useLanguage();
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const years = useMemo(() => {
    if (!contests) return [];
    const uniqueYears = [...new Set(contests.map(item => item.year))];
    return uniqueYears.sort((a, b) => b - a);
  }, [contests]);

  const filteredContests = useMemo(() => {
    if (!contests) return [];
    
    return contests.filter(contest => {
      const matchesYear = selectedYear === 'all' || contest.year.toString() === selectedYear;
      const matchesStatus = selectedStatus === 'all' || contest.status === selectedStatus;
      
      return matchesYear && matchesStatus;
    });
  }, [contests, selectedYear, selectedStatus]);

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title={t('Concursuri', 'Конкурсы')}
          subtitle={t('Descoperă toate competițiile disponibile și înscrie-te', 'Откройте для себя все доступные конкурсы и зарегистрируйтесь')}
          centered
        />

        {/* Filters */}
        <div className="mt-12 mb-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder={t('Selectează anul', 'Выберите год')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('Toate anii', 'Все годы')}</SelectItem>
              {years.map(year => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder={t('Status', 'Статус')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('Toate', 'Все')}</SelectItem>
              <SelectItem value="în desfășurare">{t('În desfășurare', 'В процессе')}</SelectItem>
              <SelectItem value="încheiat">{t('Încheiat', 'Завершен')}</SelectItem>
              <SelectItem value="în pregătire">{t('În pregătire', 'В подготовке')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {loading && <LoadingState />}
        {error && <ErrorState message={error} />}
        
        {!loading && !error && filteredContests.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {t('Nu există concursuri pentru filtrul selectat.', 'Нет конкурсов для выбранного фильтра.')}
            </p>
          </div>
        )}

        {!loading && !error && filteredContests.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContests.map((contest) => (
              <ContestCard key={contest.id} contest={contest} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ContestsPage;
