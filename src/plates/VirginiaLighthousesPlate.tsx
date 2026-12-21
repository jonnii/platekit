"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { VIRGINIA_SERIF_DIES } from "../internal/virginiaRegistration.js";

export default function VirginiaLighthousesPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  const blue = "#172452";
  return <VariantPlate {...props} jurisdiction="Virginia" background={`url(#${id}-sky)`}>
    <defs>
      <linearGradient id={`${id}-sky`} x2=".07" y2="1">
        <stop stopColor="#586aba" /><stop offset=".3" stopColor="#8793cb" />
        <stop offset=".63" stopColor="#d2dfee" /><stop offset=".76" stopColor="#edf0e5" /><stop offset="1" stopColor="#ddd0a3" />
      </linearGradient>
      <linearGradient id={`${id}-beam`} x2="1" y2=".33">
        <stop stopColor="#fffbd6" /><stop offset=".66" stopColor="#f6f7eb" stopOpacity=".72" /><stop offset="1" stopColor="#e5e9f5" stopOpacity=".14" />
      </linearGradient>
      <linearGradient id={`${id}-light`} x1=".25" y1=".05" x2=".7" y2=".94">
        <stop stopColor="#f8fae7" /><stop offset=".37" stopColor="#e8edf5" /><stop offset="1" stopColor="#6880c5" />
      </linearGradient>
      <linearGradient id={`${id}-wall`} x2="1" y2="0">
        <stop stopColor="#a79d7d" /><stop offset=".28" stopColor="#ede5bf" /><stop offset=".71" stopColor="#e5dcb6" /><stop offset="1" stopColor="#998f70" />
      </linearGradient>
    </defs>
    <path fill="#e0d7ae" opacity=".86" d="M0 315Q72 304 99 333Q131 353 164 346L212 364 252 393Q366 373 407 400Q464 400 511 434L592 490H0Z" />
    <path fill={`url(#${id}-beam)`} d="M196 119L560 117 560 166 196 141Z" />
    <path fill={`url(#${id}-light)`} opacity=".96" d="M89 350L306 496H150Z" />
    <path fill="#6879c9" opacity=".62" d="M95 356L275 495H174Z" />
    <g stroke="#58412d" strokeWidth="3" strokeLinejoin="round">
      <path fill="#f1efe5" d="M46 190H77L92 390H35Z" />
      <path fill="#9e3d2e" stroke="none" d="M45 190H78L81 219H43ZM42 245H82L85 275H40ZM38 306H87L89 339H37Z" />
      <path fill="#93382d" d="M32 385L47 374 58 365 71 374 91 374 96 415H32Z" />
      <path fill="#222926" d="M43 188H80L82 176H44Z M45 163L61 149 77 163Z" />
      <path fill="#f4edcf" d="M49 164H74V177H49Z M58 387H67V412H58Z" />
    </g>
    <g stroke="#827b5c" strokeWidth="3">
      <path fill={`url(#${id}-wall)`} d="M127 218L156 219 166 347Q139 355 107 348Z" />
      <path fill="#827e66" d="M125 214L130 200 146 195 158 207 154 219H124Z" />
      <path d="M130 223L115 344M154 224L161 347" fill="none" />
    </g>
    <g stroke="#262724" strokeWidth="3.2" strokeLinejoin="round">
      <path fill="#f7f5e5" d="M179 156H215L231 371Q201 380 168 371Z" />
      <path fill="#21221d" d="M180 156H216L218 183H177Z M184 180H194L193 373H178Z M202 182H212L224 371H212Z M175 278H222V288H175Z M173 342H226V348H173Z" />
      <path fill="#171b18" d="M175 145H219V156H175Z M180 121L196 108 214 121Z" />
      <rect x="184" y="122" width="26" height="22" fill="#f6f2cc" />
      <path d="M173 154H221M197 123V144" fill="none" />
    </g>
    <Legend x={498} y={104} width={408} size={87} ink="#1b2880" font="serif">VIRGINIA</Legend>
    <Legend x={494} y={453} width={507} size={60} ink="#282921" font="condensed">KEEP THE LIGHTS SHINING</Legend>
    <Registration text={serial} face={VIRGINIA_SERIF_DIES} x={604} y={376} width={704}
      fontSize={Math.min(317, 2610 / Math.max(serial.length, 1))} letterSpacing={4} textAnchor="middle" fill={blue} fillRule="evenodd" />
    <rect x="14" y="14" width="972" height="474" rx="25" fill="none" stroke="#d5dce0" strokeWidth="6" />
    {props.registrationStickerAreas && <><Sticker x={43} y={65} width={98} height={30} color={blue} /><Sticker x={842} y={70} width={98} height={30} color={blue} /></>}
  </VariantPlate>;
}
