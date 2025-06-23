import { FlaskConical } from 'lucide-react';

export default function TestingTab() {
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center h-full text-center p-8">
      <FlaskConical className="w-16 h-16 text-primary mb-4" />
      <h1 className="text-2xl font-bold">Testing Tab</h1>
      <p className="text-muted-foreground mt-2">
        This is a hidden tab for testing purposes.
      </p>
    </div>
  );
}
