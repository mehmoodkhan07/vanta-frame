import { connectToDatabase, Testimonial } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { TestimonialRowActions } from './TestimonialRowActions';
import { NewTestimonialModal } from './NewTestimonialModal';

export const dynamic = 'force-dynamic';

export default async function AdminTestimonialsPage() {
  await requireAuth('testimonials:manage');
  await connectToDatabase();

  const testimonials = await Testimonial.find().sort({ sortOrder: 1, createdAt: -1 }).lean();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Client Testimonials & Quotes
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage verified client endorsements with confirmed consent flags
          </p>
        </div>

        <NewTestimonialModal />
      </div>

      <div className="bg-[#101728] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0A0F1D] border-b border-white/10 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Client Name & Role</th>
                <th className="py-3.5 px-4">Endorsement Quote</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {testimonials.map((t: any) => (
                <tr key={t._id.toString()} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-semibold text-white">
                    <div>{t.name}</div>
                    <div className="text-[11px] text-slate-400 font-normal">
                      {t.role} • {t.company}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-slate-300 max-w-md">
                    <p className="italic line-clamp-2">“{t.quote}”</p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      {t.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <TestimonialRowActions
                      id={t._id.toString()}
                      testimonial={{
                        id: t._id.toString(),
                        name: t.name,
                        role: t.role,
                        company: t.company,
                        quote: t.quote,
                        rating: t.rating,
                        avatarUrl: t.avatarUrl,
                        isFeatured: t.isFeatured,
                        status: t.status,
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
