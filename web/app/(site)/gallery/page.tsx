import type { Metadata } from 'next';
import GalleryGrid from '@/components/GalleryGrid';
import { getGallery } from '@/lib/public-api';

export const metadata: Metadata = { title: 'Gallery' };

export default async function GalleryPage() {
  const items = await getGallery();
  return (
    <>
      <section className="border-b border-edge bg-glow pb-10 pt-20">
        <div className="wrap">
          <div className="eyebrow">Inside the gym</div>
          <h1 className="display text-[clamp(3rem,8vw,6rem)]">
            The <span className="text-brand">gallery</span>
          </h1>
          <p className="lead mt-4">Sweat, steel and celebrations, straight from the floor.</p>
        </div>
      </section>
      <section className="py-24">
        <div className="wrap">
          {items.length > 0 ? (
            <GalleryGrid items={items} />
          ) : (
            <>
              <div className="columns-1 gap-4 sm:columns-2 lg:columns-3" aria-hidden="true">
                {Array.from({ length: 9 }, (_, i) => (
                  <div
                    key={i}
                    className={`mb-4 grid break-inside-avoid place-items-center border border-edge bg-hatch ${
                      ['h-[300px]', 'h-[190px]', 'h-[220px]'][i % 3]
                    }`}
                  >
                    <span className="font-display text-2xl font-extrabold uppercase tracking-[0.2em] text-edge">C-FIT</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 border border-dashed border-edge p-12 text-center text-mute">
                Photos from the floor are coming soon.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
