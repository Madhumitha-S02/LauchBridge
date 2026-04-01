interface Props {
  title: string;
  value: string;
}

export default function StateCard({ title, value }: Props) {
  return (
    <div className="bg-slate-900 border border-blue-900/40 
                    p-5 rounded-xl 
                    shadow-md shadow-blue-500/10 
                    hover:shadow-blue-500/30
                    transition-all duration-300
                    h-28 flex flex-col justify-center">

      <p className="text-gray-400 text-sm">
        {title}
      </p>

      <h2 className="text-2xl font-bold text-blue-400 mt-1">
        {value}
      </h2>

    </div>
  );
}