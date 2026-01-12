import { useNavigate } from "react-router-dom";

export const CartoonCard = (props: any) => {
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col"
      onClick={() =>
        navigate('/ADConnectHome/CartoonHomePage', {
          state: {
            product: props.product, // Pass the product details
            additionalData: "Some extra data", // Add any additional data
          },
        })
      }
    >
      <img
        src={props.product.thumbnail}
        className="w-[300px] h-[200px] shadow-sm rounded"
        alt={props.product.title}
      />
      <h1 className="font-bold">{props.product.title}</h1>
    </div>
  );
};
