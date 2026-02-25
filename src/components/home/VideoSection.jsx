export default function VideoSection() {
  return (
    <section className="w-full bg-[#f5f5f5] py-16">

      <div className="w-full px-6">

        <div className="relative w-full overflow-hidden rounded-lg shadow-lg">

          <iframe
            className="w-full h-[500px] md:h-[600px]"
            src="https://www.youtube.com/embed/CtxY3eKChro"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />

        </div>

      </div>

    </section>
  );
}