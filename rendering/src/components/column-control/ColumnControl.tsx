'use client';
import React, { useRef, useState, useEffect } from 'react';
import {
  AppPlaceholder,
  type NextjsContentSdkComponent,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { cn } from 'lib/utils';

const ALIGNMENT_CLASSES: Record<string, string> = {
  Left: 'text-left',
  Center: 'text-center',
  Right: 'text-right',
};

/** Applied to the inner wrapper to horizontally distribute block-level content. */
const ALIGNMENT_FLEX_CLASSES: Record<string, string> = {
  Left: 'flex flex-col items-start',
  Center: 'flex flex-col items-center',
  Right: 'flex flex-col items-end',
};

export type ColumnControlProps = ComponentProps & {
  componentMap: Map<string, NextjsContentSdkComponent>;
  params?: {
    Layout?: string;
    Alignment?: string;
    Margin?: string;
    'Margin-Value'?: string;
    Padding?: string;
    'Padding-Value'?: string;
  };
  fields?: {
    'Column Configuration'?: {
      value?: string; // e.g. "25 25 25 25"
    };
    'Columns on mobile'?: {
      value?: string; // e.g. "100", "50 50"
    };
    'Reverse-Column-on-Mobile'?: {
      value?: boolean;
    };
    /** When true all columns are forced to the height of the column at Standard-Column-No. */
    'Equal-Height-Columns'?: {
      value?: boolean;
    };
    /** 1-based index of the column whose natural height becomes the target for all columns. */
    'Standard-Column-No'?: {
      value?: string | number;
    };
    /** When set, the outer wrapper is capped at this many pixels and scrolls vertically. */
    'Fixed-height'?: {
      value?: string | number;
    };
  };
};

export const Default: React.FC<ColumnControlProps> = ({ rendering, page, componentMap, params, fields }) => {
  const isEditing = page?.mode?.isEditing;
  // ── Equal-Height-Columns ────────────────────────────────────────────────────
  const equalHeightEnabled = fields?.['Equal-Height-Columns']?.value === true && !isEditing;
  const rawStandardColNo = parseInt(String(fields?.['Standard-Column-No']?.value ?? '1'), 10);
  // Will be clamped to valid range once columnCount is known (done after layout resolution below).

  // ── Fixed-height ────────────────────────────────────────────────────────────
  const rawFixedHeight = parseInt(String(fields?.['Fixed-height']?.value ?? '0'), 10);
  const fixedHeight = !isEditing && rawFixedHeight > 0 ? rawFixedHeight : null;

  // Refs to each column's inner content div — used to measure natural height.
  const columnRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [equalHeight, setEqualHeight] = useState<number | null>(null);
  // 1. Get the layout string from fields["Column Configuration"].value, falling back to params or "100".
  const layoutSelection = fields?.['Column Configuration']?.value || params?.Layout || '100';
  // 2a. Desktop-only width classes (md: prefix) — one entry per column
  const getDesktopClasses = (layoutStr: string): string[] => {
    switch (layoutStr) {
      case '100': return ['md:w-full'];
      case '50 50': return ['md:w-1/2', 'md:w-1/2'];
      case '33 33 33': return ['md:w-1/3', 'md:w-1/3', 'md:w-1/3'];
      case '25 25 25 25': return ['md:w-1/4', 'md:w-1/4', 'md:w-1/4', 'md:w-1/4'];
      case '30 70': return ['md:w-[30%]', 'md:w-[70%]'];
      case '70 30': return ['md:w-[70%]', 'md:w-[30%]'];
      case '40 60': return ['md:w-[40%]', 'md:w-[60%]'];
      case '60 40': return ['md:w-[60%]', 'md:w-[40%]'];
      case '25 75': return ['md:w-1/4', 'md:w-3/4'];
      case '75 25': return ['md:w-3/4', 'md:w-1/4'];
      case '50 25 25': return ['md:w-1/2', 'md:w-1/4', 'md:w-1/4'];
      case '25 25 50': return ['md:w-1/4', 'md:w-1/4', 'md:w-1/2'];
      case '25 50 25': return ['md:w-1/4', 'md:w-1/2', 'md:w-1/4'];
      default: return ['md:w-full'];
    }
  };

  // 2b. Mobile-only width classes (no prefix) — one entry per column
  //     Falls back to w-full per column when not configured.
  const getMobileClasses = (layoutStr: string): string[] => {
    switch (layoutStr) {
      case '100': return ['w-full'];
      case '50 50': return ['w-1/2', 'w-1/2'];
      case '33 33 33': return ['w-1/3', 'w-1/3', 'w-1/3'];
      case '25 25 25 25': return ['w-1/4', 'w-1/4', 'w-1/4', 'w-1/4'];
      case '30 70': return ['w-[30%]', 'w-[70%]'];
      case '70 30': return ['w-[70%]', 'w-[30%]'];
      case '40 60': return ['w-[40%]', 'w-[60%]'];
      case '60 40': return ['w-[60%]', 'w-[40%]'];
      case '25 75': return ['w-1/4', 'w-3/4'];
      case '75 25': return ['w-3/4', 'w-1/4'];
      case '50 25 25': return ['w-1/2', 'w-1/4', 'w-1/4'];
      case '25 25 50': return ['w-1/4', 'w-1/4', 'w-1/2'];
      case '25 50 25': return ['w-1/4', 'w-1/2', 'w-1/4'];
      default: return ['w-full'];
    }
  };

  const desktopClasses = getDesktopClasses(layoutSelection);
  const columnCount = desktopClasses.length;

  // Clamp Standard-Column-No to the actual number of columns (1-based).
  const standardColNo = Math.min(columnCount, Math.max(1, isNaN(rawStandardColNo) ? 1 : rawStandardColNo));

  // Measure the standard column's scrollHeight and apply to all columns.
  // scrollHeight always reflects the total content height regardless of any CSS height
  // constraint, so no inline-style reset is needed before measuring.
  // In Sitecore preview/publish mode, AppPlaceholder content can be injected
  // asynchronously after the initial mount (scrollHeight = 0). A ResizeObserver
  // watches for the column to grow and fires the measurement at that point.
  useEffect(() => {
    if (!equalHeightEnabled || typeof window === 'undefined') {
      setEqualHeight(null);
      return;
    }

    const refIndex = standardColNo - 1;
    const target = columnRefs.current[refIndex];
    if (!target) return;

    // Once applied, stop observing to prevent feedback loops.
    let applied = false;

    const applyMeasurement = (): boolean => {
      if (applied) return true;
      const h = target.scrollHeight;
      if (h > 0) {
        applied = true;
        setEqualHeight(h);
        return true;
      }
      return false;
    };

    // Immediate attempt — succeeds when content is already in the DOM (SSR-hydrated pages).
    if (applyMeasurement()) return;

    // Deferred path — content not yet available, observe until the column gains height.
    if (typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver(() => {
      if (applyMeasurement()) ro.disconnect();
    });
    ro.observe(target);

    return () => ro.disconnect();
   
  }, [equalHeightEnabled, standardColNo, layoutSelection]);

  // Mobile config is ignored in authoring/editing mode — falls back to w-full per column.
  const mobileLayoutSelection = (!isEditing && fields?.['Columns on mobile']?.value) || '100';
  const rawMobileClasses = getMobileClasses(mobileLayoutSelection);
  // Pad or trim mobile classes to always match the desktop column count.
  const mobileClasses = Array.from({ length: columnCount }, (_, i) =>
    rawMobileClasses[i] ?? 'w-full'
  );

  const columns = desktopClasses.map((desktop, i) => `${mobileClasses[i]} ${desktop}`);

  // 3. Resolve alignment classes — defaults to Left if not set
  const alignment = params?.Alignment ?? 'Left';
  const alignmentClass = ALIGNMENT_CLASSES[alignment] ?? ALIGNMENT_CLASSES.Left;
  const alignmentFlexClass = ALIGNMENT_FLEX_CLASSES[alignment] ?? ALIGNMENT_FLEX_CLASSES.Left;

  // 4. Resolve margin/padding classes
  // All class names must be complete string literals so Tailwind JIT can detect them at build time.
  const SPACING_CLASSES: Record<string, Record<string, Record<string, string>>> = {
    margin: {
      'Left Right': {
        '10px': 'mx-[10px]', '20px': 'mx-[20px]', '30px': 'mx-[30px]',
        '5 Percent': 'mx-[5%]', '10 Percent': 'mx-[10%]', '15 Percent': 'mx-[15%]',
        '20 Percent': 'mx-[20%]', '25 Percent': 'mx-[25%]', '30 Percent': 'mx-[30%]',
      },
      'Top Bottom': {
        '10px': 'my-[10px]', '20px': 'my-[20px]', '30px': 'my-[30px]',
        '5 Percent': 'my-[5%]', '10 Percent': 'my-[10%]', '15 Percent': 'my-[15%]',
        '20 Percent': 'my-[20%]', '25 Percent': 'my-[25%]', '30 Percent': 'my-[30%]',
      },
      'Top Right Bottom Left': {
        '10px': 'm-[10px]', '20px': 'm-[20px]', '30px': 'm-[30px]',
        '5 Percent': 'm-[5%]', '10 Percent': 'm-[10%]', '15 Percent': 'm-[15%]',
        '20 Percent': 'm-[20%]', '25 Percent': 'm-[25%]', '30 Percent': 'm-[30%]',
      },
    },
    padding: {
      'Left Right': {
        '10px': 'px-[10px]', '20px': 'px-[20px]', '30px': 'px-[30px]',
        '5 Percent': 'px-[5%]', '10 Percent': 'px-[10%]', '15 Percent': 'px-[15%]',
        '20 Percent': 'px-[20%]', '25 Percent': 'px-[25%]', '30 Percent': 'px-[30%]',
      },
      'Top Bottom': {
        '10px': 'py-[10px]', '20px': 'py-[20px]', '30px': 'py-[30px]',
        '5 Percent': 'py-[5%]', '10 Percent': 'py-[10%]', '15 Percent': 'py-[15%]',
        '20 Percent': 'py-[20%]', '25 Percent': 'py-[25%]', '30 Percent': 'py-[30%]',
      },
      'Top Right Bottom Left': {
        '10px': 'p-[10px]', '20px': 'p-[20px]', '30px': 'p-[30px]',
        '5 Percent': 'p-[5%]', '10 Percent': 'p-[10%]', '15 Percent': 'p-[15%]',
        '20 Percent': 'p-[20%]', '25 Percent': 'p-[25%]', '30 Percent': 'p-[30%]',
      },
    },
  };

  const resolveSpacingClass = (
    direction: string | undefined,
    value: string | undefined,
    type: 'margin' | 'padding'
  ): string => SPACING_CLASSES[type]?.[direction ?? '']?.[value ?? ''] ?? '';

  const marginClass  = resolveSpacingClass(params?.Margin,  params?.['Margin-Value'],  'margin');
  const paddingClass = resolveSpacingClass(params?.Padding, params?.['Padding-Value'], 'padding');

  const reverseOnMobile = fields?.['Reverse-Column-on-Mobile']?.value === true;

  // Reverse visual order on mobile using CSS `order`, reset at md breakpoint.
  // Literal strings are required so Tailwind JIT includes these classes in the bundle.
  const MOBILE_REVERSE_ORDER: Record<number, string[]> = {
    1: ['order-1 md:order-1'],
    2: ['order-2 md:order-1', 'order-1 md:order-2'],
    3: ['order-3 md:order-1', 'order-2 md:order-2', 'order-1 md:order-3'],
    4: ['order-4 md:order-1', 'order-3 md:order-2', 'order-2 md:order-3', 'order-1 md:order-4'],
  };

  return (
    <div
      className={cn('column-control-wrapper w-full', marginClass)}
      style={fixedHeight ? { maxHeight: `${fixedHeight}px`, overflowY: 'auto' } : undefined}
    >
      {/* Flex container that allows children to wrap.
        In Edit Mode, we add a dashed border around the whole control for visibility.
      */}
      <div className={cn(
        "flex flex-wrap w-full",
        isEditing && "border-2 border-dashed border-gray-400 p-2 bg-gray-50/50"
      )}>

        {/* Dynamically map through the layout array to generate the columns */}
        {columns.map((colClass, index) => {
          const placeholderKey = `column-${index + 1}`;
          const orderClass = reverseOnMobile ? (MOBILE_REVERSE_ORDER[columnCount]?.[index] ?? '') : '';

          return (
            <div
              key={index}
              className={cn(
                colClass,
                alignmentClass,
                paddingClass,
                orderClass,
                isEditing && 'min-h-[100px] border border-dashed border-blue-300 bg-blue-50/20 pb-10'
              )}
            >
              {/*
                Two-div structure is intentional:
                - Outer div: block container with the height cap + overflow-y scroll.
                  A plain block div is used so overflow-y actually clips content.
                  (Applying height+overflow to a flex container causes children to
                  shrink-to-fit instead of overflowing, breaking the scroll.)
                - Inner div: flex alignment wrapper measured by the ResizeObserver.
                  No height constraint here — it grows to natural content height.
              */}
              <div
                className="w-full"
                style={
                  equalHeightEnabled && equalHeight !== null && index !== standardColNo - 1
                    ? { height: `${equalHeight}px`, overflowY: 'auto' }
                    : undefined
                }
              >
                <div
                  ref={(el) => { columnRefs.current[index] = el; }}
                  className={cn('w-full', alignmentFlexClass)}
                >
                  <AppPlaceholder
                    name={placeholderKey}
                    rendering={rendering}
                    page={page}
                    componentMap={componentMap}
                  />
                </div>
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
};