import { useState, useEffect } from 'react';
import axios from 'axios';
import { TimePoint, CategoryData, PlatformData, DistrictData } from '../types';

const API_BASE = "http://localhost:5000/api";

export const useDataGenerator = () => {
  const [activeUsers, setActiveUsers] = useState<number>(0);
  const [newJobs, setNewJobs] = useState<number>(0);
  const [applications, setApplications] = useState<number>(0);
  const [platformDist, setPlatformDist] = useState<PlatformData[]>([]);
  const [topCategories, setTopCategories] = useState<CategoryData[]>([]);
  const [districtDistribution, setDistrictDistribution] = useState<DistrictData[]>([]);

  useEffect(() => {
    // Fetch Active Users
    axios.get(`${API_BASE}/users/active`)
      .then(res => setActiveUsers(res.data.total));

    // Fetch New Jobs Today
    axios.get(`${API_BASE}/jobs/new-today`)
      .then(res => setNewJobs(res.data.total));

    // Fetch Applications Today
    axios.get(`${API_BASE}/applications/today`)
      .then(res => setApplications(res.data.total));

    // Fetch Platform Distribution
    axios.get(`${API_BASE}/users/platform-distribution`)
      .then(res => setPlatformDist(res.data));

    // Fetch Top Job Categories
    axios.get(`${API_BASE}/jobs/categories`)
      .then(res => setTopCategories(res.data));

    // Fetch Job Seekers by District
    axios.get(`${API_BASE}/applications/districts`)
      .then(res => setDistrictDistribution(res.data));
  }, []);
return {
  activeUsers,
  newJobs,
  applications,
  platformDist,
  topCategories,
  districtDistribution,
  userActivity: []  // fill this from API if you have live activity logs
};

};
