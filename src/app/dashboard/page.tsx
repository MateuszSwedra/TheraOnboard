"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { DashboardNav } from "@/components/DashboardNav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import Link from "next/link"; // DODANE: Import komponentu Link

export default function DashboardPage() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [newPatient, setNewPatient] = useState({ firstName: "", lastName: "", phone: "", date: "" });

  const fetchAppointments = async () => {
    const { data } = await supabase.from("appointments").select("*, survey:surveys(*)").order("created_at", { ascending: false });
    if (data) setAppointments(data);
  };

  useEffect(() => { fetchAppointments(); }, []);

  const handleAddPatient = async () => {
    const { data, error } = await supabase.from("appointments").insert([{
      first_name: newPatient.firstName,
      last_name: newPatient.lastName,
      phone: newPatient.phone,
      visit_date: newPatient.date
    }]).select();

    if (!error) {
      setIsModalOpen(false);
      setNewPatient({ firstName: "", lastName: "", phone: "", date: "" });
      fetchAppointments();
      const link = `${window.location.origin}/survey?id=${data[0].id}`;
      alert(`Pacjent dodany! Link do ankiety: ${link}`);
    }
  };

  // DODANE: Funkcja usuwania pacjenta
  const handleDeletePatient = async (id: string) => {
    // Trik Seniora: Zawsze pytaj użytkownika przed usunięciem danych!
    const isConfirmed = window.confirm("Czy na pewno chcesz usunąć tę wizytę i pacjenta?");
    
    if (isConfirmed) {
      const { error } = await supabase
        .from("appointments")
        .delete()
        .eq("id", id);

      if (error) {
        console.error("Błąd usuwania:", error);
        alert("Wystąpił błąd podczas usuwania pacjenta.");
      } else {
        // Po udanym usunięciu, pobieramy świeżą listę z bazy
        fetchAppointments();
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardNav />
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Twoi Pacjenci</h1>
            <p className="text-slate-500 mt-1">Zarządzaj wizytami i ankietami.</p>
          </div>

          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm"> + Dodaj Pacjenta</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader><DialogTitle className="text-xl">Nowa wizyta</DialogTitle></DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Imię</Label>
                    <Input value={newPatient.firstName} onChange={e => setNewPatient({...newPatient, firstName: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Nazwisko</Label>
                    <Input value={newPatient.lastName} onChange={e => setNewPatient({...newPatient, lastName: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Telefon</Label>
                  <Input type="tel" placeholder="np. 123 456 789" value={newPatient.phone} onChange={e => setNewPatient({...newPatient, phone: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Data wizyty</Label>
                  <Input type="date" value={newPatient.date} onChange={e => setNewPatient({...newPatient, date: e.target.value})} />
                </div>
                <Button onClick={handleAddPatient} className="w-full bg-blue-600 hover:bg-blue-700 mt-2">Generuj Link i Dodaj</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4">
          {appointments.length === 0 ? (
             <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 shadow-sm">
               <p className="text-slate-400">Brak umówionych wizyt. Kliknij "Dodaj Pacjenta", aby zacząć.</p>
             </div>
          ) : (
            appointments.map(app => (
              <Card key={app.id} className="flex flex-col sm:flex-row items-start sm:items-center p-5 justify-between gap-4 shadow-sm hover:shadow-md transition-all">
                <div>
                  <p className="font-bold text-lg text-slate-800">{app.first_name} {app.last_name}</p>
                  <p className="text-sm text-slate-500 mt-1">
                    Wizyta: <span className="font-medium text-slate-700">{app.visit_date || 'Brak daty'}</span> | Tel: {app.phone || 'Brak'}
                  </p>
                </div>
                
                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                  {/* Przycisk akcji (Kopiuj link lub Zobacz ankietę) */}
                  {app.survey ? (
                    // Używamy asChild, aby Button działał jako Link (przekierowanie w Next.js)
                    <Button asChild variant="outline" className="text-green-700 border-green-300 bg-green-50 hover:bg-green-100 hover:text-green-800 transition-colors">
                      <Link href={`/dashboard/patient/${app.id}`}>Zobacz Ankietę</Link>
                    </Button>
                  ) : (
                    <div className="flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100">
                      <span className="text-xs text-amber-700 font-semibold whitespace-nowrap">Oczekuje na wynik</span>
                      <Button variant="ghost" size="sm" className="h-7 text-amber-700 hover:bg-amber-100 hover:text-amber-900" onClick={() => navigator.clipboard.writeText(`${window.location.origin}/survey?id=${app.id}`)}>
                        Kopiuj Link
                      </Button>
                    </div>
                  )}

                  {/* Przycisk Usuwania (Ikona Kosza) */}
                  <Button 
                    variant="ghost" 
                    className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-2 h-auto" 
                    onClick={() => handleDeletePatient(app.id)} 
                    title="Usuń pacjenta"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>
                    </svg>
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>
        
      </div>
    </div>
  );
}