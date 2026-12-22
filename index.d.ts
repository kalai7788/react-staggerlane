import type { HTMLAttributes, ReactElement } from 'react';
export interface StaggerLaneProps extends HTMLAttributes<HTMLDivElement> {
  step?: number;
  duration?: number;
  distance?: number;
  replayKey?: string | number;
  once?: boolean;
}
export declare function StaggerLane(props: StaggerLaneProps): ReactElement;
