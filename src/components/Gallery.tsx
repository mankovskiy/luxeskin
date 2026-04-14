interface GalleryItem {
  title: string;
  before: string;
  after: string;
}

const galleryItems: GalleryItem[] = [
  {
    title: 'Skin Rejuvenation',
    before: 'https://images.pexels.com/photos/3784430/pexels-photo-3784430.jpeg?auto=compress&cs=tinysrgb&w=300',
    after: 'https://images.pexels.com/photos/3807590/pexels-photo-3807590.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    title: 'Acne Treatment',
    before: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=300',
    after: 'https://images.pexels.com/photos/3806217/pexels-photo-3806217.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    title: 'Wrinkle Reduction',
    before: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=300',
    after: 'https://images.pexels.com/photos/3768996/pexels-photo-3768996.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
];

function toWebP(url: string) {
  return url + '&fm=webp';
}

function GalleryImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <picture>
      <source srcSet={toWebP(src)} type="image/webp" />
      <img
        src={src}
        alt={alt}
        className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
        loading="lazy"
        width="300"
        height="256"
        decoding="async"
      />
    </picture>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-light text-accent mb-4 tracking-tight">
            Before &amp; After
          </h2>
          <p className="text-lg text-accent/60 font-light max-w-2xl mx-auto">
            Real results from our clients. Results vary by individual and treatment type.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <div key={index} className="space-y-4 animate-slideUp" style={{ animationDelay: `${index * 100}ms` }}>
              <div>
                <h3 className="text-lg font-light text-accent mb-4">{item.title}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="overflow-hidden rounded-lg">
                    <GalleryImage src={item.before} alt={`Before ${item.title} treatment at Luminé`} />
                    <p className="text-xs text-accent/60 font-light text-center mt-2">Before</p>
                  </div>
                  <div className="overflow-hidden rounded-lg">
                    <GalleryImage src={item.after} alt={`After ${item.title} treatment at Luminé`} />
                    <p className="text-xs text-accent/60 font-light text-center mt-2">After</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
