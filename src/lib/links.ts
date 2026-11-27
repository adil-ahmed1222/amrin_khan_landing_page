import { fallback } from "@/data/images";
// amrinkhan.com sends X-Frame-Options: SAMEORIGIN, so it can't load inside a frame
// (such as the editor preview). External links must open in a new top-level tab.
export const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
export const extIf = (href: string) => (/^https?:\/\//.test(href) ? ext : {});

/** Replace a failed photo with a neutral textile editorial image. */
export const onImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const img=e.currentTarget;
  if(img.dataset['fallback'])return;
  img.dataset['fallback']="true";
  img.closest("picture")?.querySelectorAll("source").forEach(source=>source.remove());
  img.removeAttribute("srcset");
  img.src=fallback;
};
