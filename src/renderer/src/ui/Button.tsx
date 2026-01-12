export const Button = (props: any) => {
  const { title, onClick, className = '' } = props;

  return (
    <button
      type="submit"
      className={`btn btn-sm sm:btn-md bg-black hover:bg-primary-ADCONNECTRED text-white ${className}`}

      onClick={onClick}
    >
      {title}
    </button>
  );
};
