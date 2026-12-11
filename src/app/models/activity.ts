import { ActivityType } from './activity-type';
import { Monitor } from './monitor';

export interface Activity {
  readonly id?: number,
  activity_type: ActivityType,
  monitors: Monitor[],
  date_start: string,
  date_end: string;

}

