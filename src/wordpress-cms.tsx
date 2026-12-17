import React from 'react';
import { fillPrices, priceOf, type PriceId } from '@/config/prices';
import { blogSlugFromParam, programSlugFromParam, legacyHref } from '@/config/urls';
declare global { interface Window { GoBrainCMS?: any; __GOBRAIN_SSR?: boolean } }
const data=()=>typeof window==='undefined'?{}:window.GoBrainCMS||{};
const ssr=()=>typeof window!=='undefined'&&window.__GOBRAIN_SSR;
export function cmsText(scope:string,key:string,fallback:string){return ssr()?`__GB_COPY_${key}__${fallback}__GB_COPY_END__`:fillPrices(data().copy?.[scope]?.[key]??fallback);}
export function cmsPrice(slug:string,fallback:string){if(ssr())return `__GB_PRICE_${slug}__${fallback}__GB_PRICE_END__`;return fallback.replace(/\d(?:[\d ]*\d)?/,priceOf(slug as PriceId).toLocaleString('pl-PL'));}
export function cmsOffer(original:any){const offer=data().offers?.[original.id];const result={...original,price:cmsPrice(original.id,original.price)};if(offer?.edited)Object.assign(result,{title:offer.title,subtitle:offer.subtitle,features:offer.features,target:offer.audience});if(offer?.payment_url)result.ctaHref=offer.payment_url;return result;}
export function cmsFaqs(original:any[]){return original.map((item,index)=>({...item,q:data().faq?.[index]?.question??item.q,a:data().faq?.[index]?.answer??item.a}));}
export function cmsBlogSlug(slug:string|undefined){return data().blogSlugs?.[slug||'']||blogSlugFromParam(slug);}
export function cmsProgramSlug(slug:string){return data().programSlugs?.[slug]||programSlugFromParam(slug);}
export function cmsHref(href:string){return data().routes?.[href]||legacyHref(href);}
export function cmsBlogBody(article:any,render:()=>React.ReactNode){const value=data().blog?.[article.slug];if(value?.edited)return <div dangerouslySetInnerHTML={{__html:value.html}}/>;return <>{ssr()?`__GB_BLOG_${article.slug}__`:null}{render()}{ssr()?'__GB_BLOG_END__':null}</>;}
export function cmsProgramBody(program:any,render:()=>React.ReactNode){const value=data().programs?.[program.slug];if(value?.edited)return <div dangerouslySetInnerHTML={{__html:value.html}}/>;return <>{ssr()?`__GB_PROGRAM_${program.slug}__`:null}{render()}{ssr()?'__GB_PROGRAM_END__':null}</>;}
