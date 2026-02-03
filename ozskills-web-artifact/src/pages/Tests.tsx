import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/use-toast";

export function Tests() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [tests, setTests] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    modelStrategy: "",
    prompt: "",
    cliTool: "",
    controlGroup: "experiment",
    expectedResult: ""
  });

  useEffect(() => {
    loadTests();
    const interval = setInterval(loadTests, 5000); // Poll for updates
    return () => clearInterval(interval);
  }, []);

  const loadTests = async () => {
    try {
      const data = await api.tests.list();
      setTests(data);
    } catch (error) {
      console.error("Failed to load tests", error);
    }
  };

  const handleSubmit = async () => {
    try {
      await api.tests.create(formData);
      toast({ title: t('tests.createSuccess') });
      setOpen(false);
      loadTests();
    } catch (error) {
      toast({ title: "Failed to create test", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">{t('tests.title')}</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" /> {t('tests.newTestButton')}</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>{t('tests.createTitle')}</DialogTitle>
              <DialogDescription>
                {t('tests.createDesc')}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="test-name">{t('tests.form.testName')}</Label>
                  <Input 
                    id="test-name" 
                    placeholder={t('tests.form.testNamePlaceholder')} 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="model-strategy">{t('tests.form.modelStrategy')}</Label>
                  <Select onValueChange={(val) => setFormData({...formData, modelStrategy: val})}>
                    <SelectTrigger id="model-strategy">
                      <SelectValue placeholder={t('tests.form.selectModel')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpt4">GPT-4 Turbo</SelectItem>
                      <SelectItem value="claude3">Claude 3 Opus</SelectItem>
                      <SelectItem value="local">Local Llama 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prompt">{t('tests.form.prompt')}</Label>
                <Textarea 
                    id="prompt" 
                    placeholder={t('tests.form.promptPlaceholder')} 
                    value={formData.prompt}
                    onChange={(e) => setFormData({...formData, prompt: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="cli-tool">{t('tests.form.cliTool')}</Label>
                  <Select onValueChange={(val) => setFormData({...formData, cliTool: val})}>
                    <SelectTrigger id="cli-tool">
                      <SelectValue placeholder={t('tests.form.selectTool')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="curl">curl</SelectItem>
                      <SelectItem value="jq">jq</SelectItem>
                      <SelectItem value="git">git</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="group">{t('tests.form.controlGroup')}</Label>
                  <Select defaultValue="experiment" onValueChange={(val) => setFormData({...formData, controlGroup: val})}>
                    <SelectTrigger id="group">
                      <SelectValue placeholder={t('tests.form.selectGroup')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="control">{t('tests.form.groups.control')}</SelectItem>
                      <SelectItem value="experiment">{t('tests.form.groups.experiment')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="expected">{t('tests.form.expected')}</Label>
                <Textarea 
                    id="expected" 
                    placeholder={t('tests.form.expectedPlaceholder')} 
                    value={formData.expectedResult}
                    onChange={(e) => setFormData({...formData, expectedResult: e.target.value})}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleSubmit}>{t('tests.form.submit')}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('tests.recentTitle')}</CardTitle>
          <CardDescription>{t('tests.recentDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('tests.table.id')}</TableHead>
                <TableHead>{t('tests.table.name')}</TableHead>
                <TableHead>{t('tests.table.model')}</TableHead>
                <TableHead>{t('tests.table.status')}</TableHead>
                <TableHead>{t('tests.table.result')}</TableHead>
                <TableHead>{t('tests.table.duration')}</TableHead>
                <TableHead className="text-right">{t('tests.table.actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tests.map((test) => (
                <TableRow key={test.id}>
                  <TableCell className="font-medium">{test.id}</TableCell>
                  <TableCell>{test.name}</TableCell>
                  <TableCell>{test.model}</TableCell>
                  <TableCell>
                    <Badge variant={test.status === "Running" ? "secondary" : "outline"}>
                      {test.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={test.result === "Pass" ? "default" : test.result === "Error" ? "destructive" : "secondary"}>
                      {test.result}
                    </Badge>
                  </TableCell>
                  <TableCell>{test.duration}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="ghost">{t('tests.actions.viewReport')}</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
