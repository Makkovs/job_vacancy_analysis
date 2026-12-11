import { useEffect, useState } from "react";

import { fetchJobs } from "../../http/jobs";
import type { JobsFilterParams, JobType } from "../../types/jobs";

import Job from "./Job/Job";
import Filters from "./Filters/Filters";
import JobsList from "./JobsList/JobsList";
import Loading from "../components/Loading/Loading";

import styles from "./jobs.module.css";

const Jobs = () => {

  const [pageMax, setPageMax] = useState<number>(1);
  const [jobs, setJobs] = useState<JobType[]>([]);
  const [selectedJob, setSelectedJob] = useState<JobType>();
  const [loading, setLoading] = useState<boolean>(true);
  const [pageInput, setPageInput] = useState<string>("");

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

  function getPages() {
    const startsFrom = Math.max(1, jobsFilters.page - 2);
    const startArray = Array.from({ length: 4 }, (_, i) => i + startsFrom);
    return startArray.filter((n: number) => n <= pageMax)
  }

  function changePageInput(value: string) {
    if (/^\d{0,3}$/.test(value)) {
      setPageInput(value);
    }
  }

  function changePage(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      const pageFromInput = Number(pageInput);
      if (!pageInput || pageFromInput < 1 || pageFromInput > pageMax) return;
      setPageInput("");

      if (jobsFilters.page === pageFromInput) return;
      setPage(pageFromInput);
    }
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
      <div className={styles.pagination}>
        {jobsFilters.page > 1 &&
          <div
            className={styles.page_button}
            onClick={() => setPage(jobsFilters.page - 1)}
          >
            {"<"}
          </div>
        }
        {getPages().map((n: number) =>
          <div
            className={n === jobsFilters.page
              ? `${styles.page_button} ${styles.page_button_selected}`
              : styles.page_button
            }
            key={`${n}pagepag`}
            onClick={() => setPage(n)}
          >
            {n}
          </div>
        )}
        <div
          className={styles.page_button}
        >
          <input
            className={styles.page_input}
            type="text"
            inputMode="numeric"
            maxLength={3}
            value={pageInput}
            onChange={(e) => changePageInput(e.target.value)}
            onKeyDown={(e) => changePage(e)}
            placeholder="..."
          />
        </div>
        {jobsFilters.page < pageMax &&
          <div
            className={styles.page_button}
            onClick={() => setPage(jobsFilters.page + 1)}
          >
            {">"}
          </div>
        }
      </div>
    </div>
  );
}

export default Jobs;