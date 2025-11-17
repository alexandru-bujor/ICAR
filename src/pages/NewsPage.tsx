import { useState, useMemo } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { NewsCard } from '@/components/NewsCard';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { useJsonData } from '@/hooks/useJsonData';
import { NewsItem } from '@/types';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const NewsPage = () => {
  const { data: news, loading, error } = useJsonData<NewsItem[]>('/data/news.json');
  const { t, language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');

  const years = useMemo(() => {
    if (!news) return [];
    const uniqueYears = [...new Set(news.map(item => new Date(item.date).getFullYear()))];
    return uniqueYears.sort((a, b) => b - a);
  }, [news]);

  const filteredNews = useMemo(() => {
    if (!news) return [];
    
    return news.filter(item => {
      const title = language === 'ru' && item.titleRu ? item.titleRu : item.title;
      const summary = language === 'ru' && item.summaryRu ? item.summaryRu : item.summary;
      
      const matchesSearch = searchTerm === '' || 
        title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        summary.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesYear = selectedYear === 'all' || 
        new Date(item.date).getFullYear().toString() === selectedYear;
      
      return matchesSearch && matchesYear;
    });
  }, [news, searchTerm, selectedYear, language]);

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title={t('Noutăți', 'Новости')}
          subtitle={t('Toate anunțurile și informațiile importante', 'Все объявления и важная информация')}
          centered
        />

        {/* Filters */}
        <div className="mt-12 mb-8 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t('Caută în noutăți...', 'Поиск в новостях...')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-full sm:w-[180px]">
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
        </div>

        {loading && <LoadingState />}
        {error && <ErrorState message={error} />}
        
        {!loading && !error && filteredNews.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {t('Nu există noutăți pentru filtrul selectat.', 'Нет новостей для выбранного фильтра.')}
            </p>
          </div>
        )}

        {!loading && !error && filteredNews.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((item) => (
              <NewsCard key={item.id} news={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsPage;
