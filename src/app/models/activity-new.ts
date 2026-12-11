export interface ActivityNew {
  readonly id?: number,
  activity_type_id: number,
  monitors_id: number[],
  date_start: string,
  date_end: string
}
