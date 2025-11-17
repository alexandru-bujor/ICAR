import { AlertCircle } from 'lucide-react';

interface ErrorStateProps {
  message?: string;
}

export const ErrorState = ({ message = 'A apărut o eroare la încărcarea datelor.' }: ErrorStateProps) => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="flex flex-col items-center gap-3 text-center max-w-md">
        <AlertCircle className="h-12 w-12 text-destructive" />
        <p className="text-foreground font-medium">Eroare</p>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );
};
