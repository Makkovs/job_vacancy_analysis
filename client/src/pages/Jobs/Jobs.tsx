import { useEffect, useState } from "react";

import { fetchJobs } from "../../http/jobs";
import type { JobsFilterParams, JobType } from "../../types/jobs";

import Job from "./Job/Job";
import Filters from "./Filters/Filters";
import JobsList from "./JobsList/JobsList";
import Loading from "../components/Loading/Loading";
import Pagination from "./Pagination/Pagination";
import styles from "./jobs.module.css";

const Jobs = () => {

  const [pageMax, setPageMax] = useState<number>(1);
  const [jobs, setJobs] = useState<JobType[]>([]);
  const [selectedJob, setSelectedJob] = useState<JobType>();
  const [loading, setLoading] = useState<boolean>(true);

  const [jobsFilters, setJobsFilters] = useState<JobsFilterParams>({ page: 1, page_size: 10 })

  const setPage = (page: number) => {
    if (!jobsFilters.page) return;
    setJobsFilters(prev => ({ ...prev, page: Math.max(1, page) }))
  }

  function refreshJobs(filters: JobsFilterParams) {
    setLoading(true);
    fetchJobs(filters).then((data) => {
      if (data.jobs) {
        setJobs(data.jobs);
        if (!selectedJob) {
          setSelectedJob(data.jobs[0]);
        }
      }
      if (data.page_max) {
        setPageMax(data.page_max)
      }
      setLoading(false);
    });
  }

  function onFiltersChange(filters: JobsFilterParams) {
    setJobsFilters(prev => ({ ...prev, ...filters }))
  }

  useEffect(() => {
    refreshJobs(jobsFilters);
  }, [jobsFilters]);

  return (
    <div className={styles.wrapper}>
      <Job job={selectedJob} />
      <Filters onFiltersChange={onFiltersChange} />
      {loading && <Loading />}
      <JobsList
        jobs={jobs}
        selectedJobId={selectedJob?.id || -1}
        setSelectedJob={setSelectedJob}
      />
      <Pagination 
        page={jobsFilters.page} 
        pageMax={pageMax} 
        setPage={setPage}
      />
    </div>
  );
}

export default Jobs;