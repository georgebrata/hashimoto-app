import React, { useState, useEffect } from 'react';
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
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-3">{t.dailyTips.stressManagement.relaxationTechniques}</h3>
                <ul className="text-blue-800 text-sm space-y-2">
                  <li>• Respirația profundă (4-7-8)</li>
                  <li>• Meditația mindfulness (5-10 minute zilnic)</li>
                  <li>• Relaxarea musculară progresivă</li>
                  <li>• Yoga sau stretching ușor</li>
                  <li>• Ascultarea muzicii liniștitoare</li>
                </ul>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-3">{t.dailyTips.stressManagement.timeManagement}</h3>
                <ul className="text-green-800 text-sm space-y-2">
                  <li>• Prioritizează sarcinile importante</li>
                  <li>• Învață să spui "nu" când este necesar</li>
                  <li>• Fă pauze regulate în timpul zilei</li>
                  <li>• Planifică timp pentru activități plăcute</li>
                  <li>• Evită multitasking-ul excesiv</li>
                </ul>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="font-semibold text-purple-900 mb-3">{t.dailyTips.stressManagement.socialSupport}</h3>
                <ul className="text-purple-800 text-sm space-y-2">
                  <li>• Vorbește cu prietenii și familia</li>
                  <li>• Alătură-te unui grup de suport</li>
                  <li>• Consideră terapia sau consilierea</li>
                  <li>• Participă la activități comunitare</li>
                  <li>• Nu te izola când te simți copleșit</li>
                </ul>
              </div>
              
              <div className="bg-yellow-50 p-6 rounded-lg">
                <h3 className="font-semibold text-yellow-900 mb-3">{t.dailyTips.stressManagement.antiStressActivities}</h3>
                <ul className="text-yellow-800 text-sm space-y-2">
                  <li>• Plimbări în natură</li>
                  <li>• Cititul pentru plăcere</li>
                  <li>• Hobby-uri creative (pictură, tricotaj)</li>
                  <li>• Grădinăritul</li>
                  <li>• Băi calde cu săruri Epsom</li>
                </ul>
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
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-4">{t.dailyTips.sleepHygiene.bedtimeRoutine}</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-purple-600 font-semibold">1</span>
                  </div>
                  <h4 className="font-medium text-purple-900 mb-2">{t.dailyTips.sleepHygiene.disconnect}</h4>
                  <p className="text-purple-800 text-sm">
                    Oprește ecranele, diminuează luminile, creează un mediu calm
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-purple-600 font-semibold">2</span>
                  </div>
                  <h4 className="font-medium text-purple-900 mb-2">{t.dailyTips.sleepHygiene.relaxBody}</h4>
                  <p className="text-purple-800 text-sm">
                    Stretching ușor sau relaxare musculară progresivă
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-purple-600 font-semibold">3</span>
                  </div>
                  <h4 className="font-medium text-purple-900 mb-2">{t.dailyTips.sleepHygiene.calmMind}</h4>
                  <p className="text-purple-800 text-sm">
                    Respirație profundă, recunoștință sau meditație ușoară
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-3">{t.dailyTips.sleepHygiene.sleepEnvironment}</h3>
                <ul className="text-blue-800 text-sm space-y-2">
                  <li>• Temperatura camerei: 18-20°C</li>
                  <li>• Cameră întunecată (perdele blackout)</li>
                  <li>• Liniște sau sunete albe</li>
                  <li>• Saltea și perne confortabile</li>
                  <li>• Fără dispozitive electronice în dormitor</li>
                </ul>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-3">{t.dailyTips.sleepHygiene.healthyHabits}</h3>
                <ul className="text-green-800 text-sm space-y-2">
                  <li>• Program regulat de somn (inclusiv weekend)</li>
                  <li>• Evită cofeina după ora 14:00</li>
                  <li>• Cină ușoară cu 3 ore înainte de culcare</li>
                  <li>• Expunere la lumină naturală dimineața</li>
                  <li>• Evită somnul de zi după ora 15:00</li>
                </ul>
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
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-3">{t.dailyTips.regularMovement.beginners}</h3>
                <ul className="text-green-800 text-sm space-y-2">
                  <li>• Plimbări de 20-30 minute zilnic</li>
                  <li>• Yoga pentru începători</li>
                  <li>• Înot ușor</li>
                  <li>• Ciclism recreativ</li>
                  <li>• Exerciții cu greutatea corpului</li>
                  <li>• Dans sau zumba</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-3">{t.dailyTips.regularMovement.adults}</h3>
                <ul className="text-blue-800 text-sm space-y-2">
                  <li>• Mers rapid sau nordic walking</li>
                  <li>• Pilates adaptat</li>
                  <li>• Aqua aerobic</li>
                  <li>• Grădinărit activ</li>
                  <li>• Tai chi sau qigong</li>
                  <li>• Antrenament cu rezistență ușoară</li>
                </ul>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="font-semibold text-purple-900 mb-3">{t.dailyTips.regularMovement.seniors}</h3>
                <ul className="text-purple-800 text-sm space-y-2">
                  <li>• Plimbări în ritm moderat</li>
                  <li>• Exerciții pe scaun</li>
                  <li>• Stretching zilnic</li>
                  <li>• Exerciții de echilibru</li>
                  <li>• Yoga pentru seniori</li>
                  <li>• Activități de grădină</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="font-semibold text-yellow-900 mb-3">{t.dailyTips.regularMovement.importantPrinciples}</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="text-yellow-800 text-sm space-y-2">
                  <li>• Începe cu 10-15 minute pe zi</li>
                  <li>• Crește treptat intensitatea</li>
                  <li>• Ascultă-ți corpul și odihnește-te când este nevoie</li>
                  <li>• Variază tipurile de exerciții</li>
                </ul>
                <ul className="text-yellow-800 text-sm space-y-2">
                  <li>• Evită exercițiile intense când ești obosit</li>
                  <li>• Hidratează-te corespunzător</li>
                  <li>• Consultă medicul înainte de un program nou</li>
                  <li>• Fă din mișcare o rutină plăcută</li>
                </ul>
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
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-3">{t.dailyTips.balancedDiet.recommendedFoods}</h3>
                <ul className="text-green-800 text-sm space-y-2">
                  <li>• Pește bogat în omega-3 (somon, macrou)</li>
                  <li>• Legume cu frunze verzi</li>
                  <li>• Fructe de pădure (afine, mure)</li>
                  <li>• Nuci și semințe</li>
                  <li>• Avocado și ulei de măsline</li>
                  <li>• Legume colorate (morcovi, ardei)</li>
                  <li>• Cereale integrale (quinoa, ovăz)</li>
                </ul>
              </div>
              
              <div className="bg-red-50 p-6 rounded-lg">
                <h3 className="font-semibold text-red-900 mb-3">{t.dailyTips.balancedDiet.foodsToLimit}</h3>
                <ul className="text-red-800 text-sm space-y-2">
                  <li>• Zahăr rafinat și dulciuri procesate</li>
                  <li>• Alimente ultra-procesate</li>
                  <li>• Excesul de soia (poate interfera cu tiroida)</li>
                  <li>• Alcool în exces</li>
                  <li>• Cofeina în exces</li>
                  <li>• Alimente bogate în iod (pentru unii)</li>
                  <li>• Gluten (dacă ești sensibil)</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="font-semibold text-orange-900 mb-4">{t.dailyTips.balancedDiet.balancedMealIdeas}</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <h4 className="font-medium text-orange-800 mb-2">{t.dailyTips.balancedDiet.breakfast}</h4>
                  <ul className="text-orange-700 text-sm space-y-1">
                    <li>• Ovăz cu fructe de pădure</li>
                    <li>• Omletă cu legume</li>
                    <li>• Smoothie verde cu spanac</li>
                    <li>• Pâine integrală cu avocado</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-orange-800 mb-2">{t.dailyTips.balancedDiet.lunch}</h4>
                  <ul className="text-orange-700 text-sm space-y-1">
                    <li>• Salată cu somon la grătar</li>
                    <li>• Supă de legume cu quinoa</li>
                    <li>• Wrap cu pui și legume</li>
                    <li>• Bowl cu legume și hummus</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-orange-800 mb-2">{t.dailyTips.balancedDiet.dinner}</h4>
                  <ul className="text-orange-700 text-sm space-y-1">
                    <li>• Pește cu legume la abur</li>
                    <li>• Curry de legume cu orez brun</li>
                    <li>• Pui la cuptor cu cartofi dulci</li>
                    <li>• Tocană de linte cu legume</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-3">{t.dailyTips.balancedDiet.simpleRecipes}</h3>
              <div className="grid md:grid-cols-3 gap-6">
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
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-pink-50 p-6 rounded-lg">
                <h3 className="font-semibold text-pink-900 mb-3">{t.dailyTips.meaningfulActivities.creativeHobbies}</h3>
                <ul className="text-pink-800 text-sm space-y-2">
                  <li>• Pictură sau desen</li>
                  <li>• Tricotaj sau croșetat</li>
                  <li>• Scrapbooking sau jurnal</li>
                  <li>• Fotografie</li>
                  <li>• Ceramică sau sculptură</li>
                  <li>• Muzică (cântat sau învățat instrumente)</li>
                  <li>• Scris creativ sau poezie</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-3">{t.dailyTips.meaningfulActivities.socialActivities}</h3>
                <ul className="text-blue-800 text-sm space-y-2">
                  <li>• Voluntariat în comunitate</li>
                  <li>• Participarea la cluburi de lectură</li>
                  <li>• Cursuri de dans sau arte</li>
                  <li>• Grupuri de suport sau terapie</li>
                  <li>• Activități religioase sau spirituale</li>
                  <li>• Organizarea de evenimente pentru prieteni</li>
                  <li>• Mentoratul sau predarea</li>
                </ul>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-3">{t.dailyTips.meaningfulActivities.natureActivities}</h3>
                <ul className="text-green-800 text-sm space-y-2">
                  <li>• Grădinăritul și îngrijirea plantelor</li>
                  <li>• Drumeții și explorarea naturii</li>
                  <li>• Observarea păsărilor</li>
                  <li>• Camping sau picnic-uri</li>
                  <li>• Colectarea de pietre sau frunze</li>
                  <li>• Pescuitul sau vânătoarea (dacă vă place)</li>
                  <li>• Activități de conservare a mediului</li>
                </ul>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="font-semibold text-purple-900 mb-3">{t.dailyTips.meaningfulActivities.personalDevelopment}</h3>
                <ul className="text-purple-800 text-sm space-y-2">
                  <li>• Învățarea unei limbi străine</li>
                  <li>• Cursuri online sau workshop-uri</li>
                  <li>• Cititul pentru dezvoltare personală</li>
                  <li>• Meditația sau mindfulness</li>
                  <li>• Planificarea și atingerea obiectivelor</li>
                  <li>• Călătorii și explorarea culturii</li>
                  <li>• Dezvoltarea abilităților profesionale</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="font-semibold text-yellow-900 mb-3">{t.dailyTips.meaningfulActivities.findingRightActivity}</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="text-yellow-800 text-sm space-y-2">
                  <li>• Reflectează la ce îți place să faci în timpul liber</li>
                  <li>• Încearcă activități noi fără presiune</li>
                  <li>• Începe cu activități simple și accesibile</li>
                  <li>• Caută grupuri locale cu interese similare</li>
                </ul>
                <ul className="text-yellow-800 text-sm space-y-2">
                  <li>• Nu te grăbi să găsești "hobby-ul perfect"</li>
                  <li>• Permite-ți să experimentezi și să te distrezi</li>
                  <li>• Consideră activitățile care îți folosesc talentele</li>
                  <li>• Găsește un echilibru între timp pentru tine și socializare</li>
                </ul>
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