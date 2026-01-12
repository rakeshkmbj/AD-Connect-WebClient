export const OttChannlesCard = ({ product }) => {
  return (
    <div className="h-[200px] flex-col w-full flex justify-center  rounded-lg overflow-hidden transition-shadow hover:cursor-pointer hover:border hover:border-red-400 hover:shadow-lg">
      <img src={product.uri} className="h-full w-full object-cover" />
      <h1 className="font-bold">{product.title}</h1>
    </div>
  )
}
