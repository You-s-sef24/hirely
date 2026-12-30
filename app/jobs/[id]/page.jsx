import Badge from "@/components/Badge";
import { ArrowLeft, ArrowRight, Briefcase, Clock, MapPin } from "lucide-react";
import Link from "next/link";

const job = {
  _id: "1",
  title: "Product Designer",
  department: "Design",
  workMode: "Remote",
  type: "Full-time",
  description:
    "We're looking for a Product Designer to join our Design team. You'll work with a small, collaborative group that values clear communication, curiosity, and thoughtful work. You'll have real ownership from day one and the support to do your best work.",
  responsibilities: `Own projects from discovery through delivery.
Partner with teammates across disciplines to solve customer problems.
Share what you learn and help improve how we work.`,
  requirements: `Relevant experience or a portfolio that demonstrates your strengths.
Clear written communication and a collaborative approach.
Comfort working independently and asking good questions.`,
};

const sections = [
  { title: "About this role", content: job.description },
  { title: "Responsibilities", content: job.responsibilities },
  { title: "Requirements", content: job.requirements },
];

export default function JobDetailsPage() {
  return (
    <div className="flex-1 bg-gray-50 p-6">
      <div className="max-w-3xl w-full mx-auto">
        <Link
          href="/jobs"
          className="inline-flex items-center gap-1 my-4 hover:text-blue-600 transition-all"
        >
          <ArrowLeft size={15} />
          All roles
        </Link>

        <h1 className="text-2xl font-bold">{job.title}</h1>
        <div className="flex flex-wrap gap-1 mt-2 mb-8">
          <Badge logo={<Briefcase size={15} />} value={job.department} />
          <Badge logo={<MapPin size={15} />} value={job.workMode} />
          <Badge logo={<Clock size={15} />} value={job.type} />
        </div>

        <div className="flex flex-col gap-6 bg-white rounded-2xl border p-6 mb-6">
          {sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-2">
              <h2 className="text-lg font-bold">{section.title}</h2>
              <p className="text-base text-zinc-600 whitespace-pre-line">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        <div className="flex flex-col gap-4 bg-white rounded-2xl border p-6">
          <h2 className="text-lg font-bold">Interested in this role?</h2>
          <p className="text-base text-zinc-600">
            Tell us about yourself and share your CV to get started.
          </p>
          <Link
            href={`/apply/${job._id}`}
            className="flex items-center justify-center gap-1 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all p-3"
          >
            Apply for this role
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
