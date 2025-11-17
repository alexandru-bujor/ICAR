import { Link } from 'react-router-dom';
import { Hero } from '@/components/Hero';
import { SectionTitle } from '@/components/SectionTitle';
import { NewsCard } from '@/components/NewsCard';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { useJsonData } from '@/hooks/useJsonData';
import { NewsItem } from '@/types';
import { Button } from '@/components/ui/button';
import { ArrowRight, Target, Users, Award } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const HomePage = () => {
  const { data: news, loading, error } = useJsonData<NewsItem[]>('/data/news.json');
  const { t } = useLanguage();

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
    </div>
  );
};

export default HomePage;
