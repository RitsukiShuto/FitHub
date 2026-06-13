'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { aiService } from '@/lib/services/ai';
import { projectService } from '@/lib/services/project';
import { ArrowLeft, ArrowRight, Check, Loader2, Target, Zap, Settings } from 'lucide-react';

export default function NewProjectPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    goal: '',
    daysPerWeek: '',
    equipment: '',
  });
  const [focusPoints, setFocusPoints] = useState<string[]>([]);

  const handleNext = async () => {
    if (step === 2) {
      setLoading(true);
      try {
        const resources = `${formData.daysPerWeek} days/week, Equipment: ${formData.equipment}`;
        const points = await aiService.generateFocusPoints(formData.goal, resources);
        setFocusPoints(points);
        setStep(3);
      } catch (error) {
        console.error('Failed to generate focus points:', error);
        // Fallback or error message
        setFocusPoints([
          "Consistent training frequency",
          "Focus on progressive overload",
          "Prioritize recovery"
        ]);
        setStep(3);
      } finally {
        setLoading(false);
      }
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleCreate = async () => {
    setLoading(true);
    try {
      // Mock user ID for now as instructed in the fix task
      const userId = 'user-1'; 
      
      const description = `Resources: ${formData.daysPerWeek} days/week, ${formData.equipment}\n\nFocus Points:\n${focusPoints.map(p => `- ${p}`).join('\n')}`;
      
      await projectService.createProject(userId, {
        name: formData.name,
        goal: formData.goal,
        description: description,
      });
      
      router.push('/dashboard');
    } catch (error) {
      console.error('Failed to create project:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Project Name</label>
              <Input 
                placeholder="e.g. Summer Shred 2024" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Goal Description</label>
              <Input 
                placeholder="What do you want to achieve?" 
                value={formData.goal}
                onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
              />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Days per Week</label>
              <Input 
                type="number"
                placeholder="3" 
                value={formData.daysPerWeek}
                onChange={(e) => setFormData({ ...formData, daysPerWeek: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Available Equipment</label>
              <Input 
                placeholder="e.g. Full gym, Dumbbells, Bodyweight" 
                value={formData.equipment}
                onChange={(e) => setFormData({ ...formData, equipment: e.target.value })}
              />
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">Based on your goal and resources, AI suggests focusing on:</p>
            <div className="space-y-3">
              {focusPoints.map((point, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-700">
                    <Check className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">{point}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div className="grid gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start gap-3">
                <Target className="mt-1 h-5 w-5 text-slate-400" />
                <div>
                  <h4 className="font-semibold text-slate-900">{formData.name}</h4>
                  <p className="text-sm text-slate-600">{formData.goal}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Settings className="mt-1 h-5 w-5 text-slate-400" />
                <div>
                  <p className="text-sm text-slate-600">{formData.daysPerWeek} days per week</p>
                  <p className="text-sm text-slate-600">Using: {formData.equipment}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Zap className="mt-1 h-5 w-5 text-slate-400" />
                <div className="space-y-1">
                  {focusPoints.map((point, i) => (
                    <p key={i} className="text-sm text-slate-600">• {point}</p>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-500">Ready to start your project?</p>
          </div>
        );
      default:
        return null;
    }
  };

  const getStepTitle = () => {
    switch (step) {
      case 1: return "Define your goal";
      case 2: return "Available resources";
      case 3: return "Strategic focus points";
      case 4: return "Confirm & Commit";
      default: return "";
    }
  };

  const getStepDescription = () => {
    switch (step) {
      case 1: return "Tell us what you want to achieve.";
      case 2: return "How much time and equipment do you have?";
      case 3: return "AI-generated strategy for your success.";
      case 4: return "Review your project details.";
      default: return "";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="mx-auto max-w-lg">
        <header className="mb-8 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-slate-900 text-white font-bold">F</div>
          <span className="text-lg font-bold tracking-tight">FitHub Wizard</span>
        </header>

        <Card className="border-slate-200 shadow-lg">
          <CardHeader>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Step {step} of 4</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i} 
                    className={`h-1 w-8 rounded-full ${i <= step ? 'bg-green-500' : 'bg-slate-200'}`} 
                  />
                ))}
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">{getStepTitle()}</CardTitle>
            <CardDescription>{getStepDescription()}</CardDescription>
          </CardHeader>
          <CardContent>
            {renderStep()}
          </CardContent>
          <CardFooter className="flex justify-between border-t border-slate-100 pt-6">
            {step > 1 ? (
              <Button variant="outline" onClick={handleBack} disabled={loading}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
            ) : (
              <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
            )}
            
            {step < 4 ? (
              <Button 
                onClick={handleNext} 
                disabled={loading || (step === 1 && (!formData.name || !formData.goal)) || (step === 2 && !formData.daysPerWeek)}
              >
                {loading ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                ) : (
                  <>Next <ArrowRight className="ml-2 h-4 w-4" /></>
                )}
              </Button>
            ) : (
              <Button onClick={handleCreate} disabled={loading} className="bg-green-600 hover:bg-green-700 text-white">
                {loading ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating...</>
                ) : (
                  <>Create Project <Check className="ml-2 h-4 w-4" /></>
                )}
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
