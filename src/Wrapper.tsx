import "./index.css";

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  return <div className="remote">{children}</div>;
};

export default Wrapper;
