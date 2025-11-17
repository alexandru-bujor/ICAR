import { useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const ContactPage = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Log în consolă pentru debugging (într-un website static)
    console.log('Form submitted:', formData);
    
    toast({
      title: t('Mulțumim!', 'Спасибо!'),
      description: t(
        'Mesajul tău a fost înregistrat local (simulare). În versiunea finală, acesta va fi trimis echipei ICAR.',
        'Ваше сообщение было записано локально (симуляция). В финальной версии оно будет отправлено команде ICAR.'
      ),
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title={t('Contact', 'Контакт')}
          subtitle={t('Suntem aici pentru tine. Contactează-ne oricând!', 'Мы здесь для вас. Свяжитесь с нами в любое время!')}
          centered
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              {t('Informații de contact', 'Контактная информация')}
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{t('Email', 'Эл. почта')}</h4>
                  <p className="text-muted-foreground">contact@icar.md</p>
                  <p className="text-muted-foreground">support@icar.md</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{t('Telefon', 'Телефон')}</h4>
                  <p className="text-muted-foreground">+373 22 XXX XXX</p>
                  <p className="text-muted-foreground">+373 69 XXX XXX</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{t('Adresă', 'Адрес')}</h4>
                  <p className="text-muted-foreground">
                    {t('Chișinău, Republica Moldova', 'Кишинев, Республика Молдова')}
                  </p>
                  <p className="text-muted-foreground">
                    {t('str. Exemplu nr. 1', 'ул. Пример, д. 1')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 rounded-lg bg-muted/30">
              <h4 className="font-semibold mb-2">
                {t('Program de lucru', 'Рабочие часы')}
              </h4>
              <p className="text-sm text-muted-foreground">
                {t('Luni - Vineri: 09:00 - 18:00', 'Понедельник - Пятница: 09:00 - 18:00')}
              </p>
              <p className="text-sm text-muted-foreground">
                {t('Sâmbătă - Duminică: Închis', 'Суббота - Воскресенье: Закрыто')}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              {t('Trimite-ne un mesaj', 'Отправьте нам сообщение')}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">{t('Nume complet', 'Полное имя')} *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder={t('Ion Popescu', 'Иван Попов')}
                />
              </div>

              <div>
                <Label htmlFor="email">{t('Email', 'Эл. почта')} *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="ion.popescu@example.com"
                />
              </div>

              <div>
                <Label htmlFor="subject">{t('Subiect', 'Тема')} *</Label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder={t('Subiectul mesajului', 'Тема сообщения')}
                />
              </div>

              <div>
                <Label htmlFor="message">{t('Mesaj', 'Сообщение')} *</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder={t('Scrie mesajul tău aici...', 'Напишите ваше сообщение здесь...')}
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                <Send className="mr-2 h-5 w-5" />
                {t('Trimite mesajul', 'Отправить сообщение')}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                {t(
                  '* Toate câmpurile sunt obligatorii. Răspundem de obicei în 24-48 de ore.',
                  '* Все поля обязательны. Обычно мы отвечаем в течение 24-48 часов.'
                )}
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
