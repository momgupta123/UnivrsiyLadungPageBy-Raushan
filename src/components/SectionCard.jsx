export function SectionCard({ title, description, icon }) {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 fade-in-up">
      {icon && <div className="text-primary mb-4 text-3xl">{icon}</div>}
      <h3 className="text-xl font-bold mb-2 text-foreground">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{description}</p>
    </div>
  )
}
