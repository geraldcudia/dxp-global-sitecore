# Figma Verification

When the user asks for Figma alignment, do not assume “close enough” is acceptable.

## Required Verification Inputs

Use Figma MCP to inspect:

- design context
- screenshot
- specific node variants such as desktop, mobile, empty state, sticky state, and scroll state when provided

## Minimum Comparison Checklist

Check all relevant states that the user provided:

- desktop
- mobile/responsive
- empty state
- sticky or scroll state
- hover/active/disabled states when called out

## What to Compare

Verify at least:

- overall spacing and alignment
- component sizing and height
- typography size, weight, and line-height
- colors and contrast
- border radius and borders
- icon treatment
- responsive stacking and widths

## Reporting Standard

If the UI is not pixel-perfect, say so directly.

Good pattern:

- what is aligned
- what is still off
- what the next polish pass should target

Do not claim “aligned with Figma” unless it has actually been checked against the provided nodes.
