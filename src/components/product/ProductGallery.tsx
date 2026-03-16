/** 本文件负责商品详情页的大图与缩略图切换，突出商品视觉信息。 */

interface ProductGalleryProps {
  images: string[];
  name: string;
  activeImage: string;
  onSelect: (image: string) => void;
}

const ProductGallery = ({ images, name, activeImage, onSelect }: ProductGalleryProps) => (
  <div className="space-y-4 rounded-[34px] border border-white/70 bg-white/85 p-4 shadow-[0_18px_50px_rgba(15,23,42,0.1)] backdrop-blur">
    <div className="overflow-hidden rounded-[28px] bg-slate-100">
      <img src={activeImage} alt={name} className="h-[520px] w-full object-cover" />
    </div>
    <div className="grid grid-cols-4 gap-3">
      {images.map((image) => (
        <button
          key={image}
          type="button"
          onClick={() => onSelect(image)}
          className={`overflow-hidden rounded-[22px] border transition ${
            activeImage === image ? "border-orange-400 shadow-[0_12px_32px_rgba(249,115,22,0.2)]" : "border-transparent"
          }`}
        >
          <img src={image} alt={`${name} 缩略图`} className="h-24 w-full object-cover" />
        </button>
      ))}
    </div>
  </div>
);

export default ProductGallery;
