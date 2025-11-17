import { Link } from 'react-router-dom';
import { Hero } from '@/components/Hero';
import { SectionTitle } from '@/components/SectionTitle';
import { NewsCard } from '@/components/NewsCard';
import { ResultCard } from '@/components/ResultCard';
import { ContestCard } from '@/components/ContestCard';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { useJsonData } from '@/hooks/useJsonData';
import { NewsItem, ContestResults, Contest } from '@/types';
import { Button } from '@/components/ui/button';
import { ArrowRight, Target, Users, Award } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const HomePage = () => {
  const { data: news, loading, error } = useJsonData<NewsItem[]>('/data/news.json');
  const { data: results } = useJsonData<ContestResults[]>('/data/results.json');
  const { data: contests } = useJsonData<Contest[]>('/data/contests.json');
  const { t } = useLanguage();

  const upcomingContests = contests?.filter(c => c.status === 'în desfășurare' || c.status === 'în pregătire').slice(0, 3);

  return (
    <div>
      <Hero />

      {/* Ce este ICAR */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title={t('Ce este ICAR?', 'Что такое ICAR?')}
            subtitle={t('O platformă dedicată dezvoltării tale', 'Платформа, посвященная вашему развитию')}
            centered
          />
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {t('Educație de calitate', 'Качественное образование')}
              </h3>
              <p className="text-muted-foreground">
                {t(
                  'Resurse educaționale și concursuri care te ajută să îți descoperi pasiunile și să îți dezvolți abilitățile.',
                  'Образовательные ресурсы и конкурсы, которые помогают вам открыть свои увлечения и развить навыки.'
                )}
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {t('Suport psihologic', 'Психологическая поддержка')}
              </h3>
              <p className="text-muted-foreground">
                {t(
                  'Consiliere și resurse pentru dezvoltare personală, gestionarea emoțiilor și construirea încrederii în sine.',
                  'Консультирование и ресурсы для личностного развития, управления эмоциями и повышения уверенности в себе.'
                )}
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {t('Performanță și recunoaștere', 'Достижения и признание')}
              </h3>
              <p className="text-muted-foreground">
                {t(
                  'Participă la competiții și obține recunoaștere pentru talentul și munca ta prin premii și diplome.',
                  'Участвуйте в соревнованиях и получайте признание за свой талант и труд через призы и дипломы.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ultimele noutăți */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <SectionTitle 
              title={t('Ultimele noutăți', 'Последние новости')}
              subtitle={t('Rămâi la curent cu cele mai recente informații', 'Будьте в курсе последних новостей')}
            />
          </div>

          {loading && <LoadingState />}
          {error && <ErrorState message={error} />}
          
          {news && !loading && !error && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {news.slice(0, 3).map((item) => (
                  <NewsCard key={item.id} news={item} />
                ))}
              </div>
              
              <div className="text-center">
                <Button asChild variant="outline" size="lg">
                  <Link to="/noutati">
                    {t('Toate noutățile', 'Все новости')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Viitoare concursuri */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title={t('Viitoare concursuri', 'Предстоящие конкурсы')}
            subtitle={t('Participă și demonstrează-ți talentul', 'Участвуй и демонстрируй свой талант')}
            centered
          />
          
          {upcomingContests && upcomingContests.length > 0 ? (
            <>
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingContests.map((contest) => (
                  <ContestCard key={contest.id} contest={contest} />
                ))}
              </div>
              <div className="mt-8 text-center">
                <Button asChild variant="outline" size="lg">
                  <Link to="/concursuri">
                    {t('Toate concursurile', 'Все конкурсы')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </>
          ) : (
            <div className="mt-12 text-center">
              <p className="text-muted-foreground">
                {t('În curând vor fi adăugate noi concursuri.', 'Скоро будут добавлены новые конкурсы.')}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Ultimele rezultate */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title={t('Ultimele rezultate', 'Последние результаты')}
            subtitle={t('Rezultatele recente ale concursurilor', 'Недавние результаты конкурсов')}
            centered
          />
          
          {results && results.length > 0 ? (
            <>
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.slice(0, 3).map((result) => (
                  <ResultCard key={result.id} result={result} />
                ))}
              </div>
              <div className="mt-8 text-center">
                <Button asChild variant="outline" size="lg">
                  <Link to="/rezultate">
                    {t('Toate rezultatele', 'Все результаты')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </>
          ) : (
            <div className="mt-12 text-center">
              <p className="text-muted-foreground">
                {t('Rezultatele vor fi publicate în curând.', 'Результаты будут опубликованы в ближайшее время.')}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Contact și informații */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title={t('Contactează-ne', 'Свяжитесь с нами')}
            subtitle={t('Suntem aici să te ajutăm', 'Мы здесь, чтобы помочь вам')}
            centered
          />
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm text-muted-foreground">contact@icar.md</p>
              <p className="text-sm text-muted-foreground">info@icar.md</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">
                {t('Telefon', 'Телефон')}
              </h3>
              <p className="text-sm text-muted-foreground">+373 22 123 456</p>
              <p className="text-sm text-muted-foreground">+373 69 123 456</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">
                {t('Adresă', 'Адрес')}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t('str. Ștefan cel Mare 123', 'ул. Штефан чел Маре 123')}
              </p>
              <p className="text-sm text-muted-foreground">
                {t('Chișinău, Moldova', 'Кишинев, Молдова')}
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Button asChild size="lg">
              <Link to="/contact">
                {t('Formular de contact', 'Форма обратной связи')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
