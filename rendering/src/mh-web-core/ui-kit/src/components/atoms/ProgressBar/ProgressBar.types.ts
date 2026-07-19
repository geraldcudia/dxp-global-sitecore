type ProgressBarBaseProps = {
  currentValue: number;
  minValue: number;
  maxValue: number;
  trackClassName?: string;
  fillClassName?: string;
  markerClassName?: string;
  className?: string;
};

type ProgressBarSingleMarker = {
  showMarker?: true;
  markers?: number[];
};

type ProgressBarMultipleMarkers = {
  showMarker?: false;
  markers?: number[];
};

type ProgressBarNoMarkers = {
  showMarker?: never;
  markers?: never;
};

export type ProgressBarProps = ProgressBarBaseProps &
  (ProgressBarSingleMarker | ProgressBarMultipleMarkers | ProgressBarNoMarkers);
