type StickyHeaderProps = {
  children: React.ReactNode;
};

export function StickyHeader({ children }: StickyHeaderProps) {
  return (
    <p className="text-3xl font-bold backdrop-blur-sm z-10 py-6">{children}</p>
  );
}
