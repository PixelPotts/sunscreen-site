export default function TrustBar() {
  const items = [
    { icon: "★★★★★", text: "200+ 5-Star Reviews" },
    { icon: "✓", text: "Licensed & Insured" },
    { icon: "✓", text: "10-Year Warranty" },
    { icon: "✓", text: "BBB A+ Rated" },
  ];

  return (
    <div className="bg-primary text-white py-3">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm">
        {items.map((item) => (
          <span key={item.text} className="flex items-center gap-1.5">
            <span className="text-accent">{item.icon}</span>
            <span>{item.text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
