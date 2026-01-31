import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useLocalization } from '../localization/LocalizationContext';
import whoIsHashimoto1 from '../images/who-is-hashimoto-1.png';
import whoIsHashimoto2 from '../images/who-is-hashimoto-2.png';
import howHashimoto from '../images/how-hashimoto.png';

export const DiseaseInfoPage: React.FC = () => {
  const { t } = useLocalization();
  const navigate = useNavigate();
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? [] // Close the section if it's already open
        : [sectionId] // Close all others and open only this section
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
          <div className="mt-6">
            <div className="prose max-w-none">
              {/* First Image - Dr. Hashimoto Portrait - Float Left */}
              <img 
                src={whoIsHashimoto1} 
                alt="Dr. Hashimoto - Portrait of the distinguished gentleman" 
                className="float-left mr-6 mb-4 rounded-lg shadow-lg w-64 h-auto"
              />
              
              <p className="text-gray-700 leading-relaxed">
                Dl. Hashimoto, de caracter autoimun, infiltrează pe furiș țesuturile glandei tiroide cu diverse limfocite producătoare de anticorpi (precum anti-TPO și anti-TG), care provoacă inflamații și distrug constant celule tiroidiene. Astfel, este îngreunată producția de hormoni tiroidieni T4 și T3, ambii cu rol major în menținerea echilibrului hormonal la nivelul organismului.
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                Cetățean internațional, dl. Hashimoto însoțește cel puțin 7,5% din adulții pământeni. De asemenea, fiind un mare curtezan, apare mai frecvent la femeile adulte între vârstele de 30 și 50 de ani. Fiind capricios din fire, se manifestă printr-o simptomatologie diversă și pe un spectru larg de stadii, de la eutiroidie, în care funcția tiroidiană este păstrată, la hipotiroidism subclinic și manifest, afectând nu doar sănătatea fizică, ci și bunăstarea psihologică, emoțională a celor pe care îi însoțește.
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                De asemenea, studiile din prezent arată că aproximativ 30-60% dintre pacienții însoțiți de dl. Hashimoto pot dezvolta o anumită formă de hipotiroidism.
              </p>
              
              {/* Second Image - Dr. Hashimoto's Laboratory - Float Right */}
              <img 
                src={whoIsHashimoto2} 
                alt="Dr. Hashimoto's laboratory with thyroid gland and antibodies" 
                className="float-right ml-6 mb-4 rounded-lg shadow-lg w-72 h-auto"
              />
              
              <p className="text-gray-700 leading-relaxed">
                Descoperit din timp, dacă e bine tratat (pe lângă tratamentul medicamentos clasic precum levotiroxina), capriciile dl-ui Hashimoto se pot ține sub control sau se pot chiar reduce. Obiectivul cel mai mare al medicilor este să întârzie cât mai mult sau să prevină declanșarea hipotiroidismului și să păstreze evoluția în stadiu subclinic sau clinic redus. Până la 25% dintre persoanele cu hipotiroidism însoțite de dl. Hashimoto pot reveni la funcția normală a glandei tiroide pe parcursul mai multor ani!
              </p>
              
              <p className="text-gray-700 leading-relaxed">
                Mai multe cercetări în cazul bolilor autoimune au adus de-a lungul timpului diverse argumente cu privire la influența stilului de viață asupra calității vieții pacienților. Intervențiile asupra modificării stilului de viață, precum introducerea unor exercițiile fizice regulate, adoptarea unor diete antiinflamatorii, adoptarea unor comportamentelor de auto-îngrijire și abordarea tehnicilor de relaxare (ex: yoga), au fost asociate cu ameliorarea simptomelor, reducerea markerilor biologici inflamatori și îmbunătățirea calității vieții. De asemenea, intervențiile de îmbunătățire a stilului de viață pot ameliora și proteja funcția tiroidiană, dar și simptomele asociate bolilor tiroidiene (vezi rubrica{' '}
                <button 
                  onClick={() => toggleSection('what-likes')}
                  className="text-blue-600 hover:text-blue-800 underline font-medium"
                >
                  "Ce îi place dlui Hashimoto"
                </button>
                ).
              </p>
              
              {/* Clear floats */}
              <div className="clear-both"></div>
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
            {/* How Hashimoto Manifests Image */}
            <div className="flex justify-center">
              <img 
                src={howHashimoto} 
                alt="How Mr. Hashimoto manifests - showing various symptoms experienced by women" 
                className="rounded-lg shadow-lg max-w-full w-full h-auto"
              />
            </div>
            
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed">
                Pe lângă faptul că se însoțește adeseori și cu alți prieteni de caracter autoimun (precum dna. Addison, dl. Sindrom Sjogren secundar, dl. Diabet de tip 1, dna. Artrita reumatoidă, dl. Lupus eritematos sistemic, dl. Vitiligo, dna. Urticarie autoimună, dna. Alopecie areată, dna. Boală celiacă, dna. Anemie pernicioasă, dna. Insuficiența suprarenală), senzațiile provocate de dl. Hashimoto sunt foarte diverse, fiind imposibil să te plictisești în prezența lui!
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 my-6">
                <div className="space-y-3">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">Simptome Fizice Generale</h4>
                    <ul className="text-blue-800 text-sm space-y-1">
                      <li>Oboseala și energia scăzută (uneori parcă dormi degeaba!)</li>
                      <li>Apatia</li>
                      <li>Creșterea în greutate (cu excepția episodului tranzitoriu de hashitoxicoza, sub formă de hipertiroidism, timp în care poate apărea scăderea în greutate)</li>
                      <li>Pielea uscată (chiar și atunci când te îngrijești de ea!)</li>
                      <li>Edem al feței și mâinilor (umflarea acestora)</li>
                    </ul>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">Simptome Senzoriale și Musculare</h4>
                    <ul className="text-green-800 text-sm space-y-1">
                      <li>Sensibilitatea la frig și la stimuli externi cu intensitate medie (lumină, sunete)</li>
                      <li>Dureri articulare și musculare (care nu răspund la medicamente non-steroidale antiinflamatorii sau la tratament cu Levotiroxină)</li>
                      <li>Unghii casante</li>
                      <li>Căderea părului (alopecie)</li>
                      <li>Ritm cardiac încetinit</li>
                    </ul>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-purple-900 mb-2">Simptome Reproductive și Digestive</h4>
                    <ul className="text-purple-800 text-sm space-y-1">
                      <li>Menstruație dureroasă, excesivă și neregulată</li>
                      <li>Constipație</li>
                      <li>Probleme de fertilitate și de menținere a sarcinii</li>
                      <li>Creșterea predispoziției spre bolile vasculare și coronariene</li>
                    </ul>
                  </div>
                  
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-900 mb-2">Simptome Cognitive și Emoționale</h4>
                    <ul className="text-orange-800 text-sm space-y-1">
                      <li>Deficiență cognitivă</li>
                      <li>Probleme de memorie și concentrare</li>
                      <li>Depresie, anxietate sau chiar tulburare de panică</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400">
                <p className="text-red-800 text-sm font-medium">
                  <strong>Atenție:</strong> Stresul poate înrăutăți simptomatologia! Acesta contribuie atât la afectarea funcției tiroidiene, dar scade totodată și imunitatea organismului.
                </p>
              </div>
              
              <p className="text-gray-700 leading-relaxed">
                Este greu să îl descriem pe dl. Hashimoto, după cum se vede, are o personalitate puternică și multe toane în sistem. Soluția este să-l îmbunăm cât se poate de mult și să îl facem să-și reducă nemulțumirile prin care se manifestă (vezi rubrica{' '}
                <button 
                  onClick={() => toggleSection('what-likes')}
                  className="text-blue-600 hover:text-blue-800 underline font-medium"
                >
                  "Ce îi place dlui Hashimoto"
                </button>
                ).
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
          <h3>Ce putem face pentru a-l îmblânzi?</h3>
          {isExpanded('what-likes') ? (
            <ChevronDown className="h-6 w-6 text-gray-500" />
          ) : (
            <ChevronRight className="h-6 w-6 text-gray-500" />
          )}
        </button>
        
        {isExpanded('what-likes') && (
          <div className="mt-6 space-y-6">
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                Mai multe cercetări făcute în cazul bolilor autoimune au adus de-a lungul timpului diverse argumente cu privire la influența stilului de viață asupra calității vieții pacienților. Intervențiile asupra modificării stilului de viață, precum introducerea unor exercițiile fizice regulate, adoptarea unor diete antiinflamatorii, adoptarea unor comportamentele de auto-îngrijire și abordarea tehnicilor de relaxare (ex: yoga), au fost asociate cu ameliorarea simptomelor, reducerea markerilor biologici inflamatori și îmbunătățirea calității vieții la pacienții cu diverse boli autoimune.
              </p>
            </div>

            {/* Mai puțin stres */}
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400">
              <h3 className="font-semibold text-blue-900 mb-4 text-lg">Mai puțin stres</h3>
              <div className="text-blue-800 text-sm leading-relaxed space-y-3">
                <p>
                  Se pare că stresul contribuie la înrăutățirea simptomatologiei prin afectarea directă a funcției tiroidiene, dar scade totodată și imunitatea organismului. Acest caracter imun al dlui Hashimoto este inseparabil legat de stresul oxidativ, spun tot mai multe studii, derivații oxidați fiind tot mai explorați ca markeri potențiali ai bolilor tiroidiene.
                </p>
                <p>
                  Boala cronică predispune indivizii la un grad crescut de stresori psihologici care necesită un proces de adaptare personală continuă la diferite niveluri: mental, emoțional, comportamental și social. Mersul regulat la medici, oboseala accentuată, diversitatea de simptomatologii, dar și modul în care percepem și răspundem la aceste modificări, reprezintă provocări constante în viața unei persoane însoțite de dl. Hashimoto.
                </p>
                <p>
                  Prin urmare, un management mai bun al stresului în viața de zi cu zi (vezi rubrica <strong>Managementul stresului</strong>) are rolul de a reduce impactul stresului asupra organismului și de a-l face pe dl. Hashimoto mai mulțumit de modul în care este tratat.
                </p>
              </div>
            </div>

            {/* Mai multă odihnă și mișcarea regulată */}
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400">
              <h3 className="font-semibold text-green-900 mb-4 text-lg">Mai multă odihnă și mișcarea regulată</h3>
              <div className="text-green-800 text-sm leading-relaxed space-y-3">
                <p>
                  Tot mai mulți specialiști iau în calcul ipoteza că anumite comportamentele de auto-îngrijire precum igiena somnului și activitatea fizică pot influența calitatea vieții și simptomatologia în cazul persoanelor însoțite de dl. Hashimoto, dovedind un rol protector în degradarea accelerată a sănătății.
                </p>
                <p>
                  Exercițiile fizice regulate au fost asociate cu reducerea TSH și creșterea T4 în hipotiroidism, iar pierderea în greutate a condus la scăderea FT3 și TSH și creșterea FT4. De asemenea, un somn de minim 7 ore și fără întrerupere, de calitate crescută, pot influența nivelul hormonilor și al markerilor imunologici, având impact asupra evoluției bolii, acestea fiind asociate totodată și cu reducerea stresului și îmbunătățirea calității vieții.
                </p>
                <p>
                  <strong>Atenție</strong>, însă, pentru a se vedea efectele benefice a unor astfel de comportamente, ele trebuie urmate regulat, prin adoptarea constantă a unui stil de viață mai sănătos. Pentru a primi suport în implementarea unor astfel de comportamente în viața ta de zi cu zi, vezi rubricile <strong>Igiena somnului</strong>, respectiv <strong>Mișcarea regulată</strong>.
                </p>
              </div>
            </div>

            {/* O alimentație mai sănătoasă */}
            <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-400">
              <h3 className="font-semibold text-orange-900 mb-4 text-lg">O alimentație mai sănătoasă</h3>
              <div className="text-orange-800 text-sm leading-relaxed space-y-3">
                <p>
                  Dieta anti-inflamatoare este hrana preferată a dlui Hashimoto, cu un conținut optim de proteine, fibre și acizi grași nesaturați, vitamine și minerale (seleniu, potasiu, iod, cupru, zinc, magneziu, fier, vitaminele A, C, D, E și complexul de vitamine B), reducerea lactozei și a glutenului (acesta conține gliadină, o proteină ce interacționează cu antigenii tiroidieni), limitarea alimentelor procesate și ultra-procesate.
                </p>
                <p>
                  În plus, s-a observat că dietele bazate pe restricția temporală a meselor sau pe alimente sărace în carbohidrați au contribuit la reglarea markerilor tiroidieni și la optimizarea sănătății cardiometabolice, iar aportul regulat al unor substanțe sau suplimente alternative pare a fi demn de luat în considerare în meniu, mai ales atunci când sunt recunoscute deficiențe nutriționale specifice, precum vitamina D, Seleniu sau Zinc.
                </p>
                <p>
                  <strong>Atenție!</strong> Suplimentarea cu vitamine se face doar în cazul în care analizele indică un deficit și la recomandarea medicului, pentru a ne asigura că rețeta este una de calitate, altfel apare riscul ca dl Hashimoto să facă strâmbe din nas. De asemenea, este nevoie de un meniu urmat pe o perioadă mai lungă de timp pentru a începe să resimțiți recunoștința dlui Hashimoto.
                </p>
                <p>
                  Pentru mai multe tipsuri care să te ajute să introduci în dieta ta alimentele preferate ale dlui Hashimoto, vezi rubrica <strong>Tipsuri pentru dietă</strong>.
                </p>
              </div>
            </div>

            {/* Activitățile făcute cu sens și plăcere */}
            <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-400">
              <h3 className="font-semibold text-purple-900 mb-4 text-lg">Activitățile făcute cu sens și plăcere</h3>
              <div className="text-purple-800 text-sm leading-relaxed space-y-3">
                <p>
                  Fie că discutăm despre clasicele hobby-uri sau activități recreative ocazionale (printre care și voluntariatul), activitățile care provoacă sens și plăcere au darul de a inunda peste zi organismul cu hormoni jucăuși care pot atenua toanele (simptomele) ursuzului domn Hashimoto.
                </p>
                <p>
                  Mișcarea făcută cu bucurie, timpul petrecut cu oamenii dragi, actele de creație, voluntariatul sau momentele de liniște conștientă (precum mindfulness-ul), dar și alte activități de acest tip, declanșează în organism eliberarea de endorfine, dopamină și serotonină, hormoni care susțin starea de bine și reduc percepția durerii. Conexiunea umană și sentimentul de siguranță cresc oxitocina, care calmează sistemul nervos și are efecte antiinflamatoare prin scăderea cortizolului (hormon care crește implicit în reacția la stres).
                </p>
                <p>
                  Spre exemplu, în unele studii s-a observat că actele de voluntariat se asociază cu o calitate mai bună a vieții atât la nivel fizic, cât și psihologic, iar hobby-urile sociale axate pe comunicare par să crească stima de sine, dar și alte aspecte ale calității vieții. De asemenea, hobby-urile practicate împreună cu prietenii par a îmbunătăți calitatea vieții și participarea activă a pacienților la activități artistice poate avea un efect pozitiv asupra simptomelor de anxietate și depresie asociate bolii.
                </p>
                <p>
                  Pentru mai multe detalii despre cum să abordezi acest domeniu într-un mod regulat în viața ta (căci dlui Hashimoto îi plac foarte mult rutinele care îi cresc starea de bine), vezi rubrica{' '}
                  <button
                    onClick={() => navigate('/daily-tips?section=meaningful-activities')}
                    className="font-bold text-purple-600 hover:text-purple-800 underline hover:no-underline transition-colors cursor-pointer"
                  >
                    Tipsuri despre activitățile făcute cu sens și plăcere
                  </button>.
                </p>
              </div>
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