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
  User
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
    <div className="max-w-6xl mx-auto space-y-8">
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

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card padding="sm">
          <div className="text-center">
            <Pill className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{medicationAdherence}%</div>
            <div className="text-sm text-gray-600">{t.tracking.medicationAdherence}</div>
          </div>
        </Card>
        
        <Card padding="sm">
          <div className="text-center">
            <Moon className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{avgSleep}h</div>
            <div className="text-sm text-gray-600">{t.tracking.avgSleep}</div>
          </div>
        </Card>
        
        <Card padding="sm">
          <div className="text-center">
            <Activity className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{avgEnergy}</div>
            <div className="text-sm text-gray-600">{t.tracking.avgEnergyLevel}</div>
          </div>
        </Card>
        
        <Card padding="sm">
          <div className="text-center">
            <Calendar className="h-8 w-8 text-orange-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{last30Days.length}</div>
            <div className="text-sm text-gray-600">{t.tracking.daysTracked}</div>
          </div>
        </Card>
      </div>

      {/* Medical Data Chart */}
      <Card>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4 sm:mb-0">
            {t.tracking.medicalDataTrends}
          </h2>
          <div className="flex gap-2">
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
        </div>
        
        {chartData.length > 0 ? (
          <div className="h-80">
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
                  label="Normal Min"
                />
                <ReferenceLine 
                  y={medicalNormalRanges[selectedMetric].max} 
                  stroke="#22c55e" 
                  strokeDasharray="5 5"
                  label="Normal Max"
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
          <div className="text-center py-12">
            <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">{t.tracking.noDataAvailable}</p>
            <Button onClick={() => setShowAddMedical(true)}>
              {t.tracking.addFirstEntry}
            </Button>
          </div>
        )}
        
        <div className="mt-6 flex gap-4">
          <Button 
            variant="primary"
            onClick={() => setShowAddMedical(true)}
            leftIcon={<Plus className="h-4 w-4" />}
          >
            {t.tracking.addMedicalData}
          </Button>
        </div>
      </Card>

      {/* Daily Tracking */}
      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            {t.tracking.dailyTracking}
          </h2>
          <Button 
            variant="primary"
            onClick={() => setShowAddTracking(true)}
            leftIcon={<Plus className="h-4 w-4" />}
          >
            {t.tracking.addEntry}
          </Button>
        </div>
        
        {dailyTracking.length > 0 ? (
          <div className="space-y-4">
            {dailyTracking.slice(0, 7).map((entry) => (
              <div key={entry.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-gray-900">
                    {format(new Date(entry.date), 'MMMM dd, yyyy')}
                  </h3>
                  <div className="flex items-center gap-2">
                    {entry.medicationTaken ? (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        Medication ✓
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                        Medication ✗
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Sleep:</span>
                    <span className="ml-2 font-medium">{entry.sleepHours}h</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Activity:</span>
                    <span className="ml-2 font-medium">{entry.physicalActivityMinutes}min</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Energy:</span>
                    <span className="ml-2 font-medium">{entry.energyLevel}/5</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Stress:</span>
                    <span className="ml-2 font-medium">{entry.stressLevel}/5</span>
                  </div>
                </div>
                
                {entry.notes && (
                  <p className="mt-3 text-sm text-gray-600 italic">
                    "{entry.notes}"
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">Start tracking your daily health metrics</p>
            <Button onClick={() => setShowAddTracking(true)}>
              {t.tracking.addFirstEntry}
            </Button>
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
                <option value="anti-inflammatory">Anti-inflammatory</option>
                <option value="mediterranean">Mediterranean</option>
                <option value="regular">Regular</option>
                <option value="other">Other</option>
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
            placeholder="Any additional notes about this test"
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
                <p className="text-gray-900">{user.age} years</p>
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