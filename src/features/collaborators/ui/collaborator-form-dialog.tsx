"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { CollaboratorMultiSelectField } from "@/features/collaborators/ui/collaborator-multi-select-field";
import { CollaboratorTechnologyLevelField } from "@/features/collaborators/ui/collaborator-technology-level-field";
import type {
  CollaboratorFormValues,
  CollaboratorRelatedOption,
} from "@/features/collaborators/types/collaborator.types";

type CollaboratorFormDialogProps = {
  defaultValues: CollaboratorFormValues;
  description: string;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: CollaboratorFormValues) => Promise<void>;
  open: boolean;
  roleOptions: CollaboratorRelatedOption[];
  schema: z.ZodType<CollaboratorFormValues>;
  stackOptions: CollaboratorRelatedOption[];
  submitLabel: string;
  technologyOptions: CollaboratorRelatedOption[];
  title: string;
};

const steps = [
  {
    id: "profile",
    title: "Profile",
    description: "Core identity, contact details, and experience.",
    fields: [
      "name",
      "description",
      "email",
      "phone",
      "country",
      "age",
      "createdAt",
      "yearsOfExperience",
    ] satisfies Array<keyof CollaboratorFormValues>,
  },
  {
    id: "technologies",
    title: "Technologies",
    description: "Assign the collaborator technologies and mastery levels.",
    fields: ["technologyAssignments"] satisfies Array<keyof CollaboratorFormValues>,
  },
  {
    id: "structure",
    title: "Structure",
    description: "Link the collaborator to stacks and roles.",
    fields: [
      "stackIds",
      "roleIds",
    ] satisfies Array<keyof CollaboratorFormValues>,
  },
  {
    id: "review",
    title: "Review",
    description: "Confirm the collaborator profile before saving.",
    fields: [] satisfies Array<keyof CollaboratorFormValues>,
  },
] as const;

export function CollaboratorFormDialog({
  defaultValues,
  description,
  onOpenChange,
  onSubmit,
  open,
  roleOptions,
  schema,
  stackOptions,
  submitLabel,
  technologyOptions,
  title,
}: CollaboratorFormDialogProps) {
  const form = useForm<CollaboratorFormValues>({
    defaultValues,
    mode: "onChange",
    resolver: zodResolver(schema),
  });
  const [currentStep, setCurrentStep] = useState(0);

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      form.reset(defaultValues);
      setCurrentStep(0);
    }

    onOpenChange(nextOpen);
  }

  async function handleSubmit(values: CollaboratorFormValues) {
    await onSubmit(values);
    form.reset(defaultValues);
    setCurrentStep(0);
  }

  async function handleNextStep() {
    const fields = steps[currentStep].fields;
    const isValid = fields.length === 0
      ? true
      : await form.trigger(fields, { shouldFocus: true });

    if (!isValid) {
      return;
    }

    setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
  }

  const summaryValues = useWatch({ control: form.control });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-5xl p-0 sm:max-w-5xl" showCloseButton={false}>
        <Form {...form}>
          <form className="space-y-0" onSubmit={form.handleSubmit(handleSubmit)}>
            <div className="space-y-6 p-6">
              <DialogHeader className="space-y-2">
                <DialogTitle>{title}</DialogTitle>
                <DialogDescription>{description}</DialogDescription>
              </DialogHeader>

              <div className="grid gap-3 md:grid-cols-4">
                {steps.map((step, index) => {
                  const isActive = index === currentStep;
                  const isCompleted = index < currentStep;

                  return (
                    <div
                      key={step.id}
                      className={`rounded-2xl border px-4 py-4 transition-colors ${
                        isActive
                          ? "border-primary/40 bg-primary/5"
                          : "border-border/60 bg-background/70"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                            isCompleted
                              ? "bg-primary text-primary-foreground"
                              : isActive
                                ? "bg-primary/15 text-primary"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground">{step.title}</p>
                          <p className="text-xs text-muted-foreground">{step.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {currentStep === 0 ? (
                <div className="grid gap-5 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Alex Rivera" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="name@teman.dev" type="email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <textarea
                            className="flex min-h-24 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/30"
                            placeholder="Short collaborator summary"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. +1 555 0101" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Country</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. United States" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl>
                          <Input min="0" placeholder="e.g. 28" type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="yearsOfExperience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Years of experience</FormLabel>
                        <FormControl>
                          <Input min="0" placeholder="e.g. 5" type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="createdAt"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Created date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              ) : null}

              {currentStep === 1 ? (
                <div className="grid gap-5">
                  <CollaboratorTechnologyLevelField
                    control={form.control}
                    form={form}
                    options={technologyOptions}
                    searchLabel="Search technologies"
                  />
                </div>
              ) : null}

              {currentStep === 2 ? (
                <div className="grid gap-5 lg:grid-cols-2">
                  <CollaboratorMultiSelectField
                    control={form.control}
                    form={form}
                    label="Stacks"
                    name="stackIds"
                    options={stackOptions}
                    searchLabel="Search stacks"
                  />

                  <CollaboratorMultiSelectField
                    control={form.control}
                    form={form}
                    label="Roles"
                    name="roleIds"
                    options={roleOptions}
                    searchLabel="Search roles"
                  />
                </div>
              ) : null}

              {currentStep === 3 ? (
                <div className="grid gap-5 lg:grid-cols-2">
                  <div className="rounded-2xl border border-border/60 bg-background/80 p-5">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground">
                      Profile summary
                    </p>
                    <div className="mt-4 space-y-3 text-sm">
                      <p><span className="font-semibold text-foreground">Name:</span> {summaryValues.name || "N/A"}</p>
                      <p><span className="font-semibold text-foreground">Email:</span> {summaryValues.email || "N/A"}</p>
                      <p><span className="font-semibold text-foreground">Phone:</span> {summaryValues.phone || "N/A"}</p>
                      <p><span className="font-semibold text-foreground">Country:</span> {summaryValues.country || "N/A"}</p>
                      <p><span className="font-semibold text-foreground">Experience:</span> {summaryValues.yearsOfExperience || "0"} years</p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border/60 bg-background/80 p-5">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground">
                      Assignment summary
                    </p>
                    <div className="mt-4 space-y-3 text-sm">
                      <p>
                        <span className="font-semibold text-foreground">Technologies:</span>{" "}
                        {summaryValues.technologyAssignments.length}
                      </p>
                      <p>
                        <span className="font-semibold text-foreground">Stacks:</span>{" "}
                        {summaryValues.stackIds.length}
                      </p>
                      <p>
                        <span className="font-semibold text-foreground">Roles:</span>{" "}
                        {summaryValues.roleIds.length}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
                Cancel
              </Button>
              {!isFirstStep ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCurrentStep((step) => Math.max(step - 1, 0))}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </Button>
              ) : null}
              {isLastStep ? (
                <Button
                  disabled={!form.formState.isValid || form.formState.isSubmitting}
                  type="submit"
                >
                  {submitLabel}
                </Button>
              ) : (
                <Button type="button" onClick={handleNextStep}>
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
