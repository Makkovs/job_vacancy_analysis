import { useEffect, useState } from "react";

import { fetchJobs } from "../../http/jobs";
import type { JobType } from "../../types/jobs";

import Job from "./Job/Job";
import Filters from "./Filters/Filters";
import JobsList from "./JobsList/JobsList";
import Loading from "../components/Loading/Loading";

import styles from "./jobs.module.css";

const Jobs = () => {

  const [jobs, setJobs] = useState<JobType[]>([]);
  const [selectedJob, setSelectedJob] = useState<JobType>();
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [pageInput, setPageInput] = useState<string>("");

  function refreshJobs() {
    setLoading(true);
    fetchJobs({ page: page, page_size: 10 }).then((data) => {
      if (data) {
        setJobs(data);
        setSelectedJob(data[0]);
      }
      setLoading(false);
    });
  }

  function getPages() {
    const startsFrom = Math.max(1, page - 2);
    return Array.from({ length: 4 }, (_, i) => i + startsFrom);
  }

  function changePageInput (value: string) {
    if (/^\d{0,3}$/.test(value)) {
        setPageInput(value);
    }
  }

  function changePage (e: React.KeyboardEvent) {
    if (e.key === "Enter"){
      const pageFromInput = Number(pageInput);
      if (!pageInput || pageFromInput < 1) return;
      setPageInput("");

      if (page === pageFromInput) return;
      setPage(pageFromInput);
    }
  }

  useEffect(() => {
    refreshJobs()
  }, [page]);

  return (
    <div className={styles.wrapper}>
      <Job job={selectedJob} />
      <Filters />
      {loading && <Loading />}
      <JobsList
        jobs={jobs}
        selectedJobId={selectedJob?.id || -1}
        setSelectedJob={setSelectedJob}
      />
      <div className={styles.pagination}>
        <div
          className={styles.page_button}
          onClick={() => setPage(Math.max(1, page - 1))}
        >
          {"<"}
        </div>
        {getPages().map((n: number) =>
          <div 
            className={n === page 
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
        <div
          className={styles.page_button}
          onClick={() => setPage(page + 1)}
        >
          {">"}
        </div>
      </div>
    </div>
  );
}

export default Jobs;