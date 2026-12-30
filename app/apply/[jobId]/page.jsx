"use client";

import CVField from "@/components/CVField";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import z from "zod";
const MAX_SIZE = 5 * 1024 * 1024;
const initialData = {
  name: "",
  email: "",
  phone: "",
  portfolioLink: "",
  githubLink: "",
  cv: null,
  consent: false,
};

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .min(3, "Full name must be at least 3 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  phone: z.string().trim().min(1, "Phone number is required"),
  portfolioLink: z
    .string()
    .trim()
    .url("Enter a full link, starting with https://")
    .or(z.literal("")),
  githubLink: z
    .string()
    .trim()
    .url("Enter a full link, like https://github.com/username")
    .or(z.literal("")),
  cv: z
    .instanceof(File, { message: "CV is required" })
    .refine((f) => f.type === "application/pdf", "CV must be a PDF file")
    .refine((f) => f.size <= MAX_SIZE, "CV must be 5MB or smaller"),
  consent: z
    .boolean()
    .refine((v) => v === true, "You must give consent to apply"),
});

export default function JobApplication() {
  const { jobId } = useParams();
  const [formData, setFormData] = useState(initialData);
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();
    const result = formSchema.safeParse(formData);
    if (!result.success) return toast.error(result.error.issues[0].message);
    router.push(`/apply/success`);
    setFormData(initialData);
  }
  
  const job = {
    _id: 1,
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
Comfort working independently and asking good questions.
`,
  };

  return (
    <div className="flex-1 bg-gray-50 p-6">
      <Link
        href={`/jobs/${jobId}`}
        className="flex items-center gap-1 my-4 cursor-pointer hover:text-blue-600 transition-all"
      >
        <ArrowLeft size={15} />
        Back to role
      </Link>

      <div>
        <h1 className="text-2xl font-bold">Apply for {job?.title}</h1>
        <p className="text-zinc-500 text-sm">
          Complete the form below to share your application.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-6 rounded-lg shadow mt-6"
      >
        <div className="flex flex-col gap-1">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            placeholder="email@example.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="123-456-7890"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="portfolio-link">Portfolio Link (optional)</Label>
          <Input
            id="portfolio-link"
            type="text"
            placeholder="https://your-portfolio-link.com"
            value={formData.portfolioLink}
            onChange={(e) =>
              setFormData({ ...formData, portfolioLink: e.target.value })
            }
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="github-link">Github Link (optional)</Label>
          <Input
            id="github-link"
            type="text"
            placeholder="https://github.com/username"
            value={formData.githubLink}
            onChange={(e) =>
              setFormData({ ...formData, githubLink: e.target.value })
            }
          />
        </div>
        <CVField
          className="sm:col-span-2"
          file={formData.cv}
          onChange={(cv) => setFormData({ ...formData, cv })}
        />

        <div className="sm:col-span-2 flex items-center gap-2">
          <Checkbox
            className="data-checked:bg-blue-600 data-checked:border-blue-600 focus-visible:ring-blue-600 transition-all"
            id="consent"
            checked={formData.consent}
            onCheckedChange={(checked) =>
              setFormData({ ...formData, consent: checked })
            }
          />
          <Label htmlFor="consent" className="text-sm">
            I consent to the use of my information to review this application.
          </Label>
        </div>

        <button
          type="submit"
          className="sm:col-span-2 rounded-md bg-blue-600  hover:bg-blue-800 py-2 text-sm font-medium text-white transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
        >
          Submit application
        </button>
      </form>
    </div>
  );
}
