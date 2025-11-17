import { SectionTitle } from '@/components/SectionTitle';
import { Target, Users, Award, Heart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const AboutPage = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title={t('Despre ICAR', 'О ICAR')}
          subtitle={t('Misiunea și viziunea noastră', 'Наша миссия и видение')}
          centered
        />

        <div className="mt-12 space-y-12">
          {/* Mission */}
          <section>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">
                  {t('Misiunea noastră', 'Наша миссия')}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t(
                    'ICAR este o platformă educațională și psihologică dedicată dezvoltării tinerilor din Moldova. Ne propunem să oferim acces egal la educație de calitate, resurse psihologice și oportunități de performanță pentru toți elevii, indiferent de mediul lor de proveniență.',
                    'ICAR - это образовательная и психологическая платформа, посвященная развитию молодежи Молдовы. Мы стремимся предоставить равный доступ к качественному образованию, психологическим ресурсам и возможностям для достижений всем учащимся, независимо от их происхождения.'
                  )}
                </p>
              </div>
            </div>
          </section>

          {/* Objectives */}
          <section>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">
                  {t('Obiectivele principale', 'Основные цели')}
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                    <span>
                      {t(
                        'Organizarea de concursuri educaționale în diverse domenii: matematică, științe, literatură, arte și tehnologie',
                        'Организация образовательных конкурсов в различных областях: математике, науке, литературе, искусстве и технологиях'
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                    <span>
                      {t(
                        'Oferirea de consiliere psihologică gratuită pentru elevi, părinți și profesori',
                        'Предоставление бесплатной психологической консультации для учащихся, родителей и преподавателей'
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                    <span>
                      {t(
                        'Dezvoltarea abilităților de comunicare, leadership și management emoțional',
                        'Развитие навыков общения, лидерства и управления эмоциями'
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                    <span>
                      {t(
                        'Recunoașterea și premierea excelenței prin diplome, medalii și premii speciale',
                        'Признание и награждение за выдающиеся достижения дипломами, медалями и специальными призами'
                      )}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Target Groups */}
          <section>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">
                  {t('Cui ne adresăm', 'Для кого мы работаем')}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-muted/30">
                    <h4 className="font-semibold mb-2">{t('Elevi', 'Учащиеся')}</h4>
                    <p className="text-sm text-muted-foreground">
                      {t('Clasele 5-12, pasionați de învățare și competiție', '5-12 классы, увлеченные обучением и соревнованиями')}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/30">
                    <h4 className="font-semibold mb-2">{t('Profesori', 'Преподаватели')}</h4>
                    <p className="text-sm text-muted-foreground">
                      {t('Cadre didactice în căutare de resurse și metode noi', 'Педагоги в поисках новых ресурсов и методов')}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/30">
                    <h4 className="font-semibold mb-2">{t('Părinți', 'Родители')}</h4>
                    <p className="text-sm text-muted-foreground">
                      {t('Sprijin în dezvoltarea copiilor lor', 'Поддержка в развитии их детей')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Values */}
          <section>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">
                  {t('Valorile noastre', 'Наши ценности')}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {t(
                    'Credem în puterea educației de a transforma vieți. Promovăm echitatea, incluziunea și respectul pentru diversitate. Susținem dezvoltarea armonioasă – atât intelectuală, cât și emoțională – a fiecărui tânăr.',
                    'Мы верим в силу образования изменить жизнь. Мы продвигаем справедливость, инклюзивность и уважение к разнообразию. Мы поддерживаем гармоничное развитие - как интеллектуальное, так и эмоциональное - каждого молодого человека.'
                  )}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {t(
                    'ICAR nu este doar despre concursuri și rezultate – este despre crearea unui spațiu sigur unde fiecare tânăr poate să își descopere pasiunile, să își dezvolte talentele și să își construiască viitorul cu încredere.',
                    'ICAR - это не только конкурсы и результаты - это создание безопасного пространства, где каждый молодой человек может открыть свои увлечения, развить таланты и уверенно строить свое будущее.'
                  )}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
