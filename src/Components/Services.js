import Title from "./Title.js";
import { servicesInfo } from "../data.js";

const Services = () => {
  return (
    <section className="section services" id="services">
      <Title fTitle="our" lTitle="services" />
      <div className="section-center services-center">
        {servicesInfo.map((service) => {
          const { id, title, icon, text } = service;
          return (
            <article className="service" key={id}>
              <span className="service-icon">
                <i className={icon}></i>
              </span>
              <div className="service-info">
                <h4 className="service-title">{title}</h4>
                <p className="service-text">{text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
export default Services;
