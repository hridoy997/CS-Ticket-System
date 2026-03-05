import "./Banner.css";

const Banner = ({ inProgressCount, resolvedCount }) => {
  return (
    <section className="banner">
      <div className="banner-card banner-inprogress">
        <p className="banner-label">In-Progress</p>
        <h2 className="banner-count">{inProgressCount}</h2>
      </div>
      <div className="banner-card banner-resolved">
        <p className="banner-label">Resolved</p>
        <h2 className="banner-count">{resolvedCount}</h2>
      </div>
    </section>
  );
};

export default Banner;
