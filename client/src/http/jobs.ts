import { $host } from "."
import type { JobsFilterParams } from "../types/jobs";

export const fetchJobs = async (params: JobsFilterParams) => {
  const { data } = await $host.get("/job/", {
    params,
    paramsSerializer: {
      indexes: null
    }
  });
  return data;
}