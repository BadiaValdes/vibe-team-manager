"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Edit3,
  Layers3,
  Mail,
  MapPin,
  Phone,
  Share2,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Surface } from "@/components/ui/surface";
import { COLLABORATORS_ROUTE } from "@/features/collaborators/constants/collaborator.constants";
import {
  createCollaboratorFormSchema,
  getCollaboratorFormDefaultValues,
} from "@/features/collaborators/service/collaborator-form.service";
import {
  getCollaboratorRoleOptions,
  getCollaboratorStackOptions,
  getCollaboratorTechnologyOptions,
  mapCollaboratorToViewRecord,
} from "@/features/collaborators/service/collaborator-relationship.service";
import {
  findCollaboratorById,
  subscribeToCollaboratorStore,
  upsertCollaboratorFromFormValues,
} from "@/features/collaborators/service/collaborator-store.service";
import { CollaboratorFormDialog } from "@/features/collaborators/ui/collaborator-form-dialog";
import { CollaboratorShareDialog } from "@/features/collaborators/ui/collaborator-share-dialog";

type CollaboratorDetailsPageProps = {
  collaboratorId: string;
};

function DetailCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="space-y-2 rounded-xl border border-border/60 bg-background/70 p-4">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" />
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.26em]">{label}</p>
      </div>
      <p className="text-sm text-foreground">{value}</p>
    </div>
  );
}

function SummaryCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-border/60 bg-background/80 p-5">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" />
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.26em]">{label}</p>
      </div>
      <p className="mt-3 text-3xl font-extrabold tracking-[-0.04em] text-foreground">{value}</p>
    </div>
  );
}

export function CollaboratorDetailsPage({ collaboratorId }: CollaboratorDetailsPageProps) {
  const [collaboratorRecord, setCollaboratorRecord] = useState(() =>
    findCollaboratorById(collaboratorId),
  );
  const [formOpen, setFormOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(
    () =>
      subscribeToCollaboratorStore(() => {
        setCollaboratorRecord(findCollaboratorById(collaboratorId));
      }),
    [collaboratorId],
  );

  const collaborator = collaboratorRecord ? mapCollaboratorToViewRecord(collaboratorRecord) : null;
  const shareUrl = useMemo(() => {
    if (typeof window === "undefined") {
      return `${COLLABORATORS_ROUTE}/${collaboratorId}`;
    }

    return new URL(`${COLLABORATORS_ROUTE}/${collaboratorId}`, window.location.origin).toString();
  }, [collaboratorId]);

  if (!collaborator) {
    return (
      <Surface>
        <div className="space-y-5">
          <Button asChild variant="outline">
            <Link href={COLLABORATORS_ROUTE}>
              <ArrowLeft className="h-4 w-4" />
              Back to collaborators
            </Link>
          </Button>
          <div className="rounded-xl border border-border/60 bg-background/80 p-8">
            <h2 className="text-2xl font-bold text-foreground">Collaborator not found</h2>
            <p className="mt-3 text-muted-foreground">
              The selected collaborator is not available in the current workspace session.
            </p>
          </div>
        </div>
      </Surface>
    );
  }

  async function handleSubmit(values: Parameters<typeof upsertCollaboratorFromFormValues>[0]) {
    const savedCollaborator = upsertCollaboratorFromFormValues(values, collaborator.id);
    toast.success(`Updated ${savedCollaborator.name}.`);
    setFormOpen(false);
  }

  return (
    <>
      <Surface>
        <div className="space-y-8">
          <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Link className="transition-colors hover:text-primary" href={COLLABORATORS_ROUTE}>
              Collaborators
            </Link>
            <span>/</span>
            <span className="text-primary">{collaborator.name}</span>
          </nav>

          <section className="relative overflow-hidden rounded-[1.35rem] bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-[0_26px_70px_-40px_rgba(0,101,145,0.75)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent)]" />
            <div className="relative grid gap-8 p-8 lg:grid-cols-[180px_minmax(0,1fr)] lg:items-end lg:p-10">
              <div className="mx-auto w-full max-w-[180px]">
                <Image
                  alt={collaborator.name}
                  className="aspect-[4/5] w-full rounded-[1.2rem] border border-white/30 object-cover shadow-[0_30px_70px_-35px_rgba(6,14,32,0.75)]"
                  height={520}
                  src={collaborator.photoUrl}
                  width={416}
                />
              </div>

              <div className="flex flex-col justify-end gap-6">
                <div className="space-y-3">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-primary-foreground/80">
                    Collaborator profile
                  </p>
                  <h1 className="text-4xl font-extrabold tracking-[-0.05em] text-primary-foreground md:text-5xl">
                    {collaborator.name}
                  </h1>
                  <p className="max-w-3xl text-sm leading-7 text-primary-foreground/82 md:text-base">
                    {collaborator.description || "No collaborator description available yet."}
                  </p>
                  <p className="text-sm font-medium text-primary-foreground/85">
                    Created on {collaborator.createdAtLabel}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button type="button" variant="secondary" onClick={() => setFormOpen(true)}>
                    <Edit3 className="h-4 w-4" />
                    Edit collaborator
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShareOpen(true)}>
                    <Share2 className="h-4 w-4" />
                    Share profile
                  </Button>
                  <Button asChild type="button" variant="outline">
                    <Link href={COLLABORATORS_ROUTE}>
                      <ArrowLeft className="h-4 w-4" />
                      Back to collaborators
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-5 lg:grid-cols-4">
            <SummaryCard
              icon={BriefcaseBusiness}
              label="Experience"
              value={collaborator.yearsOfExperienceLabel}
            />
            <SummaryCard
              icon={Cpu}
              label="Technologies"
              value={`${collaborator.technologies.length}`}
            />
            <SummaryCard icon={Layers3} label="Stacks" value={`${collaborator.stacks.length}`} />
            <SummaryCard icon={ShieldCheck} label="Roles" value={`${collaborator.roles.length}`} />
          </section>

          <section className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.35fr)]">
            <div className="space-y-6">
              <div className="rounded-xl border border-border/60 bg-background/80 p-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.26em]">Contact</p>
                </div>
                <div className="mt-5 grid gap-4">
                  <DetailCard icon={Mail} label="Email" value={collaborator.email} />
                  <DetailCard icon={Phone} label="Phone" value={collaborator.phone} />
                  <DetailCard icon={MapPin} label="Country" value={collaborator.country} />
                  <DetailCard icon={UserRound} label="Age" value={`${collaborator.age}`} />
                </div>
              </div>

              <div className="rounded-xl border border-border/60 bg-background/80 p-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <ShieldCheck className="h-4 w-4" />
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.26em]">Roles</p>
                </div>
                <div className="mt-5 space-y-3">
                  {collaborator.roles.map((role) => (
                    <div
                      key={role.id}
                      className="flex items-center gap-3 border border-border/60 bg-background/70 px-4 py-4"
                    >
                      <div className="bg-primary/10 p-2 text-primary">
                        <ShieldCheck className="h-4 w-4" />
                      </div>
                      <p className="text-base font-semibold text-foreground">{role.name}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-border/60 bg-background/80 p-6 h-100">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Cpu className="h-4 w-4" />
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.26em]">
                        Technology mastery
                      </p>
                    </div>
                    <h2 className="mt-2 text-2xl font-bold tracking-[-0.04em] text-foreground">
                      Assigned technologies
                    </h2>
                  </div>
                  <div className="border border-border/60 bg-background/70 px-3 py-2 text-sm font-medium text-muted-foreground">
                    {collaborator.technologies.length} tracked
                  </div>
                </div>

                <div className="mt-6 space-y-4 grid grid-cols-2">
                  {collaborator.technologies.map((technology) => (
                    <div
                      key={technology.id}
                      className="rounded-xl border w-90  border-border/60 bg-background/70 p-3"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="rounded-md bg-primary/10 p-1.5 text-primary">
                            <Code2 className="h-4 w-4" />
                          </div>
                          <p className="truncate font-semibold text-foreground">
                            {technology.name}
                          </p>
                        </div>
                        <p className="text-sm font-medium text-muted-foreground">
                          {technology.levelLabel}
                        </p>
                      </div>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          aria-hidden="true"
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${(technology.level / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border/60 bg-background/80 p-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Layers3 className="h-4 w-4" />
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.26em]">Stacks</p>
                </div>
                <div className="mt-5 grid gap-3">
                  {collaborator.stacks.map((stack) => (
                    <div
                      key={stack.id}
                      className="rounded-xl border border-border/60 bg-background/70 p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5  bg-primary/10 p-2 text-primary">
                          <Layers3 className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground">{stack.name}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{stack.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>


          </section>
        </div>
      </Surface>

      <CollaboratorFormDialog
        key={`details-${collaborator.id}-${JSON.stringify(getCollaboratorFormDefaultValues(collaborator))}`}
        defaultValues={getCollaboratorFormDefaultValues(collaborator)}
        description="Update the collaborator profile, assignments, and experience."
        onOpenChange={setFormOpen}
        onSubmit={handleSubmit}
        open={formOpen}
        roleOptions={getCollaboratorRoleOptions()}
        schema={createCollaboratorFormSchema()}
        stackOptions={getCollaboratorStackOptions()}
        submitLabel="Save changes"
        technologyOptions={getCollaboratorTechnologyOptions()}
        title="Edit collaborator"
      />

      <CollaboratorShareDialog
        collaboratorName={collaborator.name}
        onOpenChange={setShareOpen}
        open={shareOpen}
        url={shareUrl}
      />
    </>
  );
}
