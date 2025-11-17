import { Trophy } from 'lucide-react';
import { ContestResultRow } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { useLanguage } from '@/contexts/LanguageContext';

interface ResultsTableProps {
  results: ContestResultRow[];
}

export const ResultsTable = ({ results }: ResultsTableProps) => {
  const { t } = useLanguage();

  const getMedalColor = (place: number | string) => {
    const placeNum = typeof place === 'string' ? parseInt(place) : place;
    if (placeNum === 1) return 'text-gold';
    if (placeNum === 2) return 'text-muted-foreground';
    if (placeNum === 3) return 'text-amber-600';
    return 'text-foreground';
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-20">{t('Loc', 'Место')}</TableHead>
            <TableHead>{t('Participant', 'Участник')}</TableHead>
            <TableHead className="hidden md:table-cell">{t('Școală', 'Школа')}</TableHead>
            <TableHead className="text-center">{t('Punctaj', 'Баллы')}</TableHead>
            <TableHead className="hidden sm:table-cell">{t('Mențiune', 'Награда')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {results.map((result, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                  {(typeof result.place === 'number' ? result.place : parseInt(result.place)) <= 3 && (
                    <Trophy className={`h-4 w-4 ${getMedalColor(result.place)}`} />
                  )}
                  <span className={getMedalColor(result.place)}>{result.place}</span>
                </div>
              </TableCell>
              <TableCell className="font-medium">{result.participant}</TableCell>
              <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                {result.school || '-'}
              </TableCell>
              <TableCell className="text-center font-semibold">{result.score || '-'}</TableCell>
              <TableCell className="hidden sm:table-cell">
                {result.mention && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gold/10 text-gold">
                    {result.mention}
                  </span>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
