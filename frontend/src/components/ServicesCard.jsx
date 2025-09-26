import { FaLaptopCode, FaPaintBrush, FaChartLine } from "react-icons/fa";

function ServicesCard() {
  const services = [
    {
      icon: <FaLaptopCode className="text-4xl text-blue-600 mb-4" />,
      title: "Web Development",
      description: "We create modern, responsive, and scalable websites.",
    },
    {
      icon: <FaPaintBrush className="text-4xl text-purple-600 mb-4" />,
      title: "UI/UX Design",
      description: "Designing clean and user-friendly interfaces.",
    },
    {
      icon: <FaChartLine className="text-4xl text-green-600 mb-4" />,
      title: "SEO & Marketing",
      description: "Helping your business grow online effectively.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          🚀 Our <span className="text-blue-600">Services</span>
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              {service.icon}
              <h3 className="font-semibold text-xl mb-3 text-gray-800">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesCard;
