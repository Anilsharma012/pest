export const YouTubeSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Watch Our Pest Control Services in Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how we provide professional pest control solutions to keep your home and business pest-free
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative w-full pb-[56.25%] rounded-lg overflow-hidden shadow-lg">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/vbyEVjsBDGM?t=1s"
              title="Pest Control Services"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};
