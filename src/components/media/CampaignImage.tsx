import { memo, type ImgHTMLAttributes } from 'react';
import { type CampaignPhoto, fallback } from '@/data/images';
import { cn } from '@/lib/utils';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>,'src'|'srcSet'|'alt'> & {photo:CampaignPhoto; decorative?:boolean};
export const CampaignImage=memo(function CampaignImage({photo,decorative,className,onLoad,onError,loading='lazy',sizes='(max-width:767px) 85vw, (max-width:1023px) 45vw, 30vw',...props}:Props){
 return <picture className="campaign-picture">{photo.mobile&&<source media="(max-width:767px)" srcSet={photo.mobile} sizes={sizes}/>}<img {...props} src={photo.src} srcSet={photo.srcSet} sizes={sizes} alt={decorative?'':photo.alt} width={photo.width} height={photo.height} loading={loading} decoding="async" className={cn('campaign-photo',className)} onLoad={e=>{onLoad?.(e);}} onError={e=>{const img=e.currentTarget;if(img.dataset['fallback'])return;img.dataset['fallback']='true';img.closest('picture')?.querySelectorAll('source').forEach(source=>source.remove());img.removeAttribute('srcset');img.src=fallback;onError?.(e);}}/></picture>;
});
export function CollectionPhoto({photo}:{photo:CampaignPhoto}){
 return <div className="collection-photo-frame"><div className="collection-parallax"><CampaignImage photo={photo} sizes="(max-width:767px) 85vw, (max-width:1023px) 45vw, (max-width:1440px) 24vw, 330px"/></div><div className="collection-overlay"/><div className="photo-finish"/></div>;
}
