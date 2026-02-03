import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/use-toast";

export function ModelStrategies() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [keys, setKeys] = useState({ openai: "", anthropic: "" });
  const [custom, setCustom] = useState({
    customEnabled: false,
    customEndpoint: "",
    customModelName: ""
  });

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      const config = await api.config.get();
      setKeys(config.apiKeys);
      setCustom({
        customEnabled: config.customEnabled,
        customEndpoint: config.customEndpoint,
        customModelName: config.customModelName
      });
    } catch (error) {
      console.error("Failed to load config", error);
    }
  };

  const handleSaveKeys = async () => {
    try {
      await api.config.updateKeys(keys);
      toast({ title: t('strategies.apiKeys.save') + " success" });
    } catch (error) {
      toast({ title: "Failed to save keys", variant: "destructive" });
    }
  };

  const handleSaveCustom = async () => {
    try {
      await api.config.updateCustom(custom);
      toast({ title: "Custom model config saved" });
    } catch (error) {
      toast({ title: "Failed to save custom config", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold tracking-tight">{t('strategies.title')}</h2>
      
      <Tabs defaultValue="api-keys" className="space-y-4">
        <TabsList>
          <TabsTrigger value="api-keys">{t('strategies.apiKeysTab')}</TabsTrigger>
          <TabsTrigger value="custom">{t('strategies.customTab')}</TabsTrigger>
        </TabsList>
        <TabsContent value="api-keys">
          <Card>
            <CardHeader>
              <CardTitle>{t('strategies.apiKeys.title')}</CardTitle>
              <CardDescription>{t('strategies.apiKeys.description')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <Label htmlFor="openai">OpenAI API Key</Label>
                <Input 
                    id="openai" 
                    type="password" 
                    value={keys.openai}
                    onChange={(e) => setKeys({...keys, openai: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="anthropic">Anthropic API Key</Label>
                <Input 
                    id="anthropic" 
                    type="password" 
                    value={keys.anthropic}
                    onChange={(e) => setKeys({...keys, anthropic: e.target.value})}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSaveKeys}>{t('strategies.apiKeys.save')}</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="custom">
          <Card>
            <CardHeader>
              <CardTitle>{t('strategies.custom.title')}</CardTitle>
              <CardDescription>{t('strategies.custom.description')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                 <Switch 
                    id="enable-custom" 
                    checked={custom.customEnabled}
                    onCheckedChange={(checked) => setCustom({...custom, customEnabled: checked})}
                 />
                 <Label htmlFor="enable-custom">{t('strategies.custom.enable')}</Label>
              </div>
              <div className="space-y-1">
                <Label htmlFor="endpoint">{t('strategies.custom.endpoint')}</Label>
                <Input 
                    id="endpoint" 
                    placeholder="http://localhost:8000/v1/chat/completions" 
                    value={custom.customEndpoint}
                    onChange={(e) => setCustom({...custom, customEndpoint: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="model-name">{t('strategies.custom.modelName')}</Label>
                <Input 
                    id="model-name" 
                    placeholder="my-finetuned-model" 
                    value={custom.customModelName}
                    onChange={(e) => setCustom({...custom, customModelName: e.target.value})}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSaveCustom}>{t('strategies.custom.connect')}</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
