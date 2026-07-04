import { AlertCircle } from "lucide-react";

/**
 * حقل فورم موحّد: عنوان + input/textarea + رسالة خطأ.
 * يوحّد شكل الـ border/focus بدل تكراره inline في كل شاشة.
 */
export default function FormField({
  label,
  error,
  as = "input",
  className = "",
  dir,
  ...props
}) {
  const Tag = as;
  const borderColor = error ? "#F87171" : props.value ? "#0A0A0A" : "#E8E8E8";
  return (
    <div className="animate-slide-up">
      {label && <label className="text-sm font-semibold text-gray-700 block mb-2">{label}</label>}
      <Tag
        dir={dir}
        {...props}
        className={`w-full border-2 rounded-xl px-4 py-3.5 text-gray-900 placeholder-gray-300 focus:outline-none transition-colors ${
          as === "textarea" ? "resize-none" : ""
        } ${className}`}
        style={{ borderColor }}
      />
      {error && (
        <p className="flex items-center gap-1.5 text-red-500 text-xs font-semibold mt-1.5 animate-slide-up">
          <AlertCircle size={13} /> {error}
        </p>
      )}
    </div>
  );
}
