import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { useLocalization } from '../localization/LocalizationContext';
import { 
  Wind, 
  Brain, 
  Activity, 
  Utensils, 
  Heart,
  Play,
  Pause,
  RotateCcw,
  Clock,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { dataService } from '../services/dataService';
import { Exercise, Recipe } from '../types';

export const DailyTipsPage: React.FC = () => {
  const { t } = useLocalization();
  const [searchParams] = useSearchParams();
  const [exercises] = useState<Exercise[]>(() => dataService.getExercises());
  const [recipes] = useState<Recipe[]>(() => dataService.getRecipes());
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const isExpanded = (sectionId: string) => expandedSections.includes(sectionId);
  const [isExerciseActive, setIsExerciseActive] = useState(false);
  const [exerciseTimer, setExerciseTimer] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [breathingPhase, setBreathingPhase] = useState(0); // 0: inhale, 1: hold, 2: exhale, 3: hold empty

  // Timer effect for exercises
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isExerciseActive && selectedExercise) {
      interval = setInterval(() => {
        setExerciseTimer(prev => {
          if (prev >= selectedExercise.duration * 60) {
            setIsExerciseActive(false);
            setBreathingPhase(0);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isExerciseActive, selectedExercise]);

  // Breathing animation effect for 4-1-4-1 pattern
  useEffect(() => {
    let breathingInterval: NodeJS.Timeout;
    
    if (isExerciseActive && selectedExercise?.type === 'breathing') {
      const breathingCycle = [4, 1, 4, 1]; // inhale, hold, exhale, hold empty
      let phaseTimer = 0;
      
      breathingInterval = setInterval(() => {
        phaseTimer++;
        
        if (phaseTimer >= breathingCycle[breathingPhase]) {
          setBreathingPhase(prev => (prev + 1) % 4);
          phaseTimer = 0;
        }
        
        // Update current step based on breathing phase
        setCurrentStep(breathingPhase + 1); // Instructions are 1-indexed
      }, 1000);
    } else {
      setBreathingPhase(0);
      setCurrentStep(0);
    }
    
    return () => clearInterval(breathingInterval);
  }, [isExerciseActive, selectedExercise, breathingPhase]);

  // Handle URL parameters to open specific sections
  useEffect(() => {
    const section = searchParams.get('section');
    if (section && !expandedSections.includes(section)) {
      setExpandedSections(prev => [...prev, section]);
    }
  }, [searchParams, expandedSections]);

  const startExercise = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setExerciseTimer(0);
    setCurrentStep(0);
    setBreathingPhase(0);
    setIsExerciseActive(true);
  };

  const pauseExercise = () => {
    setIsExerciseActive(!isExerciseActive);
  };

  const resetExercise = () => {
    setIsExerciseActive(false);
    setExerciseTimer(0);
    setCurrentStep(0);
    setBreathingPhase(0);
  };

  const closeExercise = () => {
    setSelectedExercise(null);
    setIsExerciseActive(false);
    setExerciseTimer(0);
    setCurrentStep(0);
    setBreathingPhase(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getBreathingPhaseText = () => {
    const phases = [
      "Inhale slowly through your nose for 4 counts",
      "Hold your breath for 1 count", 
      "Exhale slowly through your mouth for 4 counts",
      "Hold empty for 1 count"
    ];
    return phases[breathingPhase];
  };

  const getBreathingInstructions = () => [
    "Sit comfortably with your back straight",
    "Inhale slowly through your nose for 4 counts",
    "Hold your breath for 1 count",
    "Exhale slowly through your mouth for 4 counts", 
    "Hold empty for 1 count",
    "Repeat for 2 minutes"
  ];

  const exercisesByType = {
    breathing: exercises.filter(e => e.type === 'breathing'),
    grounding: exercises.filter(e => e.type === 'grounding'),
    movement: exercises.filter(e => e.type === 'movement'),
    relaxation: exercises.filter(e => e.type === 'relaxation')
  };

  const weeklyRecipes = recipes.slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {t.dailyTips.title}
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          {t.dailyTips.subtitle}
        </p>
      </div>

      {/* Buton 1: Sfaturi pentru gestionarea stresului */}
      <Card>
        <button
          onClick={() => toggleSection('stress-management')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <Wind className="h-8 w-8 text-blue-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.dailyTips.stressManagement.title}</h2>
          </div>
          {isExpanded('stress-management') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('stress-management') && (
          <div className="mt-6 space-y-6">
            <p className="text-gray-700 leading-relaxed">
              {t.dailyTips.stressManagement.description}
            </p>
            
            <div className="space-y-6">
              {/* Technique 1: 4-1-4-1 Breathing */}
              <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-semibold mr-3">
                    1
                  </div>
                  <h3 className="font-semibold text-blue-900 text-lg">Respirație în 4-1-4-1</h3>
                </div>
                <div className="text-blue-800 space-y-3">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="text-center p-3 bg-blue-100 rounded-lg">
                      <div className="font-medium">Inspiră</div>
                      <div className="text-2xl font-bold text-blue-600">4s</div>
                    </div>
                    <div className="text-center p-3 bg-blue-100 rounded-lg">
                      <div className="font-medium">Ține</div>
                      <div className="text-2xl font-bold text-blue-600">1s</div>
                    </div>
                    <div className="text-center p-3 bg-blue-100 rounded-lg">
                      <div className="font-medium">Expiră</div>
                      <div className="text-2xl font-bold text-blue-600">4s</div>
                    </div>
                    <div className="text-center p-3 bg-blue-100 rounded-lg">
                      <div className="font-medium">Pauză</div>
                      <div className="text-2xl font-bold text-blue-600">1s</div>
                    </div>
                  </div>
                  <p className="text-sm italic">Fă acest exercițiu 2-3 minute și vei vedea că relaxarea apare.</p>
                </div>
              </div>

              {/* Technique 2: 5-4-3-2-1 Grounding */}
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-semibold mr-3">
                    2
                  </div>
                  <h3 className="font-semibold text-green-900 text-lg">Tehnica 5-4-3-2-1 (ancorare)</h3>
                </div>
                <div className="text-green-800 space-y-3">
                  <p className="font-medium mb-3">Numește:</p>
                  <div className="grid gap-2">
                    <div className="flex items-center p-2 bg-green-100 rounded-lg">
                      <span className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">5</span>
                      <span>lucruri pe care le vezi</span>
                    </div>
                    <div className="flex items-center p-2 bg-green-100 rounded-lg">
                      <span className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">4</span>
                      <span>pe care le simți (atingi)</span>
                    </div>
                    <div className="flex items-center p-2 bg-green-100 rounded-lg">
                      <span className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">3</span>
                      <span>pe care le auzi</span>
                    </div>
                    <div className="flex items-center p-2 bg-green-100 rounded-lg">
                      <span className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">2</span>
                      <span>pe care le miroși</span>
                    </div>
                    <div className="flex items-center p-2 bg-green-100 rounded-lg">
                      <span className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
                      <span>pe care îl guști</span>
                    </div>
                  </div>
                  <p className="text-sm italic bg-green-100 p-3 rounded-lg">Ajută mult când ești copleșit.</p>
                </div>
              </div>

              {/* Technique 3: Progressive Muscle Relaxation */}
              <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-semibold mr-3">
                    3
                  </div>
                  <h3 className="font-semibold text-purple-900 text-lg">Încordare și relaxare musculară</h3>
                </div>
                <div className="text-purple-800 space-y-3">
                  <div className="flex items-center justify-between bg-purple-100 p-4 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center mr-3">
                        <span className="text-purple-700 font-bold">💪</span>
                      </div>
                      <div>
                        <div className="font-medium">Încordează mușchii</div>
                        <div className="text-sm">(pumni, umeri)</div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">5s</div>
                  </div>
                  <div className="flex items-center justify-between bg-purple-100 p-4 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center mr-3">
                        <span className="text-purple-700 font-bold">😌</span>
                      </div>
                      <div>
                        <div className="font-medium">Relaxează</div>
                        <div className="text-sm">complet</div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">10s</div>
                  </div>
                  <p className="text-sm italic text-center">Repetă de 3 ori</p>
                </div>
              </div>

              {/* Technique 4: Movement Break */}
              <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-semibold mr-3">
                    4
                  </div>
                  <h3 className="font-semibold text-orange-900 text-lg">Pauză de mișcare</h3>
                </div>
                <div className="text-orange-800 space-y-3">
                  <div className="grid md:grid-cols-3 gap-3">
                    <div className="text-center p-3 bg-orange-100 rounded-lg">
                      <div className="text-2xl mb-2">🧍</div>
                      <div className="font-medium">Ridică-te</div>
                    </div>
                    <div className="text-center p-3 bg-orange-100 rounded-lg">
                      <div className="text-2xl mb-2">🤸</div>
                      <div className="font-medium">Întinde-te</div>
                    </div>
                    <div className="text-center p-3 bg-orange-100 rounded-lg">
                      <div className="text-2xl mb-2">🚶</div>
                      <div className="font-medium">Mergi</div>
                    </div>
                  </div>
                  <p className="text-sm italic text-center bg-orange-100 p-3 rounded-lg">
                    1–2 minute. Chiar și mișcarea ușoară scade tensiunea.
                  </p>
                </div>
              </div>

              {/* Technique 5: Breathing + Calming Thoughts */}
              <div className="bg-indigo-50 p-6 rounded-lg border-l-4 border-indigo-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-indigo-500 text-white rounded-full flex items-center justify-center font-semibold mr-3">
                    5
                  </div>
                  <h3 className="font-semibold text-indigo-900 text-lg">Respirație + gând calmant</h3>
                </div>
                <div className="text-indigo-800 space-y-4">
                  <div className="bg-indigo-100 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <span className="text-indigo-600 mr-2">🌬️ Inspiră lent</span>
                    </div>
                    <div className="italic font-medium text-indigo-700">
                      "Sunt în siguranță."
                    </div>
                  </div>
                  <div className="bg-indigo-100 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <span className="text-indigo-600 mr-2">💨 Expiră</span>
                    </div>
                    <div className="italic font-medium text-indigo-700">
                      "Tensiunea se duce."
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Buton 2: Sfaturi pentru igiena somnului */}
      <Card>
        <button
          onClick={() => toggleSection('sleep-hygiene')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-purple-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.dailyTips.sleepHygiene.title}</h2>
          </div>
          {isExpanded('sleep-hygiene') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('sleep-hygiene') && (
          <div className="mt-6 space-y-6">
            <p className="text-gray-700 leading-relaxed">
              {t.dailyTips.sleepHygiene.description}
            </p>
            
            <div className="space-y-6">
              {/* Introduction */}
              <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-400">
                <p className="text-purple-800 leading-relaxed">
                  Este esențială pentru odihnă. Știm că avem stări de oboseală mai puternice și, dacă nu gestionăm acest aspect, nu reușim să ne odihnim suficient. Dacă avem o igienă a somnului, aceasta are un rol protector în degradarea accelerată a sănătății.
                </p>
              </div>

              {/* Small but Important Tips */}
              <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <h3 className="font-semibold text-blue-900 text-lg mb-4">Sfaturi mici, dar importante</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">📝</span>
                    <span className="text-blue-800 text-sm">Notează pe hârtie grijile sau planurile pentru a doua zi</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">🤐</span>
                    <span className="text-blue-800 text-sm">Evită discuțiile stresante seara</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">☕</span>
                    <span className="text-blue-800 text-sm">Evită cofeina cu cel puțin 6 ore înainte de somn</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">🍽️</span>
                    <span className="text-blue-800 text-sm">Nu mânca greu seara; alege gustări ușoare dacă ți-e foame</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">🍷</span>
                    <span className="text-blue-800 text-sm">Limitează alcoolul – poate perturba somnul</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">🌙</span>
                    <span className="text-blue-800 text-sm">Dormitorul să fie întunecat, liniștit și răcoros</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">🛏️</span>
                    <span className="text-blue-800 text-sm">Folosește patul doar pentru somn și relaxare (nu telefon, TV)</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">📱</span>
                    <span className="text-blue-800 text-sm">Reduce lumina albastră cu 1 oră înainte de culcare</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">⏰</span>
                    <span className="text-blue-800 text-sm">Culcă-te și trezește-te la aceeași oră, inclusiv în weekend</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">😴</span>
                    <span className="text-blue-800 text-sm">Evită somnul de zi mai lung de 20–30 de minute</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">🔄</span>
                    <span className="text-blue-800 text-sm">Fă rutina în fiecare seară, chiar dacă nu ți-e somn</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">🌬️</span>
                    <span className="text-blue-800 text-sm">Dacă te trezești noaptea, repetă doar respirația</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">💤</span>
                    <span className="text-blue-800 text-sm">Nu forța somnul – lasă-l să vină</span>
                  </div>
                </div>
              </div>

              {/* 15-Minute Sleep Routine */}
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <h3 className="font-semibold text-green-900 text-lg mb-4">Rutina de 15 minute pentru somn</h3>
                
                {/* Minutes 0-5: Disconnect */}
                <div className="mb-6 bg-green-100 p-4 rounded-lg">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center text-sm mr-3">
                      5min
                    </div>
                    <h4 className="font-semibold text-green-900">Deconectare</h4>
                  </div>
                  <div className="text-green-800 space-y-2">
                    <div className="flex items-center">
                      <span className="text-green-600 mr-2">📱</span>
                      <span className="text-sm">Oprește telefonul / ecranele sau pune-le pe „silent"</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-green-600 mr-2">💡</span>
                      <span className="text-sm">Diminuează lumina din cameră</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-green-600 mr-2">💭</span>
                      <span className="text-sm italic">Spune-ți: „Ziua s-a încheiat, acum e timp de odihnă."</span>
                    </div>
                  </div>
                </div>

                {/* Minutes 5-10: Physical Relaxation */}
                <div className="mb-6 bg-green-100 p-4 rounded-lg">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center text-sm mr-3">
                      5min
                    </div>
                    <h4 className="font-semibold text-green-900">Relaxare fizică</h4>
                  </div>
                  <div className="text-green-800 space-y-2">
                    <div className="flex items-center">
                      <span className="text-green-600 mr-2">🚿</span>
                      <span className="text-sm">Duș cald sau</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-green-600 mr-2">🤸</span>
                      <span className="text-sm">Stretching ușor (gât, umeri, spate) sau</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-green-600 mr-2">💪</span>
                      <span className="text-sm">Încordează și relaxează mușchii (cap → picioare)</span>
                    </div>
                  </div>
                </div>

                {/* Minutes 10-13: Calming Breathing */}
                <div className="mb-6 bg-green-100 p-4 rounded-lg">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center text-sm mr-3">
                      3min
                    </div>
                    <h4 className="font-semibold text-green-900">Respirație care calmează</h4>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    <div className="text-center p-2 bg-white rounded-lg">
                      <div className="text-green-600 font-medium">Inspiră</div>
                      <div className="text-lg font-bold text-green-700">4s</div>
                    </div>
                    <div className="text-center p-2 bg-white rounded-lg">
                      <div className="text-green-600 font-medium">Ține</div>
                      <div className="text-lg font-bold text-green-700">1s</div>
                    </div>
                    <div className="text-center p-2 bg-white rounded-lg">
                      <div className="text-green-600 font-medium">Expiră</div>
                      <div className="text-lg font-bold text-green-700">4s</div>
                    </div>
                  </div>
                  <p className="text-green-800 text-sm text-center">Repetă de 5–6 ori</p>
                </div>

                {/* Minutes 13-15: Mind Calming */}
                <div className="bg-green-100 p-4 rounded-lg">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">
                      2min
                    </div>
                    <h4 className="font-semibold text-green-900">Liniștirea minții</h4>
                  </div>
                  <div className="text-green-800 space-y-2">
                    <div className="flex items-center">
                      <span className="text-green-600 mr-2">📝</span>
                      <span className="text-sm">Notează pe hârtie 1–2 lucruri pentru mâine</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-600 mr-2">💭</span>
                      <div className="text-sm">
                        <div>Alege un gând calmant, de exemplu:</div>
                        <div className="italic font-medium mt-1 p-2 bg-white rounded">
                          „Sunt în siguranță. Corpul meu știe să se odihnească."
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Buton 3: Sfaturi pentru mișcarea regulată */}
      <Card>
        <button
          onClick={() => toggleSection('regular-movement')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <Activity className="h-8 w-8 text-green-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.dailyTips.regularMovement.title}</h2>
          </div>
          {isExpanded('regular-movement') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('regular-movement') && (
          <div className="mt-6 space-y-6">
            <p className="text-gray-700 leading-relaxed">
              {t.dailyTips.regularMovement.description}
            </p>
            
            <div className="space-y-6">
              {/* Introduction */}
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400">
                <p className="text-green-800 leading-relaxed font-medium text-center">
                  Ideea este <i>puțin, constant și fără durere.</i>
                </p>
              </div>

              {/* General Guidelines */}
              <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <h3 className="font-semibold text-blue-900 text-lg mb-4">Principii importante</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">📅</span>
                    <span className="text-blue-800 text-sm">Fă programul zilnic sau de minimum 5 ori pe săptămână</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">🐌</span>
                    <span className="text-blue-800 text-sm">Mișcă-te fără grabă, într-un ritm confortabil</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">⚠️</span>
                    <span className="text-blue-800 text-sm">Dacă apare durerea oprește-te; oboseala ușoară este normală</span>
                  </div>
                  <div className="flex items-start p-3 bg-blue-100 rounded-lg">
                    <span className="text-blue-600 mr-2">⏱️</span>
                    <span className="text-blue-800 text-sm">Poți împărți programul în 2 sesiuni de 15 minute</span>
                  </div>
                </div>
              </div>

              {/* Simple 15-Minute Movement */}
              <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm mr-3">
                    15min
                  </div>
                  <h3 className="font-semibold text-orange-900 text-lg">Mișcare simplă 15 minute</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-orange-100 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <span className="text-orange-600 mr-2">🚶</span>
                      <h4 className="font-semibold text-orange-900">Mers pe jos</h4>
                    </div>
                    <p className="text-orange-800 text-sm">
                      În jurul blocului, până la birou sau până la magazin
                    </p>
                  </div>

                  <div className="bg-orange-100 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <span className="text-orange-600 mr-2">🪑</span>
                      <h4 className="font-semibold text-orange-900">Ridicat de pe scaun</h4>
                    </div>
                    <p className="text-orange-800 text-sm">
                      5–10 ridicări lente, ținându-te de spătar
                    </p>
                  </div>

                  <div className="bg-orange-100 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <span className="text-orange-600 mr-2">🏢</span>
                      <h4 className="font-semibold text-orange-900">Urcat pe scări</h4>
                    </div>
                    <p className="text-orange-800 text-sm">
                      1–2 etaje pe scări, dacă este posibil, în ritm lent
                    </p>
                  </div>
                </div>
              </div>

              {/* Chair Exercises */}
              <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <h3 className="font-semibold text-purple-900 text-lg mb-4">Mișcări pe scaun, ideal pentru început</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-purple-100 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <span className="text-purple-600 mr-2">🙌</span>
                        <h4 className="font-semibold text-purple-900">Ridicări de brațe</h4>
                      </div>
                      <span className="text-purple-600 font-bold">10x</span>
                    </div>
                    <p className="text-purple-800 text-sm">Deasupra capului</p>
                  </div>

                  <div className="bg-purple-100 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <span className="text-purple-600 mr-2">🔄</span>
                        <h4 className="font-semibold text-purple-900">Rotiri de umeri</h4>
                      </div>
                      <span className="text-purple-600 font-bold">10+10</span>
                    </div>
                    <p className="text-purple-800 text-sm">10 înainte, 10 înapoi</p>
                  </div>

                  <div className="bg-purple-100 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <span className="text-purple-600 mr-2">🦵</span>
                      <h4 className="font-semibold text-purple-900">Ridicări de genunchi</h4>
                    </div>
                    <p className="text-purple-800 text-sm">Alternative, stând pe scaun</p>
                  </div>

                  <div className="bg-purple-100 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <span className="text-purple-600 mr-2">🦢</span>
                      <h4 className="font-semibold text-purple-900">Întinderi ale gâtului</h4>
                    </div>
                    <p className="text-purple-800 text-sm">Stânga/dreapta, fără forțare</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Buton 4: Sfaturi pentru o dietă echilibrată */}
      <Card>
        <button
          onClick={() => toggleSection('balanced-diet')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <Utensils className="h-8 w-8 text-orange-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.dailyTips.balancedDiet.title}</h2>
          </div>
          {isExpanded('balanced-diet') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('balanced-diet') && (
          <div className="mt-6 space-y-6">
            <p className="text-gray-700 leading-relaxed">
              {t.dailyTips.balancedDiet.description}
            </p>
            
            <div className="space-y-6">
              {/* Anti-inflammatory Diet */}
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <h3 className="font-semibold text-green-900 text-lg mb-4">Dieta anti-inflamatoare</h3>
                
                <div className="space-y-4">
                  {/* Optimal Content */}
                  <div className="bg-green-100 p-4 rounded-lg">
                    <div className="flex items-start mb-3">
                      <span className="text-green-600 mr-2">✅</span>
                      <h4 className="font-semibold text-green-900">Un conținut optim de:</h4>
                    </div>
                    <div className="text-green-800 text-sm space-y-2 ml-6">
                      <div className="flex items-start">
                        <span className="text-green-600 mr-2">🥩</span>
                        <span>Proteine, fibre și acizi grași nesaturați</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-green-600 mr-2">💊</span>
                        <span>Vitamine și minerale (seleniu, potasiu, iod, cupru, zinc, magneziu, fier)</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-green-600 mr-2">🌟</span>
                        <span>Vitaminele A, C, D, E și complexul de vitamine B</span>
                      </div>
                    </div>
                  </div>

                  {/* Reductions */}
                  <div className="bg-yellow-100 p-4 rounded-lg">
                    <div className="flex items-start mb-3">
                      <span className="text-yellow-600 mr-2">⚠️</span>
                      <h4 className="font-semibold text-yellow-900">Reducerea:</h4>
                    </div>
                    <div className="text-yellow-800 text-sm space-y-2 ml-6">
                      <div className="flex items-start">
                        <span className="text-yellow-600 mr-2">🥛</span>
                        <span>Lactozei</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-yellow-600 mr-2">🌾</span>
                        <span>Glutenului (conține gliadină, o proteină ce interacționează cu antigenii tiroidieni)</span>
                      </div>
                    </div>
                  </div>

                  {/* Limitations */}
                  <div className="bg-red-100 p-4 rounded-lg">
                    <div className="flex items-start mb-3">
                      <span className="text-red-600 mr-2">🚫</span>
                      <h4 className="font-semibold text-red-900">Limitarea:</h4>
                    </div>
                    <div className="text-red-800 text-sm ml-6">
                      <div className="flex items-start">
                        <span className="text-red-600 mr-2">🏭</span>
                        <span>Alimentelor procesate și ultra-procesate</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recipes Section */}
              <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <span className="text-blue-600 mr-2 text-2xl">👩‍🍳</span>
                  <h3 className="font-semibold text-blue-900 text-lg">Rețete</h3>
                </div>
                
                <div className="bg-blue-100 p-4 rounded-lg">
                  <div className="text-blue-800 space-y-3">
                    <div className="flex items-start">
                      <span className="text-blue-600 mr-2">📅</span>
                      <span className="text-sm">
                        <strong>Mai jos găsești 3 rețete</strong> potrivite cu cerințele nutriționale ale acestei afecțiuni. Te vei putea inspira.
                      </span>
                    </div>
                    
                    {/* <div className="flex items-start">
                      <span className="text-blue-600 mr-2">🤝</span>
                      <span className="text-sm">
                        De asemenea, <strong>și tu poți încărca rețetele tale favorite</strong> care îți fac bine, pentru ca și alți membri ai comunității noastre să le poată găti.
                      </span>
                    </div> */}

                    
                  </div>
                  
                </div>
                <div className="grid md:grid-cols-3 gap-6 mt-4">
                {weeklyRecipes.map((recipe) => (
                  <div key={recipe.id} className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">{recipe.title}</h4>
                    <p className="text-gray-600 text-sm mb-3">{recipe.description}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {recipe.isAntiInflammatory && (
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                          Anti-inflamator
                        </span>
                      )}
                      {recipe.isLowGluten && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          Fără gluten
                        </span>
                      )}
                      {recipe.isLowLactose && (
                        <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                          Fără lactoză
                        </span>
                      )}
                    </div>
                    <Button variant="outline" size="sm">
                      {t.dailyTips.common.viewRecipe}
                    </Button>
                  </div>
                ))}
              </div>
              </div>
            </div>
            
            
          </div>
        )}
      </Card>

      {/* Buton 5: Sfaturi pentru activități făcute cu sens */}
      <Card>
        <button
          onClick={() => toggleSection('meaningful-activities')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-pink-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.dailyTips.meaningfulActivities.title}</h2>
          </div>
          {isExpanded('meaningful-activities') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('meaningful-activities') && (
          <div className="mt-6 space-y-6">
            <p className="text-gray-700 leading-relaxed">
              {t.dailyTips.meaningfulActivities.description}
            </p>
            
            <div className="space-y-6">
              {/* Joyful Movement with Loved Ones */}
              <div className="bg-pink-50 p-6 rounded-lg border-l-4 border-pink-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <span className="text-pink-600 mr-2 text-2xl">💃</span>
                  <h3 className="font-semibold text-pink-900 text-lg">Mișcarea făcută cu bucurie</h3>
                </div>
                <div className="bg-pink-100 p-4 rounded-lg">
                  <p className="text-pink-800 text-sm leading-relaxed">
                    Timpul petrecut cu oamenii dragi - <strong>cheamă cu tine un membru al familiei sau un prieten bun</strong>, și mișcarea regulată va fi mai plăcută.
                  </p>
                </div>
              </div>

              {/* Creative Acts */}
              <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <span className="text-purple-600 mr-2 text-2xl">🎨</span>
                  <h3 className="font-semibold text-purple-900 text-lg">Actele de creație</h3>
                </div>
                <div className="bg-purple-100 p-4 rounded-lg">
                  <p className="text-purple-800 text-sm leading-relaxed">
                    Dacă îți place să meșterești ceva, <strong>fă-o fără reținere</strong>; te va bucura mai mult decât te aștepți. Pictează, dansează, ascultă muzică, sau doar privește un colț din natură.
                  </p>
                </div>
              </div>

              {/* Volunteering */}
              <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <span className="text-blue-600 mr-2 text-2xl">🤝</span>
                  <h3 className="font-semibold text-blue-900 text-lg">Voluntariatul</h3>
                </div>
                <div className="bg-blue-100 p-4 rounded-lg">
                  <p className="text-blue-800 text-sm leading-relaxed">
                    Caută în comunitatea ta <strong>un loc unde este nevoie de ajutor</strong> și aportul tău îți va aduce sens și bucurie.
                  </p>
                </div>
              </div>

              {/* Mindful Moments */}
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <span className="text-green-600 mr-2 text-2xl">🧘</span>
                  <h3 className="font-semibold text-green-900 text-lg">Momentele de liniște conștientă (precum mindfulness-ul)</h3>
                </div>
                <div className="bg-green-100 p-4 rounded-lg">
                  <p className="text-green-800 text-sm leading-relaxed">
                    Stai în liniște, într-o poziție confortabilă și <strong>ascultă doar sunetele din jur</strong>, ca mai apoi să te concentrezi doar pe propria ta respirație. Vei vedea că acel moment prezent e neprețuit.
                  </p>
                </div>
              </div>

              {/* Hobbies with Friends */}
              <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-400 transform hover:scale-[1.02] transition-all duration-300 ease-in-out hover:shadow-lg">
                <div className="flex items-center mb-4">
                  <span className="text-orange-600 mr-2 text-2xl">👭</span>
                  <h3 className="font-semibold text-orange-900 text-lg">Hobby-urile practicate împreună cu prietenii</h3>
                </div>
                <div className="bg-orange-100 p-4 rounded-lg">
                  <p className="text-orange-800 text-sm leading-relaxed">
                    <strong>Găsești hobby-uri comune cu prietenele tale</strong> și practicați împreună, măcar o dată pe săptămână. Vă veți distra și relaxa.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Exerciții de respirație - la sfârșitul paginii */}
      <Card>
        <button
          onClick={() => toggleSection('breathing-exercises')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <Wind className="h-8 w-8 text-indigo-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.dailyTips.breathingExercises.title}</h2>
          </div>
          {isExpanded('breathing-exercises') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('breathing-exercises') && (
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {exercisesByType.breathing.map((exercise) => (
              <Card key={exercise.id} hover>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">{exercise.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">{exercise.description}</p>
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <Clock className="h-4 w-4 mr-1" />
                      {exercise.duration} {t.dailyTips.common.minutes}
                    </div>
                  </div>
                </div>
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => startExercise(exercise)}
                  leftIcon={<Play className="h-4 w-4" />}
                >
                  {t.dailyTips.breathingExercises.startExercise}
                </Button>
              </Card>
            ))}
            
            {exercisesByType.grounding.map((exercise) => (
              <Card key={exercise.id} hover>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">{exercise.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">{exercise.description}</p>
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <Clock className="h-4 w-4 mr-1" />
                      {exercise.duration} {t.dailyTips.common.minutes}
                    </div>
                  </div>
                </div>
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => startExercise(exercise)}
                  leftIcon={<Brain className="h-4 w-4" />}
                >
                  {t.dailyTips.breathingExercises.startExercise}
                </Button>
              </Card>
            ))}
          </div>
        )}
      </Card>

      {/* Exercise Modal */}
      <Modal
        isOpen={!!selectedExercise}
        onClose={closeExercise}
        title={selectedExercise?.name}
        size="lg"
      >
        {selectedExercise && (
          <div className="space-y-6">
            {/* Timer and Controls */}
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-4">
                {formatTime(exerciseTimer)}
              </div>
              <div className="flex justify-center gap-4">
                <Button
                  variant={isExerciseActive ? "outline" : "primary"}
                  onClick={pauseExercise}
                  leftIcon={isExerciseActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                >
                  {isExerciseActive ? t.dailyTips.common.pause : t.dailyTips.common.start}
                </Button>
                <Button
                  variant="ghost"
                  onClick={resetExercise}
                  leftIcon={<RotateCcw className="h-4 w-4" />}
                >
                  {t.dailyTips.common.reset}
                </Button>
              </div>
            </div>

            {/* Instructions */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{t.dailyTips.common.instructions}</h3>
              
              {/* Breathing Animation Circle */}
              {selectedExercise.type === 'breathing' && isExerciseActive && (
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div 
                      className={`w-32 h-32 rounded-full border-4 transition-all duration-1000 ease-in-out ${
                        breathingPhase === 0 ? 'border-blue-500 bg-blue-100 scale-125' : // inhale
                        breathingPhase === 1 ? 'border-blue-600 bg-blue-200 scale-125' : // hold
                        breathingPhase === 2 ? 'border-green-500 bg-green-100 scale-75' : // exhale
                        'border-green-600 bg-green-200 scale-75' // hold empty
                      }`}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">
                        {breathingPhase === 0 ? 'Inhale' :
                         breathingPhase === 1 ? 'Hold' :
                         breathingPhase === 2 ? 'Exhale' : 'Hold'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Current Phase Indicator for Breathing */}
              {selectedExercise.type === 'breathing' && isExerciseActive && (
                <div className="text-center mb-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-lg font-medium text-blue-900">
                    {getBreathingPhaseText()}
                  </p>
                </div>
              )}
              
              <div className="space-y-3">
                {(selectedExercise.type === 'breathing' ? getBreathingInstructions() : selectedExercise.instructions).map((instruction, index) => (
                  <div 
                    key={index}
                    className={`p-3 rounded-lg border-l-4 transition-all duration-300 ${
                      selectedExercise.type === 'breathing' && isExerciseActive
                        ? (index === currentStep 
                            ? 'bg-blue-50 border-blue-500 transform scale-105' 
                            : 'bg-gray-50 border-gray-300')
                        : (index === currentStep 
                            ? 'bg-blue-50 border-blue-500' 
                            : 'bg-gray-50 border-gray-300')
                    }`}
                  >
                    <div className="flex items-start">
                      <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium mr-3 transition-colors duration-300 ${
                        selectedExercise.type === 'breathing' && isExerciseActive && index === currentStep
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {index + 1}
                      </span>
                      <p className={`transition-colors duration-300 ${
                        selectedExercise.type === 'breathing' && isExerciseActive && index === currentStep
                          ? 'text-blue-900 font-medium'
                          : 'text-gray-700'
                      }`}>
                        {instruction}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress */}
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>{t.dailyTips.common.progress}</span>
                <span>{Math.round((exerciseTimer / (selectedExercise.duration * 60)) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${Math.min((exerciseTimer / (selectedExercise.duration * 60)) * 100, 100)}%` 
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};