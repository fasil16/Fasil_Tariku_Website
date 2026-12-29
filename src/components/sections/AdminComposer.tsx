"use client";

import type { Session } from "@supabase/supabase-js";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Pencil,
  Pin,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  DISPATCH_CATEGORIES,
  getTrajectoryLinkOptions,
  isValidExternalUrl,
  validateImageFile,
  type Dispatch,
  type DispatchCategory,
} from "@/lib/dispatches";
import {
  DISPATCH_BUCKET,
  getSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase";
import { cn } from "@/lib/client-utils";
import DispatchCard from "@/components/ui/DispatchCard";

interface DraftForm {
  id: string | null;
  title: string;
  category: DispatchCategory;
  body: string;
  image_url: string | null;
  image_path: string | null;
  link_url: string;
  link_label: string;
  project_id: string;
  pinned: boolean;
  published: boolean;
}

const EMPTY_FORM: DraftForm = {
  id: null,
  title: "",
  category: "SiT Lab",
  body: "",
  image_url: null,
  image_path: null,
  link_url: "",
  link_label: "",
  project_id: "",
  pinned: false,
  published: true,
};

/**
 * Password-protected browser composer for creating, editing, pinning, uploading photos to,
 * and deleting Lab Dispatches via Supabase Auth + Postgres + Storage RLS.
 */
export default function AdminComposer() {
  const configured = isSupabaseConfigured();
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);
  const projectOptions = useMemo(() => getTrajectoryLinkOptions(), []);

  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(configured);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [items, setItems] = useState<Dispatch[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [form, setForm] = useState<DraftForm>(EMPTY_FORM);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadDispatches = useCallback(async () => {
    if (!supabase) return;
    setLoadingList(true);
    const { data, error } = await supabase
      .from("dispatches")
      .select("*")
      .order("pinned", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) {
      setStatusMsg({ kind: "err", text: error.message });
    } else {
      setItems((data ?? []) as Dispatch[]);
    }
    setLoadingList(false);
  }, [supabase]);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setAuthLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_ev, next) => {
      setSession(next);
      if (!next) setItems([]);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [supabase]);

  useEffect(() => {
    if (!supabase || !session) return;
    let active = true;
    supabase
      .from("dispatches")
      .select("*")
      .order("pinned", { ascending: false })
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setStatusMsg({ kind: "err", text: error.message });
        } else {
          setItems((data ?? []) as Dispatch[]);
        }
      });
    return () => {
      active = false;
    };
  }, [supabase, session]);

  useEffect(() => {
    return () => {
      if (localPreviewUrl) URL.revokeObjectURL(localPreviewUrl);
    };
  }, [localPreviewUrl]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError(null);
    setSigningIn(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setSigningIn(false);
    if (error) {
      setAuthError(error.message);
    } else {
      setPassword("");
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setItems([]);
    setForm(EMPTY_FORM);
    setPendingFile(null);
    if (localPreviewUrl) {
      URL.revokeObjectURL(localPreviewUrl);
      setLocalPreviewUrl(null);
    }
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setPendingFile(null);
    if (localPreviewUrl) {
      URL.revokeObjectURL(localPreviewUrl);
      setLocalPreviewUrl(null);
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const startEdit = (item: Dispatch) => {
    setStatusMsg(null);
    setPendingFile(null);
    if (localPreviewUrl) {
      URL.revokeObjectURL(localPreviewUrl);
      setLocalPreviewUrl(null);
    }
    setForm({
      id: item.id,
      title: item.title,
      category: item.category,
      body: item.body,
      image_url: item.image_url,
      image_path: item.image_path,
      link_url: item.link_url ?? "",
      link_label: item.link_label ?? "",
      project_id: item.project_id ?? "",
      pinned: item.pinned,
      published: item.published,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePickFile = (file: File | null) => {
    setStatusMsg(null);
    if (!file) return;
    const err = validateImageFile(file);
    if (err) {
      setStatusMsg({ kind: "err", text: err });
      return;
    }
    if (localPreviewUrl) URL.revokeObjectURL(localPreviewUrl);
    setPendingFile(file);
    setLocalPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    setPendingFile(null);
    if (localPreviewUrl) {
      URL.revokeObjectURL(localPreviewUrl);
      setLocalPreviewUrl(null);
    }
    setForm((prev) => ({ ...prev, image_url: null, image_path: null }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setStatusMsg(null);

    const title = form.title.trim();
    const body = form.body.trim();
    if (title.length < 3) {
      setStatusMsg({ kind: "err", text: "Title must be at least 3 characters." });
      return;
    }
    if (!body) {
      setStatusMsg({ kind: "err", text: "Update body text is required." });
      return;
    }
    if (!isValidExternalUrl(form.link_url)) {
      setStatusMsg({
        kind: "err",
        text: "Link URL must start with https:// or http://",
      });
      return;
    }

    setSaving(true);
    try {
      let imageUrl = form.image_url;
      let imagePath = form.image_path;

      // Upload newly selected image to Supabase Storage bucket
      if (pendingFile) {
        const ext = pendingFile.name.split(".").pop()?.toLowerCase() || "jpg";
        const newPath = `dispatches/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const { error: uploadErr } = await supabase.storage
          .from(DISPATCH_BUCKET)
          .upload(newPath, pendingFile, {
            contentType: pendingFile.type,
            upsert: false,
          });
        if (uploadErr) throw uploadErr;

        const { data: pub } = supabase.storage.from(DISPATCH_BUCKET).getPublicUrl(newPath);
        imageUrl = pub.publicUrl;
        imagePath = newPath;
      }

      const payload = {
        title,
        category: form.category,
        body,
        image_url: imageUrl,
        image_path: imagePath,
        link_url: form.link_url.trim() || null,
        link_label: form.link_label.trim() || null,
        project_id: form.project_id || null,
        pinned: form.pinned,
        published: form.published,
      };

      if (form.id) {
        const { error } = await supabase.from("dispatches").update(payload).eq("id", form.id);
        if (error) throw error;
        setStatusMsg({ kind: "ok", text: "Dispatch updated." });
      } else {
        const { error } = await supabase.from("dispatches").insert(payload);
        if (error) throw error;
        setStatusMsg({
          kind: "ok",
          text: form.published ? "Dispatch published live." : "Draft saved.",
        });
      }

      resetForm();
      await loadDispatches();
    } catch (err) {
      setStatusMsg({
        kind: "err",
        text: err instanceof Error ? err.message : "Could not save dispatch.",
      });
    } finally {
      setSaving(false);
    }
  };

  const toggleFlag = async (item: Dispatch, field: "pinned" | "published") => {
    if (!supabase) return;
    setStatusMsg(null);
    const { error } = await supabase
      .from("dispatches")
      .update({ [field]: !item[field] })
      .eq("id", item.id);
    if (error) {
      setStatusMsg({ kind: "err", text: error.message });
    } else {
      await loadDispatches();
    }
  };

  const handleDelete = async (item: Dispatch) => {
    if (!supabase) return;
    const confirmed = window.confirm(`Delete "${item.title}" permanently?`);
    if (!confirmed) return;

    setStatusMsg(null);
    const { error } = await supabase.from("dispatches").delete().eq("id", item.id);
    if (error) {
      setStatusMsg({ kind: "err", text: error.message });
      return;
    }
    if (item.image_path) {
      await supabase.storage.from(DISPATCH_BUCKET).remove([item.image_path]);
    }
    if (form.id === item.id) resetForm();
    setStatusMsg({ kind: "ok", text: "Dispatch deleted." });
    await loadDispatches();
  };

  const previewDispatch: Dispatch = {
    id: form.id ?? "preview",
    title: form.title.trim() || "Your update headline will appear here",
    category: form.category,
    body:
      form.body.trim() ||
      "Write project news, SiT lab milestones, workshop notes, awards, or announcements to share with your audience.",
    image_url: localPreviewUrl ?? form.image_url,
    image_path: form.image_path,
    link_url: form.link_url.trim() || null,
    link_label: form.link_label.trim() || null,
    project_id: form.project_id || null,
    pinned: form.pinned,
    published: form.published,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  // Unconfigured private /admin setup checklist
  if (!configured) {
    return (
      <main className="min-h-screen bg-obsidian px-5 py-14 text-snow sm:px-8">
        <div className="mx-auto max-w-2xl rounded-3xl border border-line-dark bg-elevated p-8 sm:p-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-mist transition-colors hover:text-teal-bright"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <p className="micro mt-8 text-amber">Setup Required</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-snow">
            Connect Supabase to activate your Admin Composer
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            Your public site continues running smoothly with built-in starter updates. Once you
            complete these three quick steps, this page becomes your password-protected composer.
          </p>

          <ol className="mt-6 space-y-4 rounded-2xl border border-line-dark bg-obsidian p-6 text-sm text-snow/85">
            <li>
              <strong className="font-mono text-xs text-teal-bright">1.</strong> Create a free
              project on Supabase and run{" "}
              <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs">
                supabase/schema.sql
              </code>{" "}
              in the SQL Editor.
            </li>
            <li>
              <strong className="font-mono text-xs text-teal-bright">2.</strong> Under{" "}
              <strong>Authentication → Users</strong>, add your admin account (matching the email
              in <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs">public.admin_emails</code>).
            </li>
            <li>
              <strong className="font-mono text-xs text-teal-bright">3.</strong> Add{" "}
              <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs">
                NEXT_PUBLIC_SUPABASE_URL
              </code>{" "}
              and{" "}
              <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs">
                NEXT_PUBLIC_SUPABASE_ANON_KEY
              </code>{" "}
              to <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs">.env.local</code>{" "}
              (and your hosting dashboard), then restart/redeploy.
            </li>
          </ol>
        </div>
      </main>
    );
  }

  if (authLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-obsidian text-snow">
        <Loader2 className="h-6 w-6 animate-spin text-teal-bright" />
      </main>
    );
  }

  // Login gate
  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-obsidian px-5 py-12 text-snow">
        <div className="w-full max-w-md rounded-3xl border border-line-dark bg-elevated p-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-teal-bright/30 bg-teal-bright/10 text-teal-bright">
              <Lock className="h-4 w-4" />
            </span>
            <Link
              href="/"
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-mist transition-colors hover:text-snow"
            >
              ← Portfolio
            </Link>
          </div>

          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-snow">
            Admin Dispatch Composer
          </h1>
          <p className="mt-1.5 text-sm text-mist">
            Sign in with your Supabase admin account to publish updates.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="micro text-mist" htmlFor="admin-email">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="mt-1.5 w-full rounded-xl border border-line-dark bg-obsidian px-4 py-3 text-sm text-snow focus:border-teal-bright focus:outline-none"
              />
            </div>

            <div>
              <label className="micro text-mist" htmlFor="admin-password">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="mt-1.5 w-full rounded-xl border border-line-dark bg-obsidian px-4 py-3 text-sm text-snow focus:border-teal-bright focus:outline-none"
              />
            </div>

            {authError && (
              <p role="alert" className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-obsidian transition-colors hover:bg-teal-bright disabled:opacity-60"
            >
              {signingIn && <Loader2 className="h-4 w-4 animate-spin" />}
              Sign In
            </button>
          </form>
        </div>
      </main>
    );
  }

  // Authenticated Composer Dashboard
  return (
    <main className="min-h-screen bg-paper px-5 py-8 text-ink sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        {/* Top bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Portfolio
            </Link>
            <span className="h-4 w-px bg-hairline" aria-hidden />
            <Link
              href="/updates"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal hover:underline"
            >
              Public Feed ↗
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[11px] text-muted sm:inline">
              {session.user.email}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-card px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </header>

        <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-12">
          {/* Composer Form */}
          <section className="xl:col-span-7">
            <div className="rounded-3xl border border-hairline bg-card p-6 shadow-xs sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="micro text-teal">
                    {form.id ? "Editing Dispatch" : "New Dispatch"}
                  </p>
                  <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
                    {form.id ? "Update Published Entry" : "Post Project News or Update"}
                  </h1>
                </div>
                {form.id && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted hover:border-ink hover:text-ink"
                  >
                    <Plus className="h-3.5 w-3.5" /> New
                  </button>
                )}
              </div>

              <form onSubmit={handleSave} className="mt-6 space-y-5">
                <div>
                  <label className="micro text-muted" htmlFor="dispatch-title">
                    Headline *
                  </label>
                  <input
                    id="dispatch-title"
                    type="text"
                    required
                    maxLength={140}
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g., Completed bench testing on SiT prototype v2"
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-paper px-4 py-3 text-sm text-ink focus:border-teal focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="micro text-muted" htmlFor="dispatch-category">
                      Category
                    </label>
                    <select
                      id="dispatch-category"
                      value={form.category}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          category: e.target.value as DispatchCategory,
                        }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-paper px-4 py-3 text-sm text-ink focus:border-teal focus:bg-white focus:outline-none"
                    >
                      {DISPATCH_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="micro text-muted" htmlFor="dispatch-project">
                      Linked Project (Optional)
                    </label>
                    <select
                      id="dispatch-project"
                      value={form.project_id}
                      onChange={(e) => setForm((p) => ({ ...p, project_id: e.target.value }))}
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-paper px-4 py-3 text-sm text-ink focus:border-teal focus:bg-white focus:outline-none"
                    >
                      <option value="">None</option>
                      {projectOptions.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          [{opt.stage}] {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="micro text-muted" htmlFor="dispatch-body">
                    Update Details *
                  </label>
                  <textarea
                    id="dispatch-body"
                    required
                    rows={5}
                    maxLength={4000}
                    value={form.body}
                    onChange={(e) => setForm((p) => ({ ...p, body: e.target.value }))}
                    placeholder="Share what changed, what you learned, or what's coming next…"
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-paper px-4 py-3 text-sm leading-relaxed text-ink focus:border-teal focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Photo upload */}
                <div>
                  <span className="micro text-muted">Photo Attachment (Optional · ≤ 5 MB)</span>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => handlePickFile(e.target.files?.[0] ?? null)}
                      className="hidden"
                      id="dispatch-photo"
                    />
                    <label
                      htmlFor="dispatch-photo"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-dashed border-ink/30 bg-paper px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-teal hover:text-teal"
                    >
                      <ImagePlus className="h-4 w-4 text-teal" />
                      {localPreviewUrl || form.image_url ? "Replace Photo" : "Upload Photo"}
                    </label>
                    {(localPreviewUrl || form.image_url) && (
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="inline-flex items-center gap-1 rounded-full border border-hairline px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted hover:border-red-400 hover:text-red-600"
                      >
                        <X className="h-3.5 w-3.5" /> Remove
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="micro text-muted" htmlFor="dispatch-link-url">
                      External Link URL (Optional)
                    </label>
                    <input
                      id="dispatch-link-url"
                      type="url"
                      value={form.link_url}
                      onChange={(e) => setForm((p) => ({ ...p, link_url: e.target.value }))}
                      placeholder="https://..."
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-paper px-4 py-3 text-sm text-ink focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="micro text-muted" htmlFor="dispatch-link-label">
                      Link Button Label
                    </label>
                    <input
                      id="dispatch-link-label"
                      type="text"
                      maxLength={40}
                      value={form.link_label}
                      onChange={(e) => setForm((p) => ({ ...p, link_label: e.target.value }))}
                      placeholder="Read More"
                      className="mt-1.5 w-full rounded-xl border border-hairline bg-paper px-4 py-3 text-sm text-ink focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Toggles */}
                <div className="flex flex-wrap gap-6 border-t border-hairline pt-4">
                  <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-ink">
                    <input
                      type="checkbox"
                      checked={form.pinned}
                      onChange={(e) => setForm((p) => ({ ...p, pinned: e.target.checked }))}
                      className="h-4 w-4 accent-teal"
                    />
                    <Pin className="h-3.5 w-3.5 text-amber" />
                    Pin to top
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-ink">
                    <input
                      type="checkbox"
                      checked={form.published}
                      onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
                      className="h-4 w-4 accent-teal"
                    />
                    Publish immediately
                  </label>
                </div>

                {statusMsg && (
                  <p
                    role="status"
                    className={cn(
                      "flex items-center gap-2 rounded-xl border px-4 py-3 text-xs",
                      statusMsg.kind === "ok"
                        ? "border-teal/35 bg-teal/[0.08] text-teal"
                        : "border-red-300 bg-red-50 text-red-700",
                    )}
                  >
                    {statusMsg.kind === "ok" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                    <span>{statusMsg.text}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-snow transition-colors hover:bg-teal disabled:opacity-60"
                  >
                    {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                    {form.id
                      ? "Save Changes"
                      : form.published
                        ? "Publish Update"
                        : "Save Draft"}
                  </button>
                  {(form.id || form.title || form.body) && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-full border border-hairline px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted hover:border-ink hover:text-ink"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </form>
            </div>
          </section>

          {/* Live Preview */}
          <aside className="xl:col-span-5">
            <p className="micro mb-3 text-muted">Live Card Preview</p>
            <DispatchCard dispatch={previewDispatch} showDraftBadge />
          </aside>
        </div>

        {/* All Dispatches Manage Table */}
        <section className="mt-14 pb-12">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              All Dispatches ({items.length})
            </h2>
            {loadingList && <Loader2 className="h-4 w-4 animate-spin text-teal" />}
          </div>

          {items.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-hairline bg-card/60 p-8 text-center font-mono text-xs uppercase tracking-[0.12em] text-muted">
              No dispatches published yet — write your first update above.
            </div>
          ) : (
            <div className="mt-4 divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-card">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                      <span className="text-teal">{item.category}</span>
                      {item.pinned && <span className="text-amber">· Pinned</span>}
                      {!item.published && <span className="text-muted">· Draft</span>}
                    </div>
                    <h3 className="mt-1 truncate text-base font-semibold text-ink">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleFlag(item, "pinned")}
                      title={item.pinned ? "Unpin" : "Pin to top"}
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
                        item.pinned
                          ? "border-amber bg-amber/15 text-ink"
                          : "border-hairline text-muted hover:border-ink hover:text-ink",
                      )}
                    >
                      <Pin className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFlag(item, "published")}
                      title={item.published ? "Unpublish (set draft)" : "Publish"}
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
                        item.published
                          ? "border-teal/40 bg-teal/10 text-teal"
                          : "border-hairline text-muted hover:border-ink hover:text-ink",
                      )}
                    >
                      {item.published ? (
                        <Eye className="h-3.5 w-3.5" />
                      ) : (
                        <EyeOff className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      title="Edit"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink transition-colors hover:border-teal hover:text-teal"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      title="Delete"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-muted transition-colors hover:border-red-400 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
