"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/lib/supabase";
import { useSearchParams } from "next/navigation";

// --- DANE MODELU ANATOMICZNEGO (PRZÓD) ---
const frontZones = [
  { id: "Głowa (Przód)", shape: <circle cx="50" cy="20" r="12" /> },
  { id: "Szyja", shape: <rect x="45" y="33" width="10" height="10" rx="3" /> },
  { id: "Lewy Bark", shape: <rect x="25" y="44" width="10" height="15" rx="4" /> },
  { id: "Prawy Bark", shape: <rect x="65" y="44" width="10" height="15" rx="4" /> },
  { id: "Klatka Piersiowa", shape: <rect x="35" y="44" width="30" height="30" rx="6" /> },
  { id: "Brzuch", shape: <rect x="37" y="75" width="26" height="28" rx="6" /> },
  { id: "Miednica", shape: <rect x="35" y="104" width="30" height="20" rx="8" /> },
  { id: "Lewe Ramię", shape: <rect x="22" y="60" width="10" height="25" rx="5" /> },
  { id: "Prawe Ramię", shape: <rect x="68" y="60" width="10" height="25" rx="5" /> },
  { id: "Lewe Przedramię", shape: <rect x="18" y="86" width="9" height="25" rx="4" /> },
  { id: "Prawe Przedramię", shape: <rect x="73" y="86" width="9" height="25" rx="4" /> },
  { id: "Lewa Dłoń", shape: <circle cx="22" cy="118" r="6" /> },
  { id: "Prawa Dłoń", shape: <circle cx="78" cy="118" r="6" /> },
  { id: "Lewe Udo", shape: <rect x="35" y="125" width="13" height="35" rx="6" /> },
  { id: "Prawe Udo", shape: <rect x="52" y="125" width="13" height="35" rx="6" /> },
  { id: "Lewe Kolano", shape: <circle cx="41" cy="165" r="6" /> },
  { id: "Prawe Kolano", shape: <circle cx="59" cy="165" r="6" /> },
  { id: "Lewa Łydka", shape: <rect x="36" y="172" width="11" height="35" rx="5" /> },
  { id: "Prawa Łydka", shape: <rect x="53" y="172" width="11" height="35" rx="5" /> },
  { id: "Lewa Stopa", shape: <rect x="34" y="210" width="13" height="10" rx="4" /> },
  { id: "Prawa Stopa", shape: <rect x="53" y="210" width="13" height="10" rx="4" /> },
];

// --- DANE MODELU ANATOMICZNEGO (TYŁ) ---
// --- DANE MODELU ANATOMICZNEGO (TYŁ) ---
const backZones = [
  { id: "Potylica / Kark", shape: <circle cx="50" cy="20" r="12" /> },
  { id: "Szyja (Tył)", shape: <rect x="45" y="33" width="10" height="10" rx="3" /> },
  
  // GÓRNE PLECY
  { id: "Lewa Łopatka", shape: <rect x="35" y="44" width="10" height="20" rx="3" /> },
  { id: "Kręgosłup Piersiowy (Góra)", shape: <rect x="46" y="44" width="8" height="20" rx="2" /> },
  { id: "Prawa Łopatka", shape: <rect x="55" y="44" width="10" height="20" rx="3" /> },

  // ŚRODEK PLECÓW
  { id: "Lewy Środek Pleców", shape: <rect x="35" y="65" width="10" height="15" rx="3" /> },
  { id: "Kręgosłup Piersiowy (Dół)", shape: <rect x="46" y="65" width="8" height="15" rx="2" /> },
  { id: "Prawy Środek Pleców", shape: <rect x="55" y="65" width="10" height="15" rx="3" /> },

  // LĘDŹWIE I DOLNE PLECY
  { id: "Lewe Lędźwie", shape: <rect x="36" y="81" width="9" height="20" rx="3" /> },
  { id: "Kręgosłup Lędźwiowy", shape: <rect x="46" y="81" width="8" height="20" rx="2" /> },
  { id: "Prawe Lędźwie", shape: <rect x="55" y="81" width="9" height="20" rx="3" /> },

  // MIEDNICA / POŚLADKI
  { id: "Lewy Pośladek", shape: <rect x="35" y="102" width="11" height="20" rx="5" /> },
  { id: "Kość Krzyżowa", shape: <rect x="47" y="102" width="6" height="15" rx="2" /> },
  { id: "Prawy Pośladek", shape: <rect x="54" y="102" width="11" height="20" rx="5" /> },

  // RĘCE I NOGI
  { id: "Tył Lewego Barku", shape: <rect x="25" y="44" width="10" height="15" rx="4" /> },
  { id: "Tył Prawego Barku", shape: <rect x="65" y="44" width="10" height="15" rx="4" /> },
  { id: "Tył Lewego Ramienia", shape: <rect x="22" y="60" width="10" height="25" rx="5" /> },
  { id: "Tył Prawego Ramienia", shape: <rect x="68" y="60" width="10" height="25" rx="5" /> },
  { id: "Tył Lewego Przedramienia", shape: <rect x="18" y="86" width="9" height="25" rx="4" /> },
  { id: "Tył Prawego Przedramienia", shape: <rect x="73" y="86" width="9" height="25" rx="4" /> },
  { id: "Tył Lewego Uda", shape: <rect x="35" y="125" width="13" height="35" rx="6" /> },
  { id: "Tył Prawego Uda", shape: <rect x="52" y="125" width="13" height="35" rx="6" /> },
  { id: "Tył Lewej Łydki", shape: <rect x="36" y="172" width="11" height="35" rx="5" /> },
  { id: "Tył Prawej Łydki", shape: <rect x="53" y="172" width="11" height="35" rx="5" /> },
  { id: "Lewa Pięta", shape: <rect x="34" y="210" width="13" height="10" rx="4" /> },
  { id: "Prawa Pięta", shape: <rect x="53" y="210" width="13" height="10" rx="4" /> },
];


export default function SurveyPage() {
  const searchParams = useSearchParams();
  const appointmentId = searchParams.get("id"); // Pobiera ?id=... z adresu URL

  const [step, setStep] = useState(1);
  const totalSteps = 5;

  // --- Krok 1 ---
  const [gender, setGender] = useState<string | undefined>(undefined);
  const [age, setAge] = useState("");
  const [workMode, setWorkMode] = useState<string | undefined>(undefined);
  const [activityLevel, setActivityLevel] = useState<string | undefined>(undefined);

  // --- Krok 2 i 3 ---
  const [selectedParts, setSelectedParts] = useState<string[]>([]);
  const [painLevel, setPainLevel] = useState([5]);
  const [painType, setPainType] = useState<string | null>(null);

  // --- Krok 4 ---
  const [mainProblem, setMainProblem] = useState("");
  const [surgeries, setSurgeries] = useState<string | undefined>(undefined);
  const [surgeriesDetails, setSurgeriesDetails] = useState("");
  const [chronic, setChronic] = useState<string | undefined>(undefined);
  const [chronicDetails, setChronicDetails] = useState("");
  const [pacemaker, setPacemaker] = useState<string | undefined>(undefined);

  // --- Krok 5 i Status ---
  const [consentRODO, setConsentRODO] = useState(false);
  const [consentTreatment, setConsentTreatment] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // --- Funkcje nawigacyjne ---
  const togglePart = (part: string) => {
    setSelectedParts((prev) =>
      prev.includes(part) ? prev.filter((p) => p !== part) : [...prev, part]
    );
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, totalSteps));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  // --- Funkcja wysyłająca (Submit) ---
  const handleSubmit = async () => {
    // 1. Jeśli zdefiniowałeś stan isUploading (polecam!), odkomentuj poniższą linijkę:
    // setIsUploading(true); 

    let uploadedFileUrl = null;

    // 2. Jeśli pacjent załączył plik, najpierw wysyłamy go do Supabase Storage
    if (file) {
      // Zabezpieczenie Seniora: Tworzymy unikalną nazwę pliku, żeby pacjenci 
      // nie nadpisali sobie nawzajem plików o nazwie "wynik.pdf"
      const fileExt = file.name.split('.').pop();
      const uniqueFileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
      const filePath = `reports/${uniqueFileName}`;

      const { error: uploadError } = await supabase.storage
        .from('medical-reports') // Upewnij się, że tak nazwałeś swój bucket
        .upload(filePath, file);

      if (uploadError) {
        console.error("Błąd uploadu pliku:", uploadError.message);
        alert("Nie udało się załączyć pliku, ale wywiad zostanie wysłany.");
      } else {
        // Jeśli plik się wgrał, prosimy Supabase o publiczny link do niego
        const { data: { publicUrl } } = supabase.storage
          .from('medical-reports')
          .getPublicUrl(filePath);
          
        uploadedFileUrl = publicUrl; // Zapisujemy link do zmiennej
      }
    }

    // 3. Budujemy ostateczny obiekt z danymi dla tabeli `surveys`
    const surveyData = {
      gender,
      age: age ? parseInt(age) : null,
      work_mode: workMode,
      activity_level: activityLevel ? parseInt(activityLevel) : null,
      selected_parts: selectedParts,
      pain_level: painLevel[0],
      pain_type: painType,
      main_problem: mainProblem,
      surgeries,
      surgeries_details: surgeriesDetails,
      chronic,
      chronic_details: chronicDetails,
      pacemaker,
      consent_rodo: consentRODO,
      consent_treatment: consentTreatment,
      file_url: uploadedFileUrl // Tuta dodajemy link do PDFa (lub null, jeśli nie było pliku)
    };

    // 4. Wysyłamy dane ankiety do bazy
    const { data: newSurvey, error: surveyError } = await supabase
      .from('surveys')
      .insert([surveyData])
      .select()
      .single(); 

    if (surveyError) {
      console.error("Błąd zapisu ankiety:", surveyError.message);
      alert("Wystąpił błąd podczas zapisywania ankiety.");
      // setIsUploading(false); // Odkomentuj, jeśli używasz stanu
      return;
    }

    // 5. Podpinamy ankietę pod wizytę (jeśli pacjent wszedł ze specjalnego linku)
    if (appointmentId && newSurvey) {
      const { error: updateError } = await supabase
        .from('appointments')
        .update({ 
          survey_id: newSurvey.id,
          status: 'completed' 
        })
        .eq('id', appointmentId);

      if (updateError) {
        console.error("Błąd aktualizacji wizyty:", updateError.message);
      }
    }

    // 6. Pokazujemy ekran sukcesu (Dziękujemy!)
    setIsSubmitted(true);
    // setIsUploading(false); // Odkomentuj, jeśli używasz stanu
  };

  // --- Walidacja przycisku Dalej ---
  const isNextDisabled = 
    (step === 2 && selectedParts.length === 0) || 
    (step === 5 && (!consentRODO || !consentTreatment));

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-4 md:p-8">
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col">
        
        {isSubmitted ? (
          /* EKRAN SUKCESU */
          <div className="flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-500 space-y-6">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4 shadow-inner">
              <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-slate-800">Dziękujemy!</h1>
            <p className="text-lg text-slate-500 max-w-[280px]">
              Twój wywiad został bezpiecznie przesłany do terapeuty. Do zobaczenia na wizycie.
            </p>
          </div>
        ) : (
          /* WŁAŚCIWY FORMULARZ (WIZARD) */
          <>
            <div className="w-full bg-slate-200 h-2 rounded-full mb-8 mt-4 overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>

            <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-100 mb-8 flex flex-col overflow-hidden">
              <div className="flex-1 p-6 overflow-y-auto">
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
                <h2 className="text-2xl font-bold mb-2">Krok 1: Wstęp i Metryczka</h2>
                <p className="text-slate-500 mb-6">Podstawowe dane, byśmy mogli Cię lepiej poznać.</p>
                
                <div className="flex-1 space-y-6 overflow-y-auto pb-4 px-1">
                  
                  {/* PŁEĆ */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                    <Label className="text-base font-semibold text-slate-700">Płeć</Label>
                    <RadioGroup value={gender} onValueChange={setGender} className="grid grid-cols-2 gap-3 pt-2">
                      <div>
                        <RadioGroupItem value="kobieta" id="gender-k" className="peer sr-only" />
                        <Label htmlFor="gender-k" className="flex items-center justify-center rounded-xl border-2 border-slate-200 bg-transparent p-3 hover:bg-slate-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50 peer-data-[state=checked]:text-blue-700 cursor-pointer transition-all text-base font-medium">
                          Kobieta
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="mezczyzna" id="gender-m" className="peer sr-only" />
                        <Label htmlFor="gender-m" className="flex items-center justify-center rounded-xl border-2 border-slate-200 bg-transparent p-3 hover:bg-slate-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50 peer-data-[state=checked]:text-blue-700 cursor-pointer transition-all text-base font-medium">
                          Mężczyzna
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* WIEK */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                    <Label htmlFor="age" className="text-base font-semibold text-slate-700">Ile masz lat?</Label>
                    <Input 
                      id="age" 
                      type="number" 
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="Wpisz swój wiek..." 
                      className="h-14 text-lg bg-slate-50 rounded-xl" 
                    />
                  </div>

                  {/* TRYB PRACY */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                    <Label className="text-base font-semibold text-slate-700">Jaki jest Twój główny tryb pracy?</Label>
                    <RadioGroup value={workMode} onValueChange={setWorkMode} className="grid grid-cols-1 gap-3 pt-2">
                      <div>
                        <RadioGroupItem value="siedzaca" id="siedzaca" className="peer sr-only" />
                        <Label htmlFor="siedzaca" className="flex flex-col items-center justify-center rounded-xl border-2 border-slate-200 bg-transparent p-4 hover:bg-slate-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50 peer-data-[state=checked]:text-blue-700 cursor-pointer transition-all">
                          <span className="text-lg font-medium">Siedząca</span>
                          <span className="text-sm text-slate-500 font-normal mt-1">np. biuro, kierowca</span>
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="fizyczna" id="fizyczna" className="peer sr-only" />
                        <Label htmlFor="fizyczna" className="flex flex-col items-center justify-center rounded-xl border-2 border-slate-200 bg-transparent p-4 hover:bg-slate-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50 peer-data-[state=checked]:text-blue-700 cursor-pointer transition-all">
                          <span className="text-lg font-medium">Fizyczna / W ruchu</span>
                          <span className="text-sm text-slate-500 font-normal mt-1">np. pracownik fizyczny, trener</span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* AKTYWNOŚĆ FIZYCZNA */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                    <Label className="text-base font-semibold text-slate-700">Aktywność fizyczna (skala 1-5)</Label>
                    <p className="text-xs text-slate-500 font-medium">1 - brak ruchu, 5 - bardzo wysoka (sportowiec)</p>
                    <RadioGroup value={activityLevel} onValueChange={setActivityLevel} className="flex justify-between gap-2 pt-2">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <div key={num} className="flex-1">
                          <RadioGroupItem value={num.toString()} id={`act-${num}`} className="peer sr-only" />
                          <Label 
                            htmlFor={`act-${num}`} 
                            className="flex h-12 items-center justify-center rounded-xl border-2 border-slate-200 bg-transparent hover:bg-slate-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50 peer-data-[state=checked]:text-blue-700 cursor-pointer transition-all text-lg font-bold"
                          >
                            {num}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                </div>
              </div>
            )}
            
            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
                <h2 className="text-2xl font-bold mb-2">Krok 2: Mapa Ciała</h2>
                <p className="text-slate-500 mb-4">Zaznacz wszystkie obszary z przodu i z tyłu, w których odczuwasz ból.</p>
                
                <div className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-row justify-around items-center shadow-inner relative">
                  
                  {/* Model PRZÓD */}
                  <div className="flex flex-col items-center w-1/2">
                    <span className="text-sm font-bold text-slate-400 mb-2 tracking-wider uppercase">Przód</span>
                    <svg viewBox="0 0 100 230" className="h-72 drop-shadow-md">
                      {frontZones.map((zone) => {
                        const isSelected = selectedParts.includes(zone.id);
                        return (
                          <g key={zone.id} onClick={() => togglePart(zone.id)} className="cursor-pointer">
                            {React.cloneElement(zone.shape as React.ReactElement, {
                              className: `transition-all duration-300 ${isSelected ? 'fill-blue-500 stroke-blue-600' : 'fill-white stroke-slate-300 hover:fill-blue-100'} stroke-[1.5]`
                            })}
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  {/* Linia oddzielająca */}
                  <div className="w-px h-64 bg-slate-200 absolute left-1/2 transform -translate-x-1/2"></div>

                  {/* Model TYŁ */}
                  <div className="flex flex-col items-center w-1/2">
                    <span className="text-sm font-bold text-slate-400 mb-2 tracking-wider uppercase">Tył</span>
                    <svg viewBox="0 0 100 230" className="h-72 drop-shadow-md">
                      {backZones.map((zone) => {
                        const isSelected = selectedParts.includes(zone.id);
                        return (
                          <g key={zone.id} onClick={() => togglePart(zone.id)} className="cursor-pointer">
                            {React.cloneElement(zone.shape as React.ReactElement, {
                              className: `transition-all duration-300 ${isSelected ? 'fill-blue-500 stroke-blue-600' : 'fill-white stroke-slate-300 hover:fill-blue-100'} stroke-[1.5]`
                            })}
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                </div>
                
                {/* Komunikat zachęcający */}
                {selectedParts.length === 0 && (
                  <p className="text-sm text-center text-blue-600 mt-4 font-medium animate-pulse">
                    Wybierz co najmniej jeden obszar, aby kontynuować.
                  </p>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
                <h2 className="text-2xl font-bold mb-2">Krok 3: Analiza Bólu</h2>
                <p className="text-slate-500 mb-6">Opisz ból dla wybranych wcześniej stref.</p>
                
                <div className="flex-1 space-y-8 bg-blue-50/40 p-6 rounded-2xl border border-blue-100">
                  <div className="text-sm text-slate-600 font-medium bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                    Twoje strefy bólu: <span className="text-blue-700 font-bold">{selectedParts.join(', ')}</span>
                  </div>
                  
                  <div className="space-y-4 pt-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-base font-semibold text-slate-700">Jak bardzo boli?</Label>
                      <span className="text-2xl font-black text-blue-600">{painLevel[0]} <span className="text-lg text-blue-400">/ 10</span></span>
                    </div>
                    <Slider defaultValue={[5]} max={10} step={1} onValueChange={setPainLevel} className="py-4 cursor-pointer" />
                    <div className="flex justify-between text-xs font-medium text-slate-400">
                      <span>Lekki dyskomfort</span>
                      <span>Nie do wytrzymania</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-6 border-t border-blue-100">
                    <Label className="text-base font-semibold text-slate-700">Jak odczuwasz ten ból?</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {["Kłujący", "Tępy", "Piekący", "Promieniujący"].map((type) => (
                        <Button
                          key={type}
                          size="lg"
                          variant={painType === type ? "default" : "outline"}
                          className={painType === type ? "bg-blue-600" : "bg-white text-slate-600 hover:bg-slate-50"}
                          onClick={() => setPainType(type)}
                        >
                          {type}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
                <h2 className="text-2xl font-bold mb-2">Krok 4: Wywiad Medyczny</h2>
                <p className="text-slate-500 mb-6">Opisz swój problem i odpowiedz na kluczowe pytania.</p>
                
                {/* Używamy paddingu (px-1), żeby cienie kart nie były obcinane przez pasek przewijania */}
                <div className="flex-1 space-y-6 overflow-y-auto pb-4 px-1">
                  
                  {/* 1. OTWARTY OPIS PROBLEMU */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                    <Label htmlFor="main-problem" className="text-base font-semibold text-slate-700">1. Opisz swój problem własnymi słowami</Label>
                    <p className="text-xs text-slate-500 font-medium">Kiedy się zaczęło? W jakich sytuacjach boli najbardziej? Pisz śmiało, to bardzo ważne dla terapeuty.</p>
                    <Textarea 
                      id="main-problem" 
                      value={mainProblem}
                      onChange={(e) => setMainProblem(e.target.value)}
                      placeholder="Napisz wszystko, co uważasz za istotne..." 
                      className="bg-slate-50 rounded-xl min-h-[140px] text-base resize-none focus-visible:ring-blue-500"
                    />
                  </div>

                  {/* 2. OPERACJE I URAZY */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                    <Label className="text-base font-semibold text-slate-700">2. Czy miałeś/aś w przeszłości operacje lub poważne urazy/złamania?</Label>
                    <RadioGroup value={surgeries} onValueChange={setSurgeries} className="grid grid-cols-2 gap-3 pt-2">
                      <div>
                        <RadioGroupItem value="tak" id="surg-tak" className="peer sr-only" />
                        <Label htmlFor="surg-tak" className="flex items-center justify-center rounded-xl border-2 border-slate-200 bg-transparent p-3 hover:bg-slate-50 peer-data-[state=checked]:border-amber-500 peer-data-[state=checked]:bg-amber-50 peer-data-[state=checked]:text-amber-700 cursor-pointer transition-all text-base">Tak</Label>
                      </div>
                      <div>
                        <RadioGroupItem value="nie" id="surg-nie" className="peer sr-only" />
                        <Label htmlFor="surg-nie" className="flex items-center justify-center rounded-xl border-2 border-slate-200 bg-transparent p-3 hover:bg-slate-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50 peer-data-[state=checked]:text-blue-700 cursor-pointer transition-all text-base">Nie</Label>
                      </div>
                    </RadioGroup>

                    {surgeries === "tak" && (
                      <div className="animate-in fade-in slide-in-from-top-4 duration-300 pt-4 border-t border-slate-100 mt-4">
                        <Label htmlFor="surg-details" className="text-sm font-semibold text-slate-600 mb-2 block">Co i kiedy się wydarzyło?</Label>
                        <Textarea 
                          id="surg-details" 
                          value={surgeriesDetails}
                          onChange={(e) => setSurgeriesDetails(e.target.value)}
                          placeholder="Np. operacja łąkotki, prawe kolano (2021)..." 
                          className="bg-slate-50 rounded-xl min-h-[80px] text-base"
                        />
                      </div>
                    )}
                  </div>

                  {/* 3. CHOROBY PRZEWLEKŁE I LEKI */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                    <Label className="text-base font-semibold text-slate-700">3. Czy chorujesz przewlekle lub na stałe przyjmujesz leki?</Label>
                    <p className="text-xs text-slate-500 font-medium">Np. nadciśnienie, cukrzyca, leki przeciwzakrzepowe.</p>
                    <RadioGroup value={chronic} onValueChange={setChronic} className="grid grid-cols-2 gap-3 pt-2">
                      <div>
                        <RadioGroupItem value="tak" id="chronic-tak" className="peer sr-only" />
                        <Label htmlFor="chronic-tak" className="flex items-center justify-center rounded-xl border-2 border-slate-200 bg-transparent p-3 hover:bg-slate-50 peer-data-[state=checked]:border-amber-500 peer-data-[state=checked]:bg-amber-50 peer-data-[state=checked]:text-amber-700 cursor-pointer transition-all text-base">Tak</Label>
                      </div>
                      <div>
                        <RadioGroupItem value="nie" id="chronic-nie" className="peer sr-only" />
                        <Label htmlFor="chronic-nie" className="flex items-center justify-center rounded-xl border-2 border-slate-200 bg-transparent p-3 hover:bg-slate-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50 peer-data-[state=checked]:text-blue-700 cursor-pointer transition-all text-base">Nie</Label>
                      </div>
                    </RadioGroup>

                    {chronic === "tak" && (
                      <div className="animate-in fade-in slide-in-from-top-4 duration-300 pt-4 border-t border-slate-100 mt-4">
                        <Label htmlFor="chronic-details" className="text-sm font-semibold text-slate-600 mb-2 block">Jakie to choroby / leki?</Label>
                        <Textarea 
                          id="chronic-details" 
                          value={chronicDetails}
                          onChange={(e) => setChronicDetails(e.target.value)}
                          placeholder="Wpisz nazwy chorób i przyjmowanych leków..." 
                          className="bg-slate-50 rounded-xl min-h-[80px] text-base"
                        />
                      </div>
                    )}
                  </div>

                  {/* 4. ROZRUSZNIK SERCA (Czerwona Flaga Krytyczna) */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                    <Label className="text-base font-semibold text-slate-700">4. Czy masz wszczepiony rozrusznik serca?</Label>
                    <RadioGroup value={pacemaker} onValueChange={setPacemaker} className="grid grid-cols-2 gap-3 pt-2">
                      <div>
                        <RadioGroupItem value="tak" id="pace-tak" className="peer sr-only" />
                        <Label htmlFor="pace-tak" className="flex items-center justify-center rounded-xl border-2 border-slate-200 bg-transparent p-3 hover:bg-slate-50 peer-data-[state=checked]:border-red-500 peer-data-[state=checked]:bg-red-50 peer-data-[state=checked]:text-red-700 cursor-pointer transition-all text-base font-bold">Tak</Label>
                      </div>
                      <div>
                        <RadioGroupItem value="nie" id="pace-nie" className="peer sr-only" />
                        <Label htmlFor="pace-nie" className="flex items-center justify-center rounded-xl border-2 border-slate-200 bg-transparent p-3 hover:bg-slate-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50 peer-data-[state=checked]:text-blue-700 cursor-pointer transition-all text-base">Nie</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  {/* DODATEK: WGRYWANIE PDF */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                    <Label className="text-base font-semibold text-slate-700 font-medium">5. Załącz dokumentację (opcjonalnie)</Label>
                    <p className="text-xs text-slate-500 font-medium">Jeśli posiadasz opis badania (RTG, Rezonans, TK) w formacie PDF, załącz go tutaj. To bardzo przyspieszy diagnostykę.</p>
                    <div className="flex items-center justify-center w-full">
                      <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-all ${file ? 'border-green-500 bg-green-50' : 'border-slate-200 bg-slate-50 hover:bg-slate-100'}`}>
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <svg className={`w-8 h-8 mb-3 ${file ? 'text-green-600' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                          <p className="text-sm text-slate-500">
                            <span className="font-bold">{file ? 'Wybrano plik:' : 'Kliknij, aby dodać PDF'}</span>
                          </p>
                          <p className="text-xs text-slate-400 mt-1">{file ? file.name : 'Maksymalny rozmiar 5MB'}</p>
                        </div>
                        <input type="file" className="hidden" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                      </label>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {step === 5 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
                <h2 className="text-2xl font-bold mb-2">Krok 5: Zgody i RODO</h2>
                <p className="text-slate-500 mb-6">Ostatni krok przed wysłaniem formularza do Twojego terapeuty.</p>
                
                <div className="flex-1 space-y-4 overflow-y-auto pb-4 px-1">
                  
                  {/* Zgoda 1: RODO */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start space-x-4 cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => setConsentRODO(!consentRODO)}>
                    <Checkbox id="rodo" checked={consentRODO} onCheckedChange={(checked) => setConsentRODO(checked as boolean)} className="mt-1 w-6 h-6 rounded-md" />
                    <div className="space-y-1 leading-none flex-1">
                      <Label htmlFor="rodo" className="text-base font-semibold text-slate-700 cursor-pointer">Przetwarzanie danych medycznych</Label>
                      <p className="text-sm text-slate-500 leading-snug">
                        Wyrażam zgodę na przetwarzanie moich danych osobowych (w tym danych o stanie zdrowia) w celu diagnozy i prowadzenia fizjoterapii.
                      </p>
                    </div>
                  </div>

                  {/* Zgoda 2: Regulamin wizyt */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start space-x-4 cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => setConsentTreatment(!consentTreatment)}>
                    <Checkbox id="treatment" checked={consentTreatment} onCheckedChange={(checked) => setConsentTreatment(checked as boolean)} className="mt-1 w-6 h-6 rounded-md" />
                    <div className="space-y-1 leading-none flex-1">
                      <Label htmlFor="treatment" className="text-base font-semibold text-slate-700 cursor-pointer">Zgoda na terapię i regulamin</Label>
                      <p className="text-sm text-slate-500 leading-snug">
                        Oświadczam, że podałem/am prawdziwe informacje i wyrażam dobrowolną zgodę na przeprowadzenie badania oraz zabiegów terapeutycznych.
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>

          {/* DOLNA NAWIGACJA - Właściwa i jedyna */}
          {!isSubmitted && (
            <div className="p-6 bg-slate-50/50 border-t border-slate-100">
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" size="lg" className="w-full text-base" onClick={prevStep} disabled={step === 1}>
                  Wstecz
                </Button>
                <Button 
                  size="lg" 
                  className={`w-full text-base shadow-sm transition-all ${step === totalSteps ? "bg-green-600 hover:bg-green-700 text-white" : ""}`}
                  onClick={step === totalSteps ? handleSubmit : nextStep} 
                  disabled={isNextDisabled}
                >
                  {step === totalSteps ? "Wyślij wywiad" : "Dalej"}
                </Button>
              </div>
            </div>
          )}

        {/* Zamknięcie "Białej Karty" (div: flex-1 bg-white rounded-3xl...) */}
        </div>
        
        {/* Zamknięcie całego bloku formularza i warunku isSubmitted */}
        </>
        )}

      {/* Zamknięcie środkowej kolumny (div: w-full max-w-md...) */}
      </div>
      
    {/* Zamknięcie głównego tła (div: min-h-screen...) */}
    </div>
  );
}