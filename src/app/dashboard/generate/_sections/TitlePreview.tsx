'use client';

import {
  prioritiesHighToLow,
  type FieldMatrix,
  type Priorities,
  type TitleWithText,
} from '../_components/GeneratorComponents';
import CopyButton from '@/components/CopyButton';

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import { useState } from 'react';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Field, FieldGroup } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { optionalNumberFromStringInputSchema } from '../_components/FieldForm';

interface TitlePreviewProps {
  fieldMatrix: FieldMatrix;
  maxTitleSize: number;
  updateMaxTitleSize: (newMaxTitleSize: number) => Promise<void>;
}
export default function TitlePreview({
  fieldMatrix,
  maxTitleSize,
  updateMaxTitleSize,
}: TitlePreviewProps) {
  const title = generateTitle(fieldMatrix, maxTitleSize);

  return (
    <section className="p-1">
      <p className="relative flex flex-row items-end justify-between border-b-2 border-black dark:border-white">
        <span data-testid="generated-title">{title}</span>
        <CopyButton textToCopy={title} className="-translate-1" />
        <MaxTitleSizeEditMenu {...{ maxTitleSize, updateMaxTitleSize }}>
          <span className="absolute right-1 bottom-0 translate-y-full">{`${title.length}/${maxTitleSize}`}</span>
        </MaxTitleSizeEditMenu>
      </p>
    </section>
  );
}

function MaxTitleSizeEditMenu({
  children,
  maxTitleSize,
  updateMaxTitleSize,
}: {
  children: React.ReactNode;
  maxTitleSize: number;
  updateMaxTitleSize: TitlePreviewProps['updateMaxTitleSize'];
}) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger asChild>{children}</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuGroup>
            <ContextMenuItem
              onClick={() => {
                setIsDialogOpen(true);
              }}
            >
              Edit Max Title Size
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>

      {/* Edit Dialog */}
      {isDialogOpen && (
        <MaxTitleSizeEditDialog
          {...{
            maxTitleSize,
            updateMaxTitleSize,
            isDialogOpen,
            setIsDialogOpen,
          }}
        />
      )}
    </>
  );
}

const maxTitleSizeSchema = z.object({
  size: optionalNumberFromStringInputSchema,
});
function MaxTitleSizeEditDialog({
  maxTitleSize,
  updateMaxTitleSize,
  isDialogOpen,
  setIsDialogOpen,
}: {
  maxTitleSize: number;
  isDialogOpen: boolean;
  setIsDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
  updateMaxTitleSize: TitlePreviewProps['updateMaxTitleSize'];
}) {
  const form = useForm({
    defaultValues: { size: maxTitleSize },
    resolver: zodResolver(maxTitleSizeSchema),
  });

  async function onSubmit(data: z.infer<typeof maxTitleSizeSchema>) {
    await updateMaxTitleSize(data.size === '' ? 100 : data.size);
    setIsDialogOpen(false);
    form.reset({ size: data.size }); // reset to new value
  }

  return (
    <Dialog {...{ open: isDialogOpen, onOpenChange: setIsDialogOpen }}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit Max Title Size</DialogTitle>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="pb-2">
            <Controller
              control={form.control}
              name="size"
              render={({ field }) => {
                return (
                  <Field>
                    <Label htmlFor={field.name}>Max Title Size</Label>
                    <Input type="number" {...field} id={field.name} />
                  </Field>
                );
              }}
            />
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              type="submit"
              // disable if not modified
              disabled={!form.formState.isDirty || form.formState.isSubmitting}
            >
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export type FlattenedTitles = Record<Priorities, TitleWithText[]>;
function generateTitle(fieldMatrix: FieldMatrix, maxTitleSize: number): string {
  const titles = flattenIntoTitles(fieldMatrix);

  const selectedTitles = selectTitlesUntilLimit(titles, maxTitleSize);

  const orderedSelectedTitleTexts = orderSelectedTitles(selectedTitles);

  return orderedSelectedTitleTexts.join(' ');
}

function flattenIntoTitles(fieldMatrix: FieldMatrix) {
  // flatten to make it easy to work with
  const titles: FlattenedTitles = {
    high: [],
    mid: [],
    low: [],
  };
  for (const row of fieldMatrix) {
    if (row === undefined) continue; // in case sparse
    for (const field of row) {
      if (field === undefined) continue; // in case sparse

      switch (field.type) {
        case 'checkbox': {
          // make sure to only push selected ones
          if (field.value && field.title) {
            const priority = field.title.priority ?? 'low';
            titles[priority].push(field.title);
          }
          break;
        }
        case 'text': {
          // avoid pushing if input is undefined or `''`
          if (field.value && field.title?.addToTitle === true) {
            const priority = field.title.priority ?? 'low';
            titles[priority].push({
              /** @TODO pass user-selected language if different languages are supported */
              text: field.value.toLocaleUpperCase(),
              priority: field.title.priority,
              order: field.title.order,
            });
          }
          break;
        }
        case 'number': {
          // make sure to only push when there's input
          if (
            typeof field.value === 'number' &&
            field.title?.addToTitle === true
          ) {
            const priority = field.title.priority ?? 'low';
            titles[priority].push({
              text: String(field.value),
              priority: field.title.priority,
              order: field.title.order,
            });
          }
          break;
        }
        case 'select': {
          const selectedOption = field.options[field.value];
          // make sure the selected option is not no-select
          if (selectedOption.optionName && selectedOption.title) {
            const priority = selectedOption.title.priority ?? 'low';
            titles[priority].push(selectedOption.title);
          }
          break;
        }
      }
    }
  }
  return titles;
}

function selectTitlesUntilLimit(titles: FlattenedTitles, maxTitleSize: number) {
  // select due to size limit
  const selectedTitles: TitleWithText[] = [];
  for (const priority of prioritiesHighToLow) {
    for (const title of titles[priority]) {
      /** @TODO exit early if very close to size limit as optimization */
      // check to see if the title would exceed the limit to stay below limit
      if (
        calculateTextLengthFromTitles(selectedTitles.concat(title)) <=
        maxTitleSize
      )
        selectedTitles.push(title);
    }
  }
  return selectedTitles;
}

function orderSelectedTitles(selectedTitles: TitleWithText[]) {
  // insert low-priority ones first to ensure high-priority ones ordered correctly
  // selectedTitles is already sorted High => Low
  const orderedSelectedTitleTexts: string[] = [];
  const lowToHighSelectedTitles = selectedTitles.toReversed();
  lowToHighSelectedTitles.forEach((title) => {
    switch (title.order) {
      case 'right':
        orderedSelectedTitleTexts.push(title.text);
        break;
      case 'left':
        orderedSelectedTitleTexts.unshift(title.text);
        break;
      case 'mid':
      case undefined:
      default:
        orderedSelectedTitleTexts.splice(
          getMiddleIndex(orderedSelectedTitleTexts),
          0,
          title.text,
        );
    }
  });
  return orderedSelectedTitleTexts;
}

function getMiddleIndex(arr: unknown[]) {
  return Math.floor(arr.length / 2);
}

function calculateTextLengthFromTitles(titles: TitleWithText[]) {
  const titleTexts: string[] = [];
  titles.forEach((title) => {
    titleTexts.push(title.text);
  });
  return titleTexts.join(' ').length;
}

/** @internal exported for unit testing */
export const testExports =
  process.env.NODE_ENV === 'test'
    ? {
        generateTitle,
        flattenIntoTitles,
        selectTitlesUntilLimit,
        orderSelectedTitles,
        getMiddleIndex,
        calculateTextLengthFromTitles,
      }
    : undefined;
