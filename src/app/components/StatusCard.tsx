import React from 'react';
import { Card } from '@/app/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface StatusCardProps {
  icon: LucideIcon;
  title: string;
  value: string | number;
  status?: 'normal' | 'warning' | 'error';
}

export const StatusCard: React.FC<StatusCardProps> = ({ 
  icon: Icon, 
  title, 
  value, 
  status = 'normal' 
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'warning':
        return 'text-yellow-600';
      case 'error':
        return 'text-destructive';
      default:
        return 'text-primary';
    }
  };

  return (
    <Card className="p-4 flex items-center space-x-4 bg-card shadow-sm">
      <div className={`p-3 rounded-full bg-primary/10 ${getStatusColor()}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-xl mt-1">{value}</p>
      </div>
    </Card>
  );
};
