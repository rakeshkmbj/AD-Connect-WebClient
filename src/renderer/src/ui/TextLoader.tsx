

export const TextLoader = ({ text, isloading }:any) => {
  return (
    <button className="btn btn-outlinev my-5">
      {isloading && <span className="loading loading-spinner"></span>}
      {text}
    </button>
  );
};
