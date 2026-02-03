import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Skills } from "./pages/Skills";
import { Tests } from "./pages/Tests";
import { Reports } from "./pages/Reports";
import { ModelStrategies } from "./pages/ModelStrategies";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Wrench, TestTube, BarChart3, Settings, LogOut, Menu, Languages } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

type View = "dashboard" | "skills" | "tests" | "strategies" | "reports";

function App() {
  const { t, i18n } = useTranslation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<View>("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView("dashboard");
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const NavContent = () => (
    <div className="flex flex-col h-full py-4 bg-bg-cream">
      <div className="px-3 py-2">
        <h2 className="mb-6 px-4 text-2xl tracking-tight font-pixel text-pokemon-red drop-shadow-[2px_2px_0_var(--pokemon-yellow)]">
          {t('app.title')}
        </h2>
        <div className="space-y-2">
          <Button 
            variant={currentView === "dashboard" ? "secondary" : "ghost"} 
            className="w-full justify-start text-sm"
            onClick={() => { setCurrentView("dashboard"); setIsMobileMenuOpen(false); }}
          >
            <LayoutDashboard className="mr-2 h-5 w-5" />
            {t('app.dashboard')}
          </Button>
          <Button 
            variant={currentView === "skills" ? "secondary" : "ghost"} 
            className="w-full justify-start text-sm"
            onClick={() => { setCurrentView("skills"); setIsMobileMenuOpen(false); }}
          >
            <Wrench className="mr-2 h-5 w-5" />
            {t('app.skills')}
          </Button>
          <Button 
            variant={currentView === "tests" ? "secondary" : "ghost"} 
            className="w-full justify-start text-sm"
            onClick={() => { setCurrentView("tests"); setIsMobileMenuOpen(false); }}
          >
            <TestTube className="mr-2 h-5 w-5" />
            {t('app.tests')}
          </Button>
          <Button 
            variant={currentView === "reports" ? "secondary" : "ghost"} 
            className="w-full justify-start text-sm"
            onClick={() => { setCurrentView("reports"); setIsMobileMenuOpen(false); }}
          >
            <BarChart3 className="mr-2 h-5 w-5" />
            {t('app.reports')}
          </Button>
          <Button 
            variant={currentView === "strategies" ? "secondary" : "ghost"} 
            className="w-full justify-start text-sm"
            onClick={() => { setCurrentView("strategies"); setIsMobileMenuOpen(false); }}
          >
            <Settings className="mr-2 h-5 w-5" />
            {t('app.strategies')}
          </Button>
        </div>
      </div>
      <div className="mt-auto px-3 space-y-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-start text-sm">
              <Languages className="mr-2 h-5 w-5" />
              {t('app.language')}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => changeLanguage('en')}>
              {t('app.english')}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => changeLanguage('zh')}>
              {t('app.chinese')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 text-sm" onClick={handleLogout}>
          <LogOut className="mr-2 h-5 w-5" />
          {t('app.logout')}
        </Button>
      </div>
    </div>
  );

  if (!isLoggedIn) {
    return (
      <div className="relative">
        <div className="absolute top-4 right-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Languages className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => changeLanguage('en')}>
                {t('app.english')}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => changeLanguage('zh')}>
                {t('app.chinese')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-bg-cream font-body">
      {/* Desktop Sidebar */}
      <div className="hidden border-r-4 border-border-dark bg-bg-cream md:block md:w-64">
        <NavContent />
      </div>

      {/* Mobile Header & Content */}
      <div className="flex flex-col flex-1">
        <header className="flex h-14 items-center gap-4 border-b-4 border-border-dark bg-bg-cream px-6 lg:h-[60px] md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
              <NavContent />
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1">
            <span className="font-semibold">{t('app.title')}</span>
          </div>
        </header>
        
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {currentView === "dashboard" && <Dashboard />}
          {currentView === "skills" && <Skills />}
          {currentView === "tests" && <Tests />}
          {currentView === "reports" && <Reports />}
          {currentView === "strategies" && <ModelStrategies />}
        </main>
      </div>
    </div>
  );
}

export default App;
