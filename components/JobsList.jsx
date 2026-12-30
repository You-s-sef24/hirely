import JobCard from "./JobCard";
const jobs = [
  {
    _id: "1",
    title: "Software Engineer",
    department: "Engineering",
    workMode: "Hybrid",
    type: "Full-time",
    datePosted: "2023-06-01",
  },
  {
    _id: "2",
    title: "Product Designer",
    department: "Design",
    workMode: "Remote",
    type: "Full-time",
    datePosted: "2023-06-01",
  },
];

export default function JobsList({ search = "" }) {
  const query = search.trim().toLowerCase();

  const filteredJobs = jobs
    ?.filter((job) => job?.title.toLowerCase().includes(query))
    .map((job) => {
      return <JobCard job={job} key={job._id} />;
    });

  return (
    <div className="flex flex-col gap-2">
      <p className="text-zinc-500 my-3">{filteredJobs.length} role(s)</p>
      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredJobs}
        </div>
      ) : (
        <p className="text-zinc-500">No roles match your search.</p>
      )}
    </div>
  );
}
