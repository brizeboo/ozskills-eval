import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { api } from "@/lib/api";

export function Reports() {
  const { t } = useTranslation();
  const [metrics, setMetrics] = useState<any>({
    avgTokenUsage: 0,
    successRate: 0,
    speedScore: 0,
    stability: 0
  });

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const data = await api.reports.aggregate();
      setMetrics(data);
    } catch (error) {
      console.error("Failed to load reports", error);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold tracking-tight">{t('reports.title')}</h2>
      
      <Tabs defaultValue="metrics" className="space-y-4">
        <TabsList>
          <TabsTrigger value="metrics">{t('reports.metricsTab')}</TabsTrigger>
          <TabsTrigger value="details">{t('reports.detailsTab')}</TabsTrigger>
        </TabsList>
        <TabsContent value="metrics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('reports.metrics.avgTokenUsage')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metrics.avgTokenUsage.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">{t('reports.metrics.tokensPerTask')}</p>
                <Progress value={33} className="mt-2" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('reports.metrics.successRate')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metrics.successRate}%</div>
                <p className="text-xs text-muted-foreground">{t('reports.metrics.resultExpectation')}</p>
                <Progress value={metrics.successRate} className="mt-2" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('reports.metrics.speedScore')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metrics.speedScore}/100</div>
                <p className="text-xs text-muted-foreground">{t('reports.metrics.executionVelocity')}</p>
                <Progress value={metrics.speedScore} className="mt-2" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('reports.metrics.stability')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metrics.stability}%</div>
                <p className="text-xs text-muted-foreground">{t('reports.metrics.reuseConsistency')}</p>
                <Progress value={metrics.stability} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>{t('reports.analysis.title')}</CardTitle>
                <CardDescription>{t('reports.analysis.description')}</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <div className="space-y-4 p-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <span className="text-sm font-medium">{t('reports.analysis.dimensions.tokenUsage')}</span>
                    <Progress value={45} className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <span className="text-sm font-medium">{t('reports.analysis.dimensions.demandUnderstanding')}</span>
                    <Progress value={82} className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <span className="text-sm font-medium">{t('reports.analysis.dimensions.resultExpectation')}</span>
                    <Progress value={78} className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <span className="text-sm font-medium">{t('reports.analysis.dimensions.executionSpeed')}</span>
                    <Progress value={90} className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <span className="text-sm font-medium">{t('reports.analysis.dimensions.reuseStability')}</span>
                    <Progress value={95} className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <span className="text-sm font-medium">{t('reports.analysis.dimensions.modelAdaptability')}</span>
                    <Progress value={60} className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <span className="text-sm font-medium">{t('reports.analysis.dimensions.cliAdaptability')}</span>
                    <Progress value={70} className="col-span-3" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>{t('reports.comparison.title')}</CardTitle>
                <CardDescription>{t('reports.comparison.description')}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                   <div className="flex items-center justify-between">
                     <span className="font-medium">GPT-4 Turbo</span>
                     <span className="text-green-600 font-bold">92%</span>
                   </div>
                   <div className="flex items-center justify-between">
                     <span className="font-medium">Claude 3 Opus</span>
                     <span className="text-blue-600 font-bold">94%</span>
                   </div>
                   <div className="flex items-center justify-between">
                     <span className="font-medium">Llama 3 Local</span>
                     <span className="text-orange-600 font-bold">78%</span>
                   </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
