"use client";

export function StringListEditor({
  value,
  onChange,
  placeholder = "Tulis poin…",
}: {
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      {value.map((item, i) => (
        <div key={i} className="flex gap-2">
          <input
            className="inp"
            value={item}
            placeholder={placeholder}
            onChange={(e) => {
              const next = [...value];
              next[i] = e.target.value;
              onChange(next);
            }}
          />
          <button
            type="button"
            onClick={() => onChange(value.filter((_, j) => j !== i))}
            className="shrink-0 rounded-xl border border-border px-3 text-sm text-muted transition-colors hover:border-accent/60 hover:text-fg"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...value, ""])}
        className="text-sm font-semibold text-accent"
      >
        + Tambah
      </button>
    </div>
  );
}
