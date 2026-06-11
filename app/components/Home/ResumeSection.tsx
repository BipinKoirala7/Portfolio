import { useShallow } from "zustand/shallow";
import usePortfolioDataStore from "~/data/zustand";

function ResumeSection() {
  const resume = usePortfolioDataStore(
    useShallow((state) => state.user.resume),
  );
  return (
    <div className="min-h-50 flex items-center justify-center">
      <p className="text-h3 font-bold">
        Check Out my
        <a
          href="https://plwrqthhxlzvzxopfmby.supabase.co/storage/v1/object/sign/Files/Resume_1.pdf?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV81OWQ1MmE0Yi1lM2ViLTRmYjQtOTYzOS0wNGUyNDhkNzkyNzYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJGaWxlcy9SZXN1bWVfMS5wZGYiLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzgxMTY5OTA1LCJleHAiOjE4MTI3MDU5MDV9.b-nyi-4m668svBqDXKfKeQJZDdGuBpHfBaGsRab-xl8"
          target="_blank"
          className="text-accent-2 border-b-4 border-text-accent-2 px-1 ml-1"
        >
          resume
        </a>
      </p>
    </div>
  );
}

export default ResumeSection;
