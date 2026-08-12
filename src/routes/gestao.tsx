import { createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import type { Session } from "@supabase/supabase-js";
import { LogOut, Mail, Pencil, Plus, Save, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { HighlightRow } from "@/lib/database.types";
import { categoriasCatalogo, loja, type CategoriaCatalogo } from "@/lib/site-data";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/gestao")({
  head: () => ({
    meta: [
      { title: "Gestão do catálogo — Sabores E Costumes" },
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "description",
        content: "Área privada de gestão dos destaques da Sabores E Costumes.",
      },
    ],
  }),
  component: Gestao,
});

type HighlightDraft = {
  id?: number;
  title: string;
  description: string;
  category_slug: CategoriaCatalogo["slug"];
  availability_label: string;
  is_published: boolean;
  sort_order: number;
};

const emptyDraft: HighlightDraft = {
  title: "",
  description: "",
  category_slug: "mercearia",
  availability_label: "Disponibilidade variável — confirme em loja.",
  is_published: false,
  sort_order: 50,
};

const adminEmailInicial = "afonsosantoscs@gmail.com";

function Gestao() {
  const queryClient = useQueryClient();
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [email, setEmail] = useState(adminEmailInicial);
  const [linkSent, setLinkSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [highlights, setHighlights] = useState<HighlightRow[]>([]);
  const [draft, setDraft] = useState<HighlightDraft>(emptyDraft);

  const refreshHighlights = useCallback(async () => {
    const { data, error } = await supabase
      .from("sabores_highlights")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("updated_at", { ascending: false });

    if (error) {
      toast.error("Não foi possível carregar os destaques.");
      return;
    }

    setHighlights(data);
  }, []);

  const loadAdminData = useCallback(
    async (userEmail: string) => {
      const { data: membership, error: membershipError } = await supabase
        .from("sabores_admins")
        .select("email")
        .eq("email", userEmail.toLowerCase())
        .maybeSingle();

      if (membershipError) {
        toast.error("Não foi possível verificar as permissões.");
        setIsAdmin(false);
        return;
      }

      if (!membership) {
        setIsAdmin(false);
        return;
      }

      setIsAdmin(true);
      await refreshHighlights();
    },
    [refreshHighlights],
  );

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthReady(true);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthReady(true);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) {
      setIsAdmin(null);
      setHighlights([]);
      return;
    }

    const userEmail = session.user.email;
    if (!userEmail) {
      setIsAdmin(false);
      return;
    }

    void loadAdminData(userEmail);
  }, [loadAdminData, session]);

  async function sendMagicLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);

    const redirectTo = `${window.location.origin}/gestao`;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: redirectTo },
    });

    setBusy(false);
    if (error) {
      toast.error("Não foi possível enviar a ligação de acesso.");
      return;
    }

    setLinkSent(true);
    toast.success("Ligação de acesso enviada.");
  }

  async function saveHighlight(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!session || !isAdmin) return;

    setBusy(true);
    const values = {
      title: draft.title.trim(),
      description: draft.description.trim(),
      category_slug: draft.category_slug,
      availability_label: draft.availability_label.trim(),
      is_published: draft.is_published,
      sort_order: draft.sort_order,
      updated_at: new Date().toISOString(),
    };

    const result = draft.id
      ? await supabase.from("sabores_highlights").update(values).eq("id", draft.id)
      : await supabase.from("sabores_highlights").insert({
          ...values,
          created_by: session.user.id,
        });

    setBusy(false);
    if (result.error) {
      toast.error("Não foi possível guardar o destaque.");
      return;
    }

    toast.success(draft.id ? "Destaque atualizado." : "Destaque criado.");
    setDraft(emptyDraft);
    await refreshHighlights();
    await queryClient.invalidateQueries({ queryKey: ["sabores-highlights"] });
  }

  async function deleteHighlight(id: number) {
    const { error } = await supabase.from("sabores_highlights").delete().eq("id", id);
    if (error) {
      toast.error("Não foi possível eliminar o destaque.");
      return;
    }

    if (draft.id === id) setDraft(emptyDraft);
    toast.success("Destaque eliminado.");
    await refreshHighlights();
    await queryClient.invalidateQueries({ queryKey: ["sabores-highlights"] });
  }

  function editHighlight(highlight: HighlightRow) {
    setDraft({
      id: highlight.id,
      title: highlight.title,
      description: highlight.description,
      category_slug: highlight.category_slug as CategoriaCatalogo["slug"],
      availability_label: highlight.availability_label,
      is_published: highlight.is_published,
      sort_order: highlight.sort_order,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!authReady) {
    return (
      <div className="mx-auto min-h-[55svh] max-w-[1180px] px-5 py-16 sm:px-8">
        <p className="text-muted-foreground">A preparar a área de gestão…</p>
      </div>
    );
  }

  if (!session) {
    return (
      <section className="mx-auto grid min-h-[65svh] max-w-[1180px] place-items-center px-5 py-16 sm:px-8">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>
              <h1 className="font-display text-4xl font-normal text-primary">Gestão do catálogo</h1>
            </CardTitle>
            <CardDescription>
              Introduza o email autorizado. Enviaremos uma ligação segura para entrar, sem
              palavra-passe.
            </CardDescription>
          </CardHeader>
          <form onSubmit={sendMagicLink}>
            <CardContent className="flex flex-col gap-2">
              <Label htmlFor="gestao-email">Email</Label>
              <Input
                id="gestao-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                disabled={busy || linkSent}
              />
              {linkSent && (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Consulte a caixa de entrada e abra a ligação neste browser.
                </p>
              )}
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={busy || linkSent} className="w-full">
                <Mail data-icon="inline-start" />
                {busy ? "A enviar…" : linkSent ? "Ligação enviada" : "Enviar ligação de acesso"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </section>
    );
  }

  if (isAdmin === null) {
    return (
      <div className="mx-auto min-h-[55svh] max-w-[1180px] px-5 py-16 sm:px-8">
        <p className="text-muted-foreground">A verificar permissões…</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <section className="mx-auto min-h-[60svh] max-w-2xl px-5 py-16 sm:px-8">
        <Card>
          <CardHeader>
            <CardTitle>Conta ainda não autorizada</CardTitle>
            <CardDescription>
              O acesso foi confirmado, mas este email ainda não pertence aos gestores da loja.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Conta: {session.user.email}</p>
          </CardContent>
          <CardFooter>
            <Button variant="outline" onClick={() => void supabase.auth.signOut()}>
              <LogOut data-icon="inline-start" />
              Terminar sessão
            </Button>
          </CardFooter>
        </Card>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <h1 className="font-display text-5xl leading-tight text-primary sm:text-6xl">
            Gestão do catálogo
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Atualize os destaques semanais e as mensagens de disponibilidade apresentadas no site.
          </p>
        </div>
        <Button variant="outline" onClick={() => void supabase.auth.signOut()}>
          <LogOut data-icon="inline-start" />
          Sair
        </Button>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <Card className="lg:sticky lg:top-28">
          <CardHeader>
            <CardTitle>{draft.id ? "Editar destaque" : "Novo destaque"}</CardTitle>
            <CardDescription>
              A publicação controla se o conteúdo fica imediatamente visível aos visitantes.
            </CardDescription>
          </CardHeader>
          <form onSubmit={saveHighlight}>
            <CardContent className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="highlight-title">Título</Label>
                <Input
                  id="highlight-title"
                  value={draft.title}
                  onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                  minLength={2}
                  maxLength={80}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="highlight-description">Descrição</Label>
                <Textarea
                  id="highlight-description"
                  value={draft.description}
                  onChange={(event) => setDraft({ ...draft, description: event.target.value })}
                  minLength={2}
                  maxLength={220}
                  rows={4}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="highlight-category">Categoria</Label>
                <Select
                  value={draft.category_slug}
                  onValueChange={(value) =>
                    setDraft({ ...draft, category_slug: value as CategoriaCatalogo["slug"] })
                  }
                >
                  <SelectTrigger id="highlight-category">
                    <SelectValue placeholder="Selecionar categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {categoriasCatalogo.map((categoria) => (
                        <SelectItem key={categoria.slug} value={categoria.slug}>
                          {categoria.nome}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="highlight-availability">Mensagem de disponibilidade</Label>
                <Input
                  id="highlight-availability"
                  value={draft.availability_label}
                  onChange={(event) =>
                    setDraft({ ...draft, availability_label: event.target.value })
                  }
                  minLength={2}
                  maxLength={120}
                  required
                />
              </div>

              <div className="grid grid-cols-[1fr_110px] gap-4">
                <div className="flex items-center justify-between gap-4 rounded-lg border border-border px-3 py-2">
                  <Label htmlFor="highlight-published">Publicado</Label>
                  <Switch
                    id="highlight-published"
                    checked={draft.is_published}
                    onCheckedChange={(checked) => setDraft({ ...draft, is_published: checked })}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="highlight-order">Ordem</Label>
                  <Input
                    id="highlight-order"
                    type="number"
                    min={0}
                    max={100}
                    value={draft.sort_order}
                    onChange={(event) =>
                      setDraft({ ...draft, sort_order: Number(event.target.value) })
                    }
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-3">
              <Button type="submit" disabled={busy}>
                <Save data-icon="inline-start" />
                {busy ? "A guardar…" : "Guardar destaque"}
              </Button>
              {draft.id && (
                <Button type="button" variant="outline" onClick={() => setDraft(emptyDraft)}>
                  <Plus data-icon="inline-start" />
                  Novo
                </Button>
              )}
            </CardFooter>
          </form>
        </Card>

        <div className="flex flex-col gap-4">
          {highlights.map((highlight) => {
            const categoria = categoriasCatalogo.find(
              (item) => item.slug === highlight.category_slug,
            );

            return (
              <Card key={highlight.id}>
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-leaf">
                        {categoria?.nome ?? highlight.category_slug}
                      </p>
                      <CardTitle className="mt-2">{highlight.title}</CardTitle>
                    </div>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
                      {highlight.is_published ? "Publicado" : "Rascunho"}
                    </span>
                  </div>
                  <CardDescription>{highlight.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{highlight.availability_label}</p>
                </CardContent>
                <CardFooter className="flex flex-wrap gap-3">
                  <Button variant="outline" size="sm" onClick={() => editHighlight(highlight)}>
                    <Pencil data-icon="inline-start" />
                    Editar
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Trash2 data-icon="inline-start" />
                        Eliminar
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Eliminar este destaque?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Esta ação remove o conteúdo da gestão e do site público.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction onClick={() => void deleteHighlight(highlight.id)}>
                          Eliminar
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </CardFooter>
              </Card>
            );
          })}

          {highlights.length === 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Ainda não existem destaques</CardTitle>
                <CardDescription>Use o formulário para criar o primeiro.</CardDescription>
              </CardHeader>
            </Card>
          )}
        </div>
      </div>

      <p className="mt-8 text-xs text-muted-foreground">
        Área privada de {loja.nome}. As alterações publicadas aparecem automaticamente na homepage e
        no catálogo.
      </p>
    </section>
  );
}
