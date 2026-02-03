import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileCode, Upload, MoreHorizontal, Code, ArrowLeft, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { api } from "@/lib/api";
import { SkillEditor } from "@/components/skill-editor/SkillEditor";
import { useToast } from "@/components/ui/use-toast";

export function Skills() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [skills, setSkills] = useState<any[]>([]);
  const [editingSkill, setEditingSkill] = useState<any | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadDesc, setUploadDesc] = useState("");

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    try {
      const data = await api.skills.list();
      setSkills(data);
    } catch (error) {
      console.error("Failed to load skills", error);
    }
  };

  const handleUpload = async () => {
    if (!uploadFile) return;
    const formData = new FormData();
    formData.append('file', uploadFile);
    formData.append('description', uploadDesc);

    try {
      await api.skills.upload(formData);
      toast({ title: t('skills.uploadSuccess') });
      setUploadOpen(false);
      setUploadFile(null);
      setUploadDesc("");
      loadSkills();
    } catch (error) {
      toast({ title: "Upload failed", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(t('skills.deleteConfirm'))) return;
    try {
      await api.skills.delete(id);
      loadSkills();
    } catch (error) {
      console.error(error);
    }
  };

  if (editingSkill) {
    return (
      <div className="h-[calc(100vh-100px)] flex flex-col space-y-4">
        <div className="flex items-center space-x-2">
          <Button variant="ghost" onClick={() => setEditingSkill(null)}>
            <ArrowLeft className="h-4 w-4 mr-2" /> {t('skills.backToList')}
          </Button>
          <h2 className="text-xl font-bold">{editingSkill.name}</h2>
        </div>
        <SkillEditor skillId={editingSkill.id} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">{t('skills.title')}</h2>
        <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
          <DialogTrigger asChild>
            <Button><Upload className="mr-2 h-4 w-4" /> {t('skills.uploadButton')}</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{t('skills.uploadTitle')}</DialogTitle>
              <DialogDescription>
                {t('skills.uploadDesc')}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="skill-file">{t('skills.form.fileLabel')}</Label>
                <Input id="skill-file" type="file" onChange={(e) => setUploadFile(e.target.files?.[0] || null)} />
              </div>
              <div className="grid w-full gap-1.5">
                <Label htmlFor="description">{t('skills.form.descLabel')}</Label>
                <Textarea 
                  placeholder={t('skills.form.descPlaceholder')} 
                  id="description" 
                  value={uploadDesc}
                  onChange={(e) => setUploadDesc(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleUpload}>{t('skills.form.submit')}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('skills.installedTitle')}</CardTitle>
          <CardDescription>{t('skills.installedDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('skills.table.name')}</TableHead>
                <TableHead>{t('skills.table.version')}</TableHead>
                <TableHead>{t('skills.table.description')}</TableHead>
                <TableHead>{t('skills.table.uploaded')}</TableHead>
                <TableHead className="text-right">{t('skills.table.actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {skills.map((skill) => (
                <TableRow key={skill.id}>
                  <TableCell className="font-medium flex items-center">
                    <FileCode className="mr-2 h-4 w-4 text-blue-500" />
                    {skill.name}
                  </TableCell>
                  <TableCell>{skill.version}</TableCell>
                  <TableCell>{skill.description}</TableCell>
                  <TableCell>{skill.uploadedAt}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>{t('skills.table.actions')}</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => setEditingSkill(skill)}>
                          <Code className="mr-2 h-4 w-4" /> {t('skills.actions.onlineEdit')}
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(skill.id)}>
                          <Trash2 className="mr-2 h-4 w-4" /> {t('skills.actions.delete')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
