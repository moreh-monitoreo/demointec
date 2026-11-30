
export interface Attendance {
  id_attendance: string;
  name_user: string;
  date: Date;
  hour: string;
  latitude: string;
  length: string;
  observation: string;
  type: string;
  uuid: string;
  photo_url?: string;
  photo_path?: string;
  status: boolean;
} 