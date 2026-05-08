import { Link } from "react-router-dom";

export default function ClassCard({ cls }) {
  return (
    <div className="glass3d squircle-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden border-none group">
      <div className="relative overflow-hidden">
        <img
          src={cls.image}
          alt={cls.name}
          className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.1) 100%)' }}></div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
          <h3 className="text-white text-xl font-extrabold tracking-tight">{cls.name}</h3>
        </div>
      </div>

      <div className="p-6">
        <p className="text-neutral-600 text-sm mb-4 line-clamp-2">{cls.subtitle}</p>

        <div className="flex items-center justify-between">
          <p className="text-2xl font-black text-brand tracking-tighter">{cls.price}</p>

          <Link
            to={cls.link || `/classes/${cls.id}`}
            className="px-6 py-2.5 rounded-full font-bold bg-brand text-white hover:bg-brand-dark transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-brand/20"
          >
            BOOK NOW
          </Link>
        </div>
      </div>
    </div>
  );
}
