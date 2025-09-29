
export interface TimePoint {
  time: string;
  web: number;
  app: number;
}

export interface CategoryData {
  name: string;
  views: number;
}

export interface PlatformData {
  name: string;
  users: number;
}

export interface DistrictData {
  name: string;
  jobSeekers: number;
  jobsPosted: number;
}

export interface AnalyticsData {
  activeUsers: number;
  activeUsersChange: number;
  jobsPosted: number;
  jobsPostedChange: number;
  applicationsSubmitted: number;
  applicationsSubmittedChange: number;
  userActivity: TimePoint[];
  topCategories: CategoryData[];
  platformDistribution: PlatformData[];
  districtDistribution: DistrictData[];
}
