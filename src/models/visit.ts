export interface Visit {
  id: string;
  route: string;
  ip_address: string;
  user_agent: string;
  device_id: string;
  device_name: Date | null;
  device_type: boolean;
  browser_version: Date | null;
  is_mobile: boolean;
  is_tablet: boolean;
  is_desktop: boolean;
  country: string;
  city: string;
  latitude: string;
  longitude: string;
  created_at: Date;
}

export interface VisitFunction {
  createVisit(visit: Visit): void;
}
