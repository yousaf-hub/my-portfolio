import { services } from "@/data";

const Services = () => {
  return (
    <section id="services" className="w-full py-20">
      <h1 className="heading">
        What I can <span className="text-purple">build for you</span>
      </h1>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((item) => (
          <div
            key={item.id}
            className="rounded-3xl border border-white/[0.1] p-6 md:p-8 flex flex-col gap-3"
            style={{
              background:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
            }}
          >
            <h2 className="text-xl md:text-2xl font-bold text-white">
              {item.title}
            </h2>
            <p className="text-white-100 text-sm md:text-base">{item.des}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
