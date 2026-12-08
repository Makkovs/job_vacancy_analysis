import { $host } from "."

interface JobsFilterParams {
  skill_ids?: number[];
  salary_min?: number;
  salary_max?: number;
  country?: string;
  qualification?: number;
  experience?: number;
  page: number;
  page_size: number;
}

export const fetchJobs = async (params: JobsFilterParams) => {
  const { data } = await $host.get("/job/", { params });
  return data;
}