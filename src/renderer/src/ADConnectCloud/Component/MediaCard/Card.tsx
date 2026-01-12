const Card = (props:any) => {
  return (
    <div className=" w-[300px] hover:shadow-2xl hover:shadow-black hover:scale-105 ">
      <img
        src={props.product.uri} // Assuming each item has an image URL
        alt={props.product.title}
        className="rounded-t-lg w-56 h-32 object-center "
      />
      <div className=""><h3 className="font-bold text-pretty  text-white">{props.product.title}</h3></div>
    </div>
  )
}

export default Card
