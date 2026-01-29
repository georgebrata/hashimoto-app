import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useLocalization } from '../localization/LocalizationContext';

export const DiseaseInfoPage: React.FC = () => {
  const { t } = useLocalization();
  const navigate = useNavigate();
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const isExpanded = (sectionId: string) => expandedSections.includes(sectionId);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {t.diseaseInfo.title}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {t.diseaseInfo.subtitle}
        </p>
      </div>

      {/* Accordion 1: Cine este dl. Hashimoto? */}
      <Card>
        <button
          onClick={() => toggleSection('who-is-hashimoto')}
          className="w-full flex items-center justify-between text-left"
        >
          <h2 className="text-2xl font-semibold text-gray-900">
            Cine este dl. Hashimoto?
          </h2>
          {isExpanded('who-is-hashimoto') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('who-is-hashimoto') && (
          <div className="mt-6 space-y-4">
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed">
                Dl. Hashimoto este o afecțiune autoimună care afectează glanda tiroidă. 
                Imaginați-vă că sistemul imunitar al corpului dvs. se confundă și atacă 
                din greșeală propria glandă tiroidă, ca și cum ar fi un intrus.
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                Această afecțiune poartă numele doctorului japonez Hakaru Hashimoto, 
                care a descris-o pentru prima dată în 1912. Dl. Hashimoto nu este un 
                dușman, ci mai degrabă un oaspete nepoftit care s-a instalat în corpul 
                dvs. și care poate fi gestionat cu înțelegere și îngrijire adecvată.
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                Glanda tiroidă este ca termostatul corpului - controlează metabolismul, 
                energia, temperatura corporală și multe alte funcții vitale. Când dl. 
                Hashimoto interferează cu această glandă, poate cauza o varietate de 
                simptome care afectează calitatea vieții.
              </p>
            </div>
          </div>
        )}
      </Card>

      {/* Accordion 2: Cum se manifestă dl. Hashimoto? */}
      <Card>
        <button
          onClick={() => toggleSection('how-manifests')}
          className="w-full flex items-center justify-between text-left"
        >
          <h2 className="text-2xl font-semibold text-gray-900">
            Cum se manifestă dl. Hashimoto?
          </h2>
          {isExpanded('how-manifests') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('how-manifests') && (
          <div className="mt-6 space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Dl. Hashimoto se manifestă în mod diferit la fiecare persoană, dar există 
              câteva semne comune pe care le puteți recunoaște:
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-3">Simptome Fizice</h3>
                <ul className="text-blue-800 text-sm space-y-2">
                  <li>• Oboseală cronică și lipsă de energie</li>
                  <li>• Creșterea în greutate inexplicabilă</li>
                  <li>• Sensibilitate la frig</li>
                  <li>• Părul subțire sau căderea părului</li>
                  <li>• Pielea uscată</li>
                  <li>• Constipația</li>
                  <li>• Durerile musculare și articulare</li>
                </ul>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-3">Simptome Cognitive</h3>
                <ul className="text-green-800 text-sm space-y-2">
                  <li>• Ceața mentală (brain fog)</li>
                  <li>• Dificultăți de concentrare</li>
                  <li>• Probleme de memorie</li>
                  <li>• Gândire încetinită</li>
                  <li>• Dificultăți în luarea deciziilor</li>
                </ul>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="font-semibold text-purple-900 mb-3">Simptome Emoționale</h3>
                <ul className="text-purple-800 text-sm space-y-2">
                  <li>• Depresie sau tristețe</li>
                  <li>• Anxietate și iritabilitate</li>
                  <li>• Schimbări de dispoziție</li>
                  <li>• Scăderea motivației</li>
                  <li>• Sentimente de izolare</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-lg">
              <p className="text-yellow-800 text-sm">
                <strong>Important:</strong> Simptomele pot varia în intensitate și pot 
                apărea treptat. Nu toate persoanele cu tiroidita Hashimoto vor experimenta 
                toate aceste simptome.
              </p>
            </div>
          </div>
        )}
      </Card>

      {/* Accordion 3: Ce îi place domnului Hashimoto? */}
      <Card>
        <button
          onClick={() => toggleSection('what-likes')}
          className="w-full flex items-center justify-between text-left"
        >
          <h2 className="text-2xl font-semibold text-gray-900">
            Ce îi place domnului Hashimoto?
          </h2>
          {isExpanded('what-likes') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('what-likes') && (
          <div className="mt-6 space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Din păcate, dl. Hashimoto are preferințe care nu sunt în favoarea noastră. 
              Înțelegând ce îi place, putem lua măsuri pentru a-l ține sub control:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-400">
                <h3 className="font-semibold text-red-900 mb-3">Îi place când:</h3>
                <ul className="text-red-800 text-sm space-y-2">
                  <li>• Sunteți stresat constant</li>
                  <li>• Nu dormiți suficient</li>
                  <li>• Consumați alimente procesate</li>
                  <li>• Aveți un stil de viață sedentar</li>
                  <li>• Ignorați simptomele</li>
                  <li>• Nu luați medicația regulat</li>
                  <li>• Vă expuneți la toxine</li>
                  <li>• Aveți deficiențe nutriționale</li>
                </ul>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400">
                <h3 className="font-semibold text-green-900 mb-3">Nu îi place când:</h3>
                <ul className="text-green-800 text-sm space-y-2">
                  <li>• Gestionați stresul eficient</li>
                  <li>• Aveți un somn de calitate</li>
                  <li>• Urmați o dietă anti-inflamatoare</li>
                  <li>• Faceți exerciții regulate și blânde</li>
                  <li>• Luați medicația conform prescripției</li>
                  <li>• Monitorizați simptomele</li>
                  <li>• Aveți suport emoțional</li>
                  <li>• Mențineți un echilibru hormonal</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-3">Strategia noastră</h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                Acum că știm ce îi place și ce nu îi place dl. Hashimoto, putem dezvolta 
                o strategie pentru a-l ține sub control. Obiectivul nostru este să creăm 
                un mediu în corpul dvs. care să nu îi placă - prin gestionarea stresului, 
                alimentația sănătoasă, exercițiile regulate și îngrijirea medicală adecvată.
              </p>
            </div>
          </div>
        )}
      </Card>

      {/* Call to Action */}
      <Card className="text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          {t.diseaseInfo.readyToTakeControl}
        </h3>
        <p className="text-gray-600 mb-6">
          Explore our daily tips and tracking tools to start managing your symptoms effectively.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" onClick={() => navigate('/daily-tips')}>
            {t.diseaseInfo.exploreDaily}
          </Button>
          <Button variant="outline" onClick={() => navigate('/tracking')}>
            {t.diseaseInfo.startTracking}
          </Button>
        </div>
      </Card>
    </div>
  );
};