import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  MessageCircle, 
  Heart, 
  Users, 
  Stethoscope,
  ChevronDown,
  ChevronRight,
  Activity,
  Calendar
} from 'lucide-react';
import { useLocalization } from '../localization/LocalizationContext';

export const SocialPage: React.FC = () => {
  const { t } = useLocalization();
  const [expandedSections, setExpandedSections] = useState<string[]>(['general-chat']);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const isExpanded = (sectionId: string) => expandedSections.includes(sectionId);

  const handleOpenChat = (chatType: string) => {
    // Placeholder for chat functionality
    console.log(`Opening ${chatType} chat`);
    // In a real implementation, this would open the chat interface
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {t.social.title}
          </h1>
          <p className="text-gray-600">
            {t.social.subtitle}
          </p>
        </div>
      </div>

      {/* General Chat Section */}
      <Card>
        <button
          onClick={() => toggleSection('general-chat')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <MessageCircle className="h-8 w-8 text-blue-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.social.generalChat.title}</h2>
          </div>
          {isExpanded('general-chat') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('general-chat') && (
          <div className="mt-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-6">
                {t.social.generalChat.description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="primary"
                  onClick={() => handleOpenChat('general')}
                  leftIcon={<MessageCircle className="h-4 w-4" />}
                >
                  {t.social.generalChat.openChat}
                </Button>
                
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="h-4 w-4 mr-2" />
                  <span>{Math.floor(Math.random() * 40) + 10} {t.social.activeMembers}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Symptoms Chat Section */}
      <Card>
        <button
          onClick={() => toggleSection('symptoms-chat')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-red-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.social.symptomsChat.title}</h2>
          </div>
          {isExpanded('symptoms-chat') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('symptoms-chat') && (
          <div className="mt-6">
            <div className="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-6">
                {t.social.symptomsChat.description}
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg border border-red-100">
                  <h4 className="font-semibold text-gray-900 mb-2">Popular Topics</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Fatigue management</li>
                    <li>• Brain fog experiences</li>
                    <li>• Weight fluctuations</li>
                    <li>• Sleep disturbances</li>
                  </ul>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-red-100">
                  <h4 className="font-semibold text-gray-900 mb-2">Recent Activity</h4>
                  <div className="text-sm text-gray-600">
                    <p>12 new messages today</p>
                    <p>18 active participants</p>
                  </div>
                </div>
              </div>
              
              <Button
                variant="primary"
                onClick={() => handleOpenChat('symptoms')}
                leftIcon={<Heart className="h-4 w-4" />}
              >
                {t.social.symptomsChat.openChat}
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Lifestyle Chat Section */}
      <Card>
        <button
          onClick={() => toggleSection('lifestyle-chat')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <Activity className="h-8 w-8 text-green-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.social.lifestyleChat.title}</h2>
          </div>
          {isExpanded('lifestyle-chat') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('lifestyle-chat') && (
          <div className="mt-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-6">
                {t.social.lifestyleChat.description}
              </p>
              
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg border border-green-100">
                  <h4 className="font-semibold text-gray-900 mb-2">Nutrition</h4>
                  <p className="text-sm text-gray-600">Anti-inflammatory recipes, meal planning, supplements</p>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-green-100">
                  <h4 className="font-semibold text-gray-900 mb-2">Exercise</h4>
                  <p className="text-sm text-gray-600">Gentle workouts, energy management, movement tips</p>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-green-100">
                  <h4 className="font-semibold text-gray-900 mb-2">Daily Life</h4>
                  <p className="text-sm text-gray-600">Routines, stress management, work-life balance</p>
                </div>
              </div>
              
              <Button
                variant="primary"
                onClick={() => handleOpenChat('lifestyle')}
                leftIcon={<Activity className="h-4 w-4" />}
              >
                {t.social.lifestyleChat.openChat}
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Consultations Chat Section */}
      <Card>
        <button
          onClick={() => toggleSection('consultations-chat')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <Stethoscope className="h-8 w-8 text-purple-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.social.consultationsChat.title}</h2>
          </div>
          {isExpanded('consultations-chat') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('consultations-chat') && (
          <div className="mt-6">
            <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-6">
                {t.social.consultationsChat.description}
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg border border-purple-100">
                  <h4 className="font-semibold text-gray-900 mb-2">Preparation Tips</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Questions to ask your doctor</li>
                    <li>• Symptom tracking methods</li>
                    <li>• Lab results interpretation</li>
                    <li>• Medication discussions</li>
                  </ul>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-purple-100">
                  <h4 className="font-semibold text-gray-900 mb-2">Shared Experiences</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• First appointment stories</li>
                    <li>• Finding the right doctor</li>
                    <li>• Insurance and costs</li>
                    <li>• Follow-up strategies</li>
                  </ul>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="primary"
                  onClick={() => handleOpenChat('consultations')}
                  leftIcon={<Stethoscope className="h-4 w-4" />}
                >
                  {t.social.consultationsChat.openChat}
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => console.log('Opening appointment scheduler')}
                  leftIcon={<Calendar className="h-4 w-4" />}
                >
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};