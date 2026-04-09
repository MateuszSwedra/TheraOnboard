import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle, Image as ImageIcon } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex-1">
        <section className="w-full py-16 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 mx-auto">
            
            {/* Zmiana na Grid: 1 kolumna na mobile, 2 kolumny na desktopie */}
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
              
              {/* Lewa kolumna: Tekst i przyciski */}
              <div className="flex flex-col space-y-6 text-center lg:text-left">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl xl:text-6xl">
                  Skończ z papierowym wywiadem w poczekalni. <br className="hidden lg:block" />
                  <span className="text-blue-600">Poznaj pacjenta, zanim wejdzie.</span>
                </h1>
                <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl mx-auto lg:mx-0">
                  Zautomatyzuj zbieranie anamnezy. Wyślij pacjentowi bezpieczny link SMS-em i otrzymaj gotowy raport z zaznaczonymi punktami bólu. Oszczędź do 15 minut na każdej pierwszej wizycie.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4">
                  <Button size="lg" className="h-12 px-8 text-base shadow-md hover:shadow-lg transition-shadow">
                    Rozpocznij za darmo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="lg" className="h-12 px-8 text-base">
                    <PlayCircle className="mr-2 h-5 w-5 text-muted-foreground" />
                    Zobacz jak to działa
                  </Button>
                </div>
              </div>

              {/* Prawa kolumna: Miejsce na wizualizację (Mockup) */}
              <div className="mx-auto w-full max-w-[500px] lg:max-w-none">
                {/* Zaślepka w stylu "drogo" */}
                <div className="aspect-square lg:aspect-[4/3] overflow-hidden rounded-3xl bg-slate-50 border border-slate-200 shadow-2xl flex items-center justify-center relative">
                  {/* Delikatny gradient w tle zaślepki */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/40 to-slate-50/10"></div>
                  
                  {/* Zawartość zaślepki */}
                  <div className="relative z-10 flex flex-col items-center p-6 text-center">
                    <div className="p-4 bg-white rounded-full shadow-sm mb-4">
                      <ImageIcon className="h-8 w-8 text-blue-500" />
                    </div>
                    <p className="text-sm font-semibold text-slate-700 mb-1">Miejsce na trójwymiarowy mockup</p>
                    <p className="text-xs text-slate-500 max-w-[250px]">
                      Tutaj wstawimy grafikę telefonu z mapą bólu oraz zamazanym panelem terapeuty w tle.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>
    </div>
  );
}