import { HomePageAdvertisement } from "@renderer/ADConnectCloud/Component/carousel/HomePageAdvertisement"
import { CartoonproductLine } from "@renderer/ADConnectCloud/Component/productLine/Cartoon/CartoonproductLine"
import { OttChannels } from "@renderer/ADConnectCloud/Component/productLine/OttChanels/OttChannels"
import { SpritualChannles } from "@renderer/ADConnectCloud/Component/productLine/Spritual/SpritualChannlels"
import { Verticals } from "@renderer/ADConnectCloud/Component/verticals/Verticals"

export const OttHomePage = () => {
  return (
    <div className="space-y-6"> {/* Added spacing between sections */}
      {/* Advertisement Section */}
      <div>
        <HomePageAdvertisement />
      </div>

      {/* OTT Channels Section */}
      <div id="ottChanels">
        <OttChannels />
      </div>

      {/* Other Product Lines */}
      <div className="space-y-4">
        <SpritualChannles />
        <Verticals />
        <CartoonproductLine />
      </div>
    </div>
  )
}
