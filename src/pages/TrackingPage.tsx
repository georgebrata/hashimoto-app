import React, { useState, useEffect } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { 
  Plus, 
  TrendingUp, 
  Calendar, 
  Activity, 
  Moon, 
  Pill,
  Download,
  User,
  Heart,
  Brain,
  Utensils,
  Zap,
  Stethoscope,
  FileText,
  Clock,
  AlertTriangle,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { dataService } from '../services/dataService';
import { DailyTracking, MedicalData, User as UserType, ChartDataPoint } from '../types';
import { medicalNormalRanges } from '../data/mockData';
import { format } from 'date-fns';
import { useLocalization } from '../localization/LocalizationContext';

export const TrackingPage: React.FC = () => {
  const { t } = useLocalization();
  const [user, setUser] = useState<UserType | null>(null);
  const [dailyTracking, setDailyTracking] = useState<DailyTracking[]>([]);
  const [medicalData, setMedicalData] = useState<MedicalData[]>([]);
  const [showAddTracking, setShowAddTracking] = useState(false);
  const [showAddMedical, setShowAddMedical] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState<'tsh' | 'ft4' | 'ft3'>('tsh');
  const [expandedSections, setExpandedSections] = useState<string[]>(['daily-routines']);

  // Form states
  const [trackingForm, setTrackingForm] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    medicationTaken: true,
    sleepHours: 8,
    physicalActivityMinutes: 30,
    dietType: 'anti-inflammatory',
    problematicFoods: [] as string[],
    energyLevel: 3,
    stressLevel: 3,
    notes: ''
  });

  const [medicalForm, setMedicalForm] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    tsh: '',
    ft4: '',
    ft3: '',
    notes: ''
  });

  useEffect(() => {
    const loadData = async () => {
      await dataService.initialize();
      setUser(dataService.getUser());
      setDailyTracking(dataService.getDailyTracking());
      setMedicalData(dataService.getMedicalData());
    };
    loadData();
  }, []);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const isExpanded = (sectionId: string) => expandedSections.includes(sectionId);

  const handleAddTracking = () => {
    const success = dataService.addDailyTracking(trackingForm);
    if (success) {
      setDailyTracking(dataService.getDailyTracking());
      setShowAddTracking(false);
      setTrackingForm({
        date: format(new Date(), 'yyyy-MM-dd'),
        medicationTaken: true,
        sleepHours: 8,
        physicalActivityMinutes: 30,
        dietType: 'anti-inflammatory',
        problematicFoods: [],
        energyLevel: 3,
        stressLevel: 3,
        notes: ''
      });
    }
  };

  const handleAddMedical = () => {
    if (medicalForm.tsh && medicalForm.ft4 && medicalForm.ft3) {
      const success = dataService.addMedicalData({
        date: medicalForm.date,
        tsh: parseFloat(medicalForm.tsh),
        ft4: parseFloat(medicalForm.ft4),
        ft3: parseFloat(medicalForm.ft3),
        notes: medicalForm.notes
      });
      
      if (success) {
        setMedicalData(dataService.getMedicalData());
        setShowAddMedical(false);
        setMedicalForm({
          date: format(new Date(), 'yyyy-MM-dd'),
          tsh: '',
          ft4: '',
          ft3: '',
          notes: ''
        });
      }
    }
  };

  const exportData = () => {
    const data = dataService.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hashimoto-data-${format(new Date(), 'yyyy-MM-dd')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Prepare chart data
  const chartData: ChartDataPoint[] = medicalData
    .slice(0, 10)
    .reverse()
    .map(data => ({
      date: format(new Date(data.date), 'MMM dd'),
      value: data[selectedMetric],
      normalMin: medicalNormalRanges[selectedMetric].min,
      normalMax: medicalNormalRanges[selectedMetric].max
    }));

  // Calculate adherence stats
  const last30Days = dailyTracking.slice(0, 30);
  const medicationAdherence = last30Days.length > 0 
    ? Math.round((last30Days.filter(d => d.medicationTaken).length / last30Days.length) * 100)
    : 0;
  
  const avgSleep = last30Days.length > 0
    ? (last30Days.reduce((sum, d) => sum + d.sleepHours, 0) / last30Days.length).toFixed(1)
    : '0';
  
  const avgEnergy = last30Days.length > 0
    ? (last30Days.reduce((sum, d) => sum + d.energyLevel, 0) / last30Days.length).toFixed(1)
    : '0';

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {t.tracking.title}
          </h1>
          <p className="text-gray-600">
            {t.tracking.subtitle}
          </p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            onClick={() => setShowUserProfile(true)}
            leftIcon={<User className="h-4 w-4" />}
          >
            {t.common.profile}
          </Button>
          <Button 
            variant="outline" 
            onClick={exportData}
            leftIcon={<Download className="h-4 w-4" />}
          >
            {t.common.export}
          </Button>
        </div>
      </div>

      {/* PERSONAL DATA SECTION */}
      <Card>
        <button
          onClick={() => toggleSection('personal-data')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <User className="h-8 w-8 text-blue-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.tracking.personalData.title}</h2>
          </div>
          {isExpanded('personal-data') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('personal-data') && (
          <div className="mt-6">
            {user ? (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{t.tracking.personalData.userProfile}</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-600">{t.tracking.name}:</span>
                      <p className="text-gray-900 font-medium">{user.name}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-600">{t.tracking.age}:</span>
                      <p className="text-gray-900 font-medium">{user.age} {t.tracking.years}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-600">{t.tracking.weight}:</span>
                      <p className="text-gray-900 font-medium">{user.weight} kg</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-600">{t.tracking.sex}:</span>
                      <p className="text-gray-900 font-medium capitalize">{user.sex}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-600">{t.tracking.diagnosisDate}:</span>
                      <p className="text-gray-900 font-medium">{format(new Date(user.diagnosisDate), 'dd.MM.yyyy')}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-600">{t.tracking.currentMedication}:</span>
                      <p className="text-gray-900 font-medium">{user.currentMedication}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">{t.tracking.completeProfileToStart}</p>
                <Button onClick={() => setShowUserProfile(true)}>
                  {t.tracking.completeProfile}
                </Button>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* DAILY ROUTINES / MONITORING SECTION */}
      <Card>
        <button
          onClick={() => toggleSection('daily-routines')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <Calendar className="h-8 w-8 text-green-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.tracking.dailyRoutines.title}</h2>
          </div>
          {isExpanded('daily-routines') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('daily-routines') && (
          <div className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Sleep Hours */}
              <Card hover className="border-purple-200">
                <div className="flex items-center mb-4">
                  <Moon className="h-6 w-6 text-purple-500 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">{t.tracking.dailyRoutines.sleep.title}</h3>
                </div>
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-purple-600">{avgSleep}h</div>
                  <div className="text-sm text-gray-600">{t.tracking.averageLast7Days}</div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{t.tracking.dailyRoutines.sleep.optimalRange}:</span>
                    <span className="font-medium text-green-600">7-9h</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        parseFloat(avgSleep) >= 7 && parseFloat(avgSleep) <= 9 
                          ? 'bg-green-500' 
                          : 'bg-yellow-500'
                      }`}
                      style={{ width: `${Math.min((parseFloat(avgSleep) / 12) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </Card>

              {/* Medication Administration */}
              <Card hover className="border-blue-200">
                <div className="flex items-center mb-4">
                  <Pill className="h-6 w-6 text-blue-500 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">{t.tracking.dailyRoutines.medication.title}</h3>
                </div>
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-blue-600">{medicationAdherence}%</div>
                  <div className="text-sm text-gray-600">{t.tracking.adherenceLast30Days}</div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{t.tracking.status}:</span>
                    <span className={`font-medium ${medicationAdherence >= 80 ? 'text-green-600' : 'text-red-600'}`}>
                      {medicationAdherence >= 80 ? t.tracking.excellent : t.tracking.needsAttention}
                    </span>
                  </div>
                  {medicationAdherence < 80 && (
                    <div className="flex items-center text-sm text-amber-600">
                      <AlertTriangle className="h-4 w-4 mr-1" />
                      {t.tracking.setMedicationAlarm}
                    </div>
                  )}
                </div>
              </Card>

              {/* Physical Activity */}
              <Card hover className="border-green-200">
                <div className="flex items-center mb-4">
                  <Activity className="h-6 w-6 text-green-500 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">{t.tracking.dailyRoutines.physicalActivity.title}</h3>
                </div>
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-green-600">
                    {last30Days.length > 0 
                      ? Math.round(last30Days.reduce((sum, d) => sum + d.physicalActivityMinutes, 0) / last30Days.length)
                      : 0}min
                  </div>
                  <div className="text-sm text-gray-600">{t.tracking.dailyAverage}</div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{t.tracking.activeDays7Days}:</span>
                    <span className="font-medium text-green-600">
                      {last30Days.slice(0, 7).filter(d => d.physicalActivityMinutes > 0).length}/7
                    </span>
                  </div>
                  {last30Days.slice(0, 3).every(d => d.physicalActivityMinutes === 0) && (
                    <div className="flex items-center text-sm text-amber-600">
                      <AlertTriangle className="h-4 w-4 mr-1" />
                      {t.tracking.missingActivity3Days}
                    </div>
                  )}
                </div>
              </Card>

              {/* Nutrition */}
              <Card hover className="border-orange-200">
                <div className="flex items-center mb-4">
                  <Utensils className="h-6 w-6 text-orange-500 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">{t.tracking.dailyRoutines.nutrition.title}</h3>
                </div>
                <div className="space-y-3">
                  <div className="text-sm">
                    <span className="text-gray-600">{t.tracking.dailyRoutines.nutrition.dietType}:</span>
                    <span className="mt-1">
                      {last30Days.length > 0 ? (
                        <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">
                          {last30Days[0]?.dietType || 'Anti-inflammatory'}
                        </span>
                      ) : (
                        <span className="text-gray-400">{t.tracking.noData}</span>
                      )}
                    </span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-600">{t.tracking.mealMonitoring}:</span>
                    <div className="mt-2 space-y-1">
                      <div className="flex justify-between">
                        <span>{t.tracking.breakfast}</span>
                        <span className="text-green-600">✓</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t.tracking.lunch}</span>
                        <span className="text-green-600">✓</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t.tracking.dinner}</span>
                        <span className="text-gray-400">-</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Stress Level */}
              <Card hover className="border-red-200">
                <div className="flex items-center mb-4">
                  <Brain className="h-6 w-6 text-red-500 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">{t.tracking.dailyRoutines.stress.title}</h3>
                </div>
                <div className="text-center mb-4">
                  <div className={`text-3xl font-bold ${
                    last30Days.length > 0 && (last30Days.reduce((sum, d) => sum + d.stressLevel, 0) / last30Days.length) > 7
                      ? 'text-red-600' 
                      : 'text-yellow-600'
                  }`}>
                    {last30Days.length > 0 
                      ? (last30Days.reduce((sum, d) => sum + d.stressLevel, 0) / last30Days.length).toFixed(1)
                      : '0'}/10
                  </div>
                  <div className="text-sm text-gray-600">{t.tracking.averageStressLevel}</div>
                </div>
                <div className="space-y-2">
                  {last30Days.length > 0 && (last30Days.reduce((sum, d) => sum + d.stressLevel, 0) / last30Days.length) > 7 && (
                    <div className="flex items-center text-sm text-red-600 bg-red-50 p-2 rounded">
                      <AlertTriangle className="h-4 w-4 mr-1" />
                      {t.tracking.highStressLevel}
                    </div>
                  )}
                </div>
              </Card>

              {/* Energy Level */}
              <Card hover className="border-yellow-200">
                <div className="flex items-center mb-4">
                  <Zap className="h-6 w-6 text-yellow-500 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">{t.tracking.dailyRoutines.energy.title}</h3>
                </div>
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-yellow-600">{avgEnergy}/10</div>
                  <div className="text-sm text-gray-600">{t.tracking.averageEnergyLevel}</div>
                </div>
                <div className="space-y-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        parseFloat(avgEnergy) >= 6 ? 'bg-green-500' : 
                        parseFloat(avgEnergy) >= 4 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${(parseFloat(avgEnergy) / 10) * 100}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 text-center">
                    {parseFloat(avgEnergy) >= 6 ? t.tracking.goodLevel : 
                     parseFloat(avgEnergy) >= 4 ? t.tracking.moderateLevel : t.tracking.lowLevel}
                  </div>
                </div>
              </Card>
            </div>

            <div className="mt-6 flex justify-center">
              <Button 
                variant="primary"
                onClick={() => setShowAddTracking(true)}
                leftIcon={<Plus className="h-4 w-4" />}
              >
                {t.tracking.addEntry}
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* MEDICAL DATA SECTION */}
      <Card>
        <button
          onClick={() => toggleSection('medical-data')}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center">
            <Stethoscope className="h-8 w-8 text-red-500 mr-3" />
            <h2 className="text-2xl font-semibold text-gray-900">{t.tracking.medicalData.title}</h2>
          </div>
          {isExpanded('medical-data') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('medical-data') && (
          <div className="mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Hormonal Analysis */}
              <Card hover className="border-blue-200">
                <div className="flex items-center mb-4">
                  <TrendingUp className="h-6 w-6 text-blue-500 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">{t.tracking.medicalData.hormonalAnalysis.title}</h3>
                </div>
                
                <div className="flex gap-2 mb-4">
                  {(['tsh', 'ft4', 'ft3'] as const).map((metric) => (
                    <Button
                      key={metric}
                      variant={selectedMetric === metric ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedMetric(metric)}
                    >
                      {metric.toUpperCase()}
                    </Button>
                  ))}
                </div>
                
                {chartData.length > 0 ? (
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <ReferenceLine 
                          y={medicalNormalRanges[selectedMetric].min} 
                          stroke="#22c55e" 
                          strokeDasharray="5 5"
                          label={t.tracking.minNormal}
                        />
                        <ReferenceLine 
                          y={medicalNormalRanges[selectedMetric].max} 
                          stroke="#22c55e" 
                          strokeDasharray="5 5"
                          label={t.tracking.maxNormal}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#3b82f6" 
                          strokeWidth={2}
                          dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <TrendingUp className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-3">{t.tracking.noDataAvailable}</p>
                    <Button size="sm" onClick={() => setShowAddMedical(true)}>
                      {t.tracking.addAnalyses}
                    </Button>
                  </div>
                )}
              </Card>

              {/* Antibodies */}
              <Card hover className="border-purple-200">
                <div className="flex items-center mb-4">
                  <Heart className="h-6 w-6 text-purple-500 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">{t.tracking.medicalData.antibodies.title}</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">{t.tracking.antiTPO}</span>
                      <span className="text-sm text-purple-600">{t.tracking.lastMeasurement}</span>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">
                      {medicalData.length > 0 ? '45 IU/mL' : 'N/A'}
                    </div>
                    <div className="text-xs text-gray-500">{t.tracking.normal}: &lt; 34 IU/mL</div>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">{t.tracking.antiTG}</span>
                      <span className="text-sm text-purple-600">{t.tracking.lastMeasurement}</span>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">
                      {medicalData.length > 0 ? '12 IU/mL' : 'N/A'}
                    </div>
                    <div className="text-xs text-gray-500">{t.tracking.normal}: &lt; 115 IU/mL</div>
                  </div>
                </div>
              </Card>

              {/* Thyroid Ultrasound */}
              <Card hover className="border-green-200">
                <div className="flex items-center mb-4">
                  <FileText className="h-6 w-6 text-green-500 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">{t.tracking.medicalData.thyroidUltrasound.title}</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">{t.tracking.lastUltrasound}</span>
                      <span className="text-sm text-green-600">15 Ian 2024</span>
                    </div>
                    <div className="text-sm text-gray-600 mb-3">
                      {t.tracking.thyroidDescription}
                    </div>
                    <div className="bg-white p-3 rounded border-l-4 border-green-500">
                      <h4 className="text-sm font-medium text-gray-900 mb-1">{t.tracking.medicalData.thyroidUltrasound.recommendations}</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        <li>• Control ecografic în 6 luni</li>
                        <li>• Monitorizare hormonală regulată</li>
                        <li>• Evitarea excesului de iod</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Doctor Visit */}
              <Card hover className="border-orange-200">
                <div className="flex items-center mb-4">
                  <Clock className="h-6 w-6 text-orange-500 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">{t.tracking.medicalData.doctorVisit.title}</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">{t.tracking.nextAppointment}</span>
                      <span className="text-sm text-orange-600">{t.tracking.inTwoWeeks}</span>
                    </div>
                    <div className="text-lg font-semibold text-orange-600 mb-1">
                      {t.tracking.doctor} {user?.treatingPhysician || 'Popescu Maria'}
                    </div>
                    <div className="text-sm text-gray-600 mb-3">
                      {t.tracking.routineCheckup}
                    </div>
                    
                    <div className="bg-white p-3 rounded border-l-4 border-orange-500">
                      <h4 className="text-sm font-medium text-gray-900 mb-1">{t.tracking.medicalData.doctorVisit.recommendations}</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        <li>• {t.tracking.bringSymptomJournal}</li>
                        <li>• {t.tracking.currentMedicationsList}</li>
                        <li>• {t.tracking.doseAdjustmentQuestions}</li>
                      </ul>
                    </div>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    leftIcon={<Calendar className="h-4 w-4" />}
                  >
                    {t.tracking.scheduleConsultation}
                  </Button>
                </div>
              </Card>
            </div>

            <div className="mt-6 flex gap-4 justify-center">
              <Button 
                variant="primary"
                onClick={() => setShowAddMedical(true)}
                leftIcon={<Plus className="h-4 w-4" />}
              >
                {t.tracking.addMedicalData}
              </Button>
            </div>
          </div>
        )}
      </Card>


      {/* Add Daily Tracking Modal */}
      <Modal
        isOpen={showAddTracking}
        onClose={() => setShowAddTracking(false)}
        title={t.tracking.addEntry}
        size="lg"
      >
        <div className="space-y-6">
          <Input
            type="date"
            label={t.tracking.date}
            value={trackingForm.date}
            onChange={(e) => setTrackingForm(prev => ({ ...prev, date: e.target.value }))}
          />
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.tracking.medicationTaken}
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    checked={trackingForm.medicationTaken}
                    onChange={() => setTrackingForm(prev => ({ ...prev, medicationTaken: true }))}
                    className="mr-2"
                  />
                  {t.common.yes}
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    checked={!trackingForm.medicationTaken}
                    onChange={() => setTrackingForm(prev => ({ ...prev, medicationTaken: false }))}
                    className="mr-2"
                  />
                  {t.common.no}
                </label>
              </div>
            </div>
            
            <Input
              type="number"
              label={t.tracking.sleepHours}
              value={trackingForm.sleepHours}
              onChange={(e) => setTrackingForm(prev => ({ ...prev, sleepHours: parseFloat(e.target.value) || 0 }))}
              min="0"
              max="24"
              step="0.5"
            />
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Input
              type="number"
              label={t.tracking.physicalActivity}
              value={trackingForm.physicalActivityMinutes}
              onChange={(e) => setTrackingForm(prev => ({ ...prev, physicalActivityMinutes: parseInt(e.target.value) || 0 }))}
              min="0"
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.tracking.dietType}
              </label>
              <select
                value={trackingForm.dietType}
                onChange={(e) => setTrackingForm(prev => ({ ...prev, dietType: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="anti-inflammatory">{t.tracking.antiInflammatory}</option>
                <option value="mediterranean">{t.tracking.mediterranean}</option>
                <option value="regular">{t.tracking.regular}</option>
                <option value="other">{t.tracking.other}</option>
              </select>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.tracking.energyLevel}
              </label>
              <input
                type="range"
                min="1"
                max="5"
                value={trackingForm.energyLevel}
                onChange={(e) => setTrackingForm(prev => ({ ...prev, energyLevel: parseInt(e.target.value) }))}
                className="w-full"
              />
              <div className="text-center text-sm text-gray-600 mt-1">
                {trackingForm.energyLevel}/5
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.tracking.stressLevel}
              </label>
              <input
                type="range"
                min="1"
                max="5"
                value={trackingForm.stressLevel}
                onChange={(e) => setTrackingForm(prev => ({ ...prev, stressLevel: parseInt(e.target.value) }))}
                className="w-full"
              />
              <div className="text-center text-sm text-gray-600 mt-1">
                {trackingForm.stressLevel}/5
              </div>
            </div>
          </div>
          
          <Input
            label={`${t.tracking.notes} (${t.common.optional})`}
            value={trackingForm.notes}
            onChange={(e) => setTrackingForm(prev => ({ ...prev, notes: e.target.value }))}
            placeholder="How are you feeling today?"
          />
          
          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={() => setShowAddTracking(false)}>
              {t.common.cancel}
            </Button>
            <Button variant="primary" onClick={handleAddTracking}>
              {t.common.save}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Add Medical Data Modal */}
      <Modal
        isOpen={showAddMedical}
        onClose={() => setShowAddMedical(false)}
        title={t.tracking.addMedicalData}
        size="md"
      >
        <div className="space-y-6">
          <Input
            type="date"
            label={t.tracking.testDate}
            value={medicalForm.date}
            onChange={(e) => setMedicalForm(prev => ({ ...prev, date: e.target.value }))}
          />
          
          <div className="grid gap-4">
            <Input
              type="number"
              label="TSH (mIU/L)"
              value={medicalForm.tsh}
              onChange={(e) => setMedicalForm(prev => ({ ...prev, tsh: e.target.value }))}
              step="0.01"
              helperText={`${t.tracking.normalRange}: 0.4 - 4.0 mIU/L`}
            />
            
            <Input
              type="number"
              label="Free T4 (ng/dL)"
              value={medicalForm.ft4}
              onChange={(e) => setMedicalForm(prev => ({ ...prev, ft4: e.target.value }))}
              step="0.01"
              helperText={`${t.tracking.normalRange}: 0.8 - 1.8 ng/dL`}
            />
            
            <Input
              type="number"
              label="Free T3 (pg/mL)"
              value={medicalForm.ft3}
              onChange={(e) => setMedicalForm(prev => ({ ...prev, ft3: e.target.value }))}
              step="0.01"
              helperText={`${t.tracking.normalRange}: 2.3 - 4.2 pg/mL`}
            />
          </div>
          
          <Input
            label={`${t.tracking.notes} (${t.common.optional})`}
            value={medicalForm.notes}
            onChange={(e) => setMedicalForm(prev => ({ ...prev, notes: e.target.value }))}
            placeholder={t.tracking.additionalNotesPlaceholder}
          />
          
          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={() => setShowAddMedical(false)}>
              {t.common.cancel}
            </Button>
            <Button 
              variant="primary" 
              onClick={handleAddMedical}
              disabled={!medicalForm.tsh || !medicalForm.ft4 || !medicalForm.ft3}
            >
              {t.common.save}
            </Button>
          </div>
        </div>
      </Modal>

      {/* User Profile Modal */}
      <Modal
        isOpen={showUserProfile}
        onClose={() => setShowUserProfile(false)}
        title={t.common.profile}
        size="md"
      >
        {user && (
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.tracking.name}</label>
                <p className="text-gray-900">{user.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.tracking.age}</label>
                <p className="text-gray-900">{user.age} {t.tracking.years}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.tracking.sex}</label>
                <p className="text-gray-900 capitalize">{user.sex}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.tracking.weight}</label>
                <p className="text-gray-900">{user.weight} kg</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.tracking.diagnosisDate}</label>
                <p className="text-gray-900">{format(new Date(user.diagnosisDate), 'MMMM dd, yyyy')}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.tracking.currentMedication}</label>
                <p className="text-gray-900">{user.currentMedication}</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.tracking.treatingPhysician}</label>
              <p className="text-gray-900">{user.treatingPhysician}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};