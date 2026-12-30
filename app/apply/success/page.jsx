import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="flex items-center justify-center flex-1 bg-gray-50 p-6">
      <div className="flex flex-col items-center justify-center gap-4 max-w-md w-full text-center border bg-white rounded-2xl p-6">
        <span className="bg-green-100 rounded-full p-3">
          <Check className="text-green-500" size={48} />
        </span>
        <h1 className="text-2xl font-bold">Application received</h1>
        <p className="text-zinc-500 text-center">
          Thank you for your application. We will review your submission and get
          back to you soon.
        </p>
        <Link
          href={"/jobs"}
          className="flex items-center gap-1 text-white bg-blue-600 hover:bg-blue-800 cursor-pointer rounded p-2 transition-all"
        >
          Back to careers
          <ArrowRight size={22}/>
        </Link>
      </div>
    </div>
  );
}
