import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";

export const revalidate = 0;

// --- DANE MODELU ANATOMICZNEGO ---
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

const backZones = [
  { id: "Potylica / Kark", shape: <circle cx="50" cy="20" r="12" /> },
  { id: "Szyja (Tył)", shape: <rect x="45" y="33" width="10" height="10" rx="3" /> },
  { id: "Lewa Łopatka", shape: <rect x="35" y="44" width="10" height="20" rx="3" /> },
  { id: "Kręgosłup Piersiowy (Góra)", shape: <rect x="46" y="44" width="8" height="20" rx="2" /> },
  { id: "Prawa Łopatka", shape: <rect x="55" y="44" width="10" height="20" rx="3" /> },
  { id: "Lewy Środek Pleców", shape: <rect x="35" y="65" width="10" height="15" rx="3" /> },
  { id: "Kręgosłup Piersiowy (Dół)", shape: <rect x="46" y="65" width="8" height="15" rx="2" /> },
  { id: "Prawy Środek Pleców", shape: <rect x="55" y="65" width="10" height="15" rx="3" /> },
  { id: "Lewe Lędźwie", shape: <rect x="36" y="81" width="9" height="20" rx="3" /> },
  { id: "Kręgosłup Lędźwiowy", shape: <rect x="46" y="81" width="8" height="20" rx="2" /> },
  { id: "Prawe Lędźwie", shape: <rect x="55" y="81" width="9" height="20" rx="3" /> },
  { id: "Lewy Pośladek", shape: <rect x="35" y="102" width="11" height="20" rx="5" /> },
  { id: "Kość Krzyżowa", shape: <rect x="47" y="102" width="6" height="15" rx="2" /> },
  { id: "Prawy Pośladek", shape: <rect x="54" y="102" width="11" height="20" rx="5" /> },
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

export default async function PatientResultPage({ params }: { params: Promise<{ id: string }> }) {
  
  const resolvedParams = await params;
  const patientId = resolvedParams.id;

  const { data: appointment, error } = await supabase
    .from("appointments")
    .select("*, survey:surveys(*)")
    .eq("id", patientId)
    .single();

  if (error) {
    return (
      <div className="p-8 text-center max-w-2xl mx-auto mt-10">
        <h1 className="text-2xl font-bold text-red-600">Błąd bazy danych!</h1>
        <p className="mt-4 text-slate-800 bg-red-50 p-4 rounded-lg font-mono text-sm border border-red-200">{error.message}</p>
        <Button asChild className="mt-6"><Link href="/dashboard">Wróć do panelu</Link></Button>
      </div>
    );
  }

  if (!appointment) return <div className="p-8 text-center mt-10"><h1 className="text-2xl font-bold text-red-600">Nie znaleziono pacjenta</h1><Button asChild className="mt-4"><Link href="/dashboard">Wróć do panelu</Link></Button></div>;

  const survey = Array.isArray(appointment.survey) ? appointment.survey[0] : appointment.survey;

  if (!survey) return <div className="p-8 text-center mt-10"><h1 className="text-2xl font-bold text-amber-600">Pacjent nie wypełnił jeszcze ankiety</h1><Button asChild className="mt-4"><Link href="/dashboard">Wróć do panelu</Link></Button></div>;

  // Upewniamy się, że to na pewno jest tablica
  const selectedParts: string[] = Array.isArray(survey.selected_parts) ? survey.selected_parts : [];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Pasek nawigacji */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button asChild variant="outline" size="sm">
              <Link href="/dashboard">← Wróć</Link>
            </Button>
            <h1 className="text-2xl font-bold text-slate-800">
              Raport: {appointment.first_name} {appointment.last_name}
            </h1>
          </div>
          <div className="text-sm text-slate-500 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
            Data zgłoszenia: {new Date(survey.created_at).toLocaleDateString('pl-PL')}
          </div>
        </div>

        {/* CZERWONE FLAGI */}
        {(survey.pacemaker === 'tak' || survey.surgeries === 'tak' || survey.chronic === 'tak') && (
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-5 space-y-3">
            <h2 className="text-red-700 font-bold flex items-center gap-2 uppercase tracking-wider text-sm">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
              Czerwone Flagi (Ważne medycznie)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {survey.pacemaker === 'tak' && (
                <div className="bg-white p-3 rounded-xl shadow-sm border border-red-100 text-red-700 font-bold flex items-center justify-center text-center">
                  ⚠️ Wszczepiony rozrusznik serca!
                </div>
              )}
              {survey.surgeries === 'tak' && (
                <div className="bg-white p-3 rounded-xl shadow-sm border border-red-100">
                  <span className="text-xs font-bold text-red-500 uppercase block">Operacje / Urazy:</span>
                  <span className="text-sm text-slate-700 font-medium">{survey.surgeries_details || 'Zgłoszono, brak szczegółów.'}</span>
                </div>
              )}
              {survey.chronic === 'tak' && (
                <div className="bg-white p-3 rounded-xl shadow-sm border border-red-100">
                  <span className="text-xs font-bold text-red-500 uppercase block">Choroby przewlekłe / Leki:</span>
                  <span className="text-sm text-slate-700 font-medium">{survey.chronic_details || 'Zgłoszono, brak szczegółów.'}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* BARDZIEJ WYEKSPONOWANY OPIS PROBLEMU (Sekcja Hero) */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 relative overflow-hidden flex flex-col md:flex-row gap-8 justify-between items-center">
          <div className="absolute top-0 left-0 w-2 h-full bg-blue-600"></div>
          
          <div className="flex-1 w-full pl-2">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Główny problem pacjenta</h2>
            <p className="text-xl md:text-2xl font-medium text-slate-800 leading-relaxed italic">
              "{survey.main_problem || 'Pacjent nie opisał problemu własnymi słowami.'}"
            </p>
          </div>
          
          <div className="flex gap-6 items-center justify-center bg-slate-50 p-6 rounded-2xl border border-slate-100 w-full md:w-auto min-w-[240px]">
            <div className="text-center">
              <span className="text-xs font-bold text-red-500 uppercase block mb-1">Siła bólu</span>
              <span className="text-4xl font-black text-red-600 leading-none">{survey.pain_level}<span className="text-xl text-red-400">/10</span></span>
            </div>
            <div className="w-px h-16 bg-slate-200"></div>
            <div className="text-center">
              <span className="text-xs font-bold text-blue-500 uppercase block mb-1">Rodzaj bólu</span>
              <span className="text-lg font-bold text-blue-900">{survey.pain_type || 'Nie podano'}</span>
            </div>
          </div>
        </div>

        {/* METRYCZKA I MAPA CIAŁA */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Metryczka */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm border-slate-200 h-full flex flex-col">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-4">
                <CardTitle className="text-lg text-slate-700">Metryczka</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6 flex-1 flex flex-col">
                <div>
                  <span className="text-xs text-slate-400 font-bold uppercase block mb-1">Wiek i Płeć</span>
                  <span className="text-lg font-medium text-slate-800 capitalize">{survey.age ? `${survey.age} lat` : 'Brak wieku'}, {survey.gender || 'Brak płci'}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-bold uppercase block mb-1">Tryb Pracy</span>
                  <span className="text-lg font-medium text-slate-800 capitalize">{survey.work_mode || 'Nie podano'}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-bold uppercase block mb-1">Aktywność Fizyczna</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-2xl font-black text-blue-600 leading-none">{survey.activity_level || '?'}</span>
                    <span className="text-sm font-medium text-slate-500">/ 5 w skali</span>
                  </div>
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-bold uppercase block mb-1">Numer Telefonu</span>
                  <span className="text-lg font-medium text-slate-800">{appointment.phone || 'Brak numeru'}</span>
                </div>

                {/* PRZYCISK DOKUMENTACJI PDF - Spychamy go na sam dół karty za pomocą mt-auto */}
                {survey.file_url && (
                  <div className="pt-4 mt-auto">
                    <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white py-7 rounded-xl shadow-md transition-transform hover:scale-[1.02]">
                      <a href={survey.file_url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                        <div className="text-left">
                          <span className="block text-xs opacity-80 uppercase font-bold tracking-wider">Dokumentacja</span>
                          <span className="block text-sm font-medium">Otwórz PDF</span>
                        </div>
                      </a>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          
        
          {/* Mapa Ciała z Niezawodnym Podświetlaniem */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm border-slate-200 h-full flex flex-col">
              <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-4">
                <CardTitle className="text-lg text-slate-700">Dokładna Mapa Bólu</CardTitle>
              </CardHeader>
              <CardContent className="pt-8 flex-1 flex flex-col justify-center">
                
                {/* Trik Seniora: Używamy grid-cols-2, co GWARANTUJE, że będą obok siebie. */}
                <div className="grid grid-cols-2 gap-4 md:gap-8 w-full justify-items-center">
                  
                  {/* PRZÓD */}
                  <div className="flex flex-col items-center w-full">
                    <span className="text-sm font-bold text-slate-400 mb-6 uppercase tracking-widest">Przód</span>
                    {/* Zmiana na w-full h-auto i max-w-[240px] sprawia, że rosną i są symetryczne */}
                    <svg viewBox="0 0 100 230" className="w-full max-w-[180px] md:max-w-[240px] h-auto drop-shadow-sm">
                      {frontZones.map((zone) => {
                        const isSelected = selectedParts.includes(zone.id);
                        return (
                          <g key={zone.id}>
                            {React.cloneElement(zone.shape as React.ReactElement, {
                              style: {
                                fill: isSelected ? '#ef4444' : '#f1f5f9',
                                stroke: isSelected ? '#b91c1c' : '#cbd5e1',
                                strokeWidth: isSelected ? 2 : 1.5,
                                transition: 'all 0.3s'
                              }
                            })}
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  {/* TYŁ */}
                  <div className="flex flex-col items-center w-full">
                    <span className="text-sm font-bold text-slate-400 mb-6 uppercase tracking-widest">Tył</span>
                    <svg viewBox="0 0 100 230" className="w-full max-w-[180px] md:max-w-[240px] h-auto drop-shadow-sm">
                      {backZones.map((zone) => {
                        const isSelected = selectedParts.includes(zone.id);
                        return (
                          <g key={zone.id}>
                            {React.cloneElement(zone.shape as React.ReactElement, {
                              style: {
                                fill: isSelected ? '#ef4444' : '#f1f5f9',
                                stroke: isSelected ? '#b91c1c' : '#cbd5e1',
                                strokeWidth: isSelected ? 2 : 1.5,
                                transition: 'all 0.3s'
                              }
                            })}
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                </div>

              </CardContent>
              
              {/* Pigułki z nazwami pod mapą - zepchnięte na sam dół (mt-auto) */}
              <div className="p-6 bg-slate-50 border-t border-slate-100 rounded-b-xl mt-auto">
                <span className="text-xs font-bold text-slate-400 uppercase mb-3 block tracking-wider">Wylistowane strefy zgłoszone przez pacjenta:</span>
                <div className="flex flex-wrap gap-2">
                  {selectedParts.length > 0 ? (
                    selectedParts.map((part) => (
                      <span key={part} className="bg-red-100 text-red-800 border border-red-200 text-sm px-3 py-1.5 rounded-lg font-semibold shadow-sm">
                        {part}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-slate-500 italic">Brak zaznaczonych stref na modelu.</span>
                  )}
                </div>
              </div>

            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}