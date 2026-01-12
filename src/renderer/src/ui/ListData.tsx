import { imgURL } from "./constatns";



const getFormattedImageUrl = (relativePath: string) => {
    if (!relativePath) return ''
    return imgURL + relativePath.replace(/\\/g, '/').replace('~/', '')
  }
const ListData = (props: any) => {
  return (
    <div className="w-[320px] border border-gray-300  rounded-lg p-2 bg-black max-h-[230px] overflow-y-auto">
      {props.productLine.map((productLine: any) => (
        <div
          key={productLine.adcMastrProdlineId}
          className={`py-1 my-1  text-center cursor-pointer flex flex-row items-center gap-2  transition-all rounded-md 
            ${props.selectedItem === productLine.adcMastrProdlineId
              ? "bg-primary-ADCONNECTRED text-white" // Selected Item Style
              : "bg-gray-700 text-white hover:bg-gray-800"
            }`}
          onClick={() => { props.onChange(productLine.adcMastrProdlineId) }}
        >
          <img src={getFormattedImageUrl(productLine.adcMastrProdlineImage) } alt="Image" className="w-10 h-10 rounded-full"/>
          <p>{productLine.adcMastrProdlineName}</p> 
        </div>
      ))}
    </div>
  );
};

export default ListData;
