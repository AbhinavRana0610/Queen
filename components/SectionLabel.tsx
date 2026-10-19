export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="label-sm text-taupe inline-flex items-center gap-3">
      <span className="w-8 h-[1px] bg-taupe inline-block" />
      {children}
    </span>
  );
}
