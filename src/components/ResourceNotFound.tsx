import React from 'react';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export const ResourceNotFound: React.FC<{ resource?: string; id?: string }> = ({
  resource = 'Resource',
  id,
}) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[50vh] flex items-center justify-center p-4">
      <div className="glass-panel border border-yellow-500/20 max-w-md w-full p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mx-auto text-yellow-400">
          <AlertCircle className="h-8 w-8" />
        </div>

        <div>
          <span className="font-montserrat uppercase tracking-[0.3em] text-yellow-400 text-xs font-bold">
            Law 2 Enforcement: Resource Audit
          </span>
          <h2 className="font-montserrat font-bold text-2xl text-white mt-2">
            {resource} Not Found
          </h2>
          <p className="text-gray-400 font-inter text-sm mt-2">
            The requested {resource.toLowerCase()} {id ? `(${id})` : ''} does not exist in the certified Supabase repository.
          </p>
        </div>

        <Button onClick={() => navigate(-1)} className="w-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-700">
          <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
        </Button>
      </div>
    </div>
  );
};
