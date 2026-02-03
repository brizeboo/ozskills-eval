import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Box, CheckCircle, Clock } from "lucide-react";
import { api } from "@/lib/api";

export function Dashboard() {
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    totalSkills: 0,
    activeTests: 0,
    completedTests: 0,
    avgTime: "-"
  });
  const [status, setStatus] = useState({
    sandbox: "unknown",
    docker: "unknown",
    orchestrator: "unknown"
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsData = await api.dashboard.stats();
        setStats(statsData);
        const statusData = await api.dashboard.status();
        setStatus(statusData);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 5000); // Refresh every 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold tracking-tight">{t('dashboard.title')}</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('dashboard.totalSkills')}</CardTitle>
            <Box className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSkills}</div>
            <p className="text-xs text-muted-foreground">{t('dashboard.fromLastMonth')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('dashboard.activeTests')}</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeTests}</div>
            <p className="text-xs text-muted-foreground">{t('dashboard.runningNow')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('dashboard.completedTests')}</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completedTests}</div>
            <p className="text-xs text-muted-foreground">{t('dashboard.fromLastWeek')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('dashboard.avgExecutionTime')}</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgTime}</div>
            <p className="text-xs text-muted-foreground">{t('dashboard.fromLastWeekTime')}</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>{t('dashboard.recentActivity')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{t('dashboard.recentActivityDesc')}</p>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>{t('dashboard.systemStatus')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">{t('dashboard.sandboxEnv')}</span>
                <span className={`text-sm font-medium ${status.sandbox === 'active' ? 'text-green-500' : 'text-yellow-500'}`}>{status.sandbox}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">{t('dashboard.dockerService')}</span>
                <span className={`text-sm font-medium ${status.docker === 'running' ? 'text-green-500' : 'text-yellow-500'}`}>{status.docker}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">{t('dashboard.taskOrchestrator')}</span>
                <span className={`text-sm font-medium ${status.orchestrator === 'operational' ? 'text-green-500' : 'text-yellow-500'}`}>{status.orchestrator}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
