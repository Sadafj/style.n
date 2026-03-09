export default function CategoryCard({ title, image }) {
  return (
    <div className="rounded-2xl overflow-hidden shadow hover:shadow-lg transition bg-white">
      <img src={image} alt={title} className="h-40 w-full object-cover" />
      <div className="p-4 text-center font-semibold">{title}</div>
    </div>
  );
}
