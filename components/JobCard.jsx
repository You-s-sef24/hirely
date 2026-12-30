import { ArrowRight, Briefcase, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import Badge from "./Badge";
import { formatDate } from "@/lib/formatDate";

export default function JobCard({ job }) {
  return (
    <div className="flex flex-col bg-white p-5 shadow-2xl rounded-sm hover:shadow-md border transition-all">
      <h2 className="font-bold text-xl">{job?.title}</h2>
      <div className="flex flex-wrap gap-1 mt-2 mb-8">
        <Badge logo={<Briefcase size={15} />} value={job?.department} />
        <Badge logo={<MapPin size={15} />} value={job?.workMode} />
        <Badge logo={<Clock size={15} />} value={job?.type} />
      </div>

      <div className="flex justify-between items-center mt-auto">
        <p className="text-sm text-zinc-500">
          {" "}
          Posted on {formatDate(job?.datePosted)}
        </p>
        <Link
          className="text-base flex items-center justify-center text-blue-600 hover:bg-blue-50 rounded-lg gap-1 p-2 transition-all"
          href={`/jobs/${job?._id}`}
        >
          View role
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
