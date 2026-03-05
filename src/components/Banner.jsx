import "./Banner.css";
import vector1 from "../assets/vector1.png";
import vector2 from "../assets/vector1.png";

const Banner = ({ inProgressCount, resolvedCount }) => {
  return (
    <section className="banner">
      <div className="banner-card banner-inprogress">
        <img src={vector1} className="banner-vec banner-vec-left" alt="" aria-hidden="true" />
        <img src={vector2} className="banner-vec banner-vec-right" alt="" aria-hidden="true" />
        <p className="banner-label">In-Progress</p>
        <h2 className="banner-count">{inProgressCount}</h2>
      </div>
      <div className="banner-card banner-resolved">
        <img src={vector1} className="banner-vec banner-vec-left" alt="" aria-hidden="true" />
        <img src={vector2} className="banner-vec banner-vec-right" alt="" aria-hidden="true" />
        <p className="banner-label">Resolved</p>
        <h2 className="banner-count">{resolvedCount}</h2>
      </div>
    </section>
  );
};

export default Banner;
