import React from 'react';
import { Card } from '@/app/components/ui/card';
import { useApp } from '@/app/contexts/AppContext';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { Calendar, Clock, Sprout } from 'lucide-react';

export const JobHistory: React.FC = () => {
  const { jobHistory } = useApp();

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    }
    if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    }
    return `${secs}s`;
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl mb-6">Job History</h1>

      {jobHistory.length === 0 ? (
        <Card className="p-8 text-center">
          <Sprout className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-xl mb-2">No Jobs Yet</h3>
          <p className="text-muted-foreground">
            Your completed planting jobs will appear here.
          </p>
        </Card>
      ) : (
        <ScrollArea className="h-[calc(100vh-200px)]">
          <div className="space-y-4">
            {jobHistory.map((job) => (
              <Card key={job.id} className="p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg mb-1">{job.jobName}</h3>
                    <div className="flex items-center text-sm text-muted-foreground space-x-4">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(job.dateTime)}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {formatTime(job.dateTime)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Saplings Planted</p>
                    <div className="flex items-center">
                      <Sprout className="w-5 h-5 mr-2 text-primary" />
                      <span className="text-xl">{job.saplingsPlanted}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Duration</p>
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 mr-2 text-primary" />
                      <span className="text-xl">{formatDuration(job.duration)}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  );
};
