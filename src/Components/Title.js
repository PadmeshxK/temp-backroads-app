const Title = ({fTitle,lTitle}) => {
  return (
    <div className="section-title">
      <h2>
        {fTitle} <span>{lTitle}</span>
      </h2>
    </div>
  );
}
export default Title