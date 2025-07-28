import React from "react";
import Partner1 from "../../assets/images/partner1.png";
import Partner2 from "../../assets/images/partner2.png";
import Partner3 from "../../assets/images/partner3.png";
import Partner4 from "../../assets/images/partner4.png";
import Partner5 from "../../assets/images/partner5.png";
import Partner6 from "../../assets/images/partner6.png";
import Partner7 from "../../assets/images/partner7.png";
import Partner8 from "../../assets/images/partner8.png";
import Partner9 from "../../assets/images/partner9.png";
import Partner10 from "../../assets/images/partner10.png";
import Partner11 from "../../assets/images/partner11.png";

const PartnersSection = () => {
  const partners = [
    { id: 1, name: "Alt School", logo: Partner1 },
    { id: 2, name: "University Logo", logo: Partner2 },
    { id: 3, name: "AptechAfrica", logo: Partner3 },
    { id: 4, name: "DUT", logo: Partner4 },
    { id: 5, name: "GUC", logo: Partner5 },
    { id: 6, name: "University of Nairobi", logo: Partner6 },
    { id: 7, name: "GOMYCODE", logo: Partner7 },
    { id: 8, name: "University Logo", logo: Partner8 },
    { id: 8, name: "University Logo", logo: Partner9 },
    { id: 8, name: "University Logo", logo: Partner10 },
    { id: 8, name: "University Logo", logo: Partner11 },
  ];

  return (
    <section className="py-16 bg-white md:px-6 lg:px-[5rem]">
      <div className="mx-auto px-4 md:px-8">
        <div className="flex gap-8 flex-col md:flex-row md:items-start">
          {/* Left side - Text content */}
          <div className=" mb-10 md:mb-0">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Digicademic Partners
            </h2>
            <div className="w-16 h-1 bg-green-600 mb-6"></div>
            <p className="text-gray-700">
              We collaborate with leading universities, companies, and <br />
              organisations across Africa
            </p>
          </div>

          {/* Right side - Partner logos grid */}
          <div className="">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className="bg-white rounded-lg shadow shadow-[#56799126] p-6 flex items-center justify-center h-32"
                >
                  <img
                    key={partner.id}
                    src={partner.logo}
                    alt={partner.name}
                    className="h-14 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
