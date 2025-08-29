import { SupplyChainStage } from "@shared/schema";

interface TimelineProps {
  stages: SupplyChainStage[];
}

export function Timeline({ stages }: TimelineProps) {
  const getStageIcon = (stage: string) => {
    switch (stage.toLowerCase()) {
      case 'harvested':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
          </svg>
        );
      case 'processed & packaged':
      case 'processed':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm1 2a1 1 0 000 2h6a1 1 0 100-2H7zm6 7a1 1 0 011 1v3a1 1 0 11-2 0v-3a1 1 0 011-1zm-3 3a1 1 0 100 2h.01a1 1 0 100-2H10zm-4 1a1 1 0 011-1h.01a1 1 0 110 2H7a1 1 0 01-1-1zm1-4a1 1 0 100 2h.01a1 1 0 100-2H7zm2 0a1 1 0 100 2h.01a1 1 0 100-2H9z" clipRule="evenodd" />
          </svg>
        );
      case 'shipped':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
            <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707L16 7.586A1 1 0 0015.414 7H14z" />
          </svg>
        );
      case 'distribution center':
      case 'warehouse':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm3 2a1 1 0 000 2h6a1 1 0 100-2H7zm0 4a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
        );
      case 'delivered':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  const getStageColor = (stage: string, isCompleted: boolean) => {
    if (!isCompleted) return "bg-muted text-muted-foreground";
    
    switch (stage.toLowerCase()) {
      case 'harvested':
        return "bg-primary text-primary-foreground";
      case 'processed & packaged':
      case 'processed':
        return "bg-secondary text-secondary-foreground";
      case 'shipped':
        return "bg-accent text-accent-foreground";
      case 'distribution center':
      case 'warehouse':
        return "bg-muted text-muted-foreground";
      case 'delivered':
        return "bg-primary text-primary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const sortedStages = [...stages].sort((a, b) => parseInt(a.order) - parseInt(b.order));

  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 timeline-line"></div>

      <div className="space-y-6">
        {sortedStages.map((stage, index) => {
          const isCompleted = stage.completed === "true";
          const isLast = index === sortedStages.length - 1;
          
          return (
            <div key={stage.id} className="relative flex items-start gap-4">
              <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-4 border-background ${getStageColor(stage.stage, isCompleted)}`}>
                {getStageIcon(stage.stage)}
              </div>
              <div className={`flex-1 rounded-lg p-4 ${isLast && isCompleted ? 'bg-primary/10 border border-primary/20' : 'bg-muted'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-foreground">{stage.stage}</h4>
                  <span className={`text-sm ${isLast && isCompleted ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
                    {stage.date}
                  </span>
                </div>
                {stage.description && (
                  <p className="text-sm text-muted-foreground mb-3">{stage.description}</p>
                )}
                {stage.imageUrl && (
                  <img 
                    src={stage.imageUrl} 
                    alt={`${stage.stage} stage`}
                    className="w-full h-24 rounded-lg object-cover"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
