"use client";

import type { PlateProps } from "../types.js";
import VariantPlate, { Serial, Stamp } from "../internal/VariantPlate.js";
import { NewMexicoLegends } from "../internal/NewMexicoLegends.js";

const yellow = "#ffea12";

export default function NewMexicoChilePlate(props: PlateProps) {
  return <VariantPlate {...props} jurisdiction="New Mexico" background="#201e20">
    <rect x="12" y="12" width="976" height="476" rx="22" fill="none" stroke={yellow} strokeWidth="8" />
    <Stamp text="CHILE CAPITAL OF THE WORLD" top={44} width={548} height={28} weight={101} ink={yellow} />
    <g strokeLinejoin="round">
      <path fill="#9e1d2c" stroke="#d64940" strokeWidth="3" d="M87 132Q131 78 151 140C164 186 148 206 197 255L253 319Q259 338 225 325C182 300 136 280 106 235Z" />
      <path fill="#d62f31" d="M112 131C156 90 142 181 163 224L225 295L175 257L119 196Z" />
      <path fill="#ff8d68" d="M109 136Q137 96 145 181Q126 129 109 136M158 214Q178 247 211 276Q164 245 158 214" />
      <path fill="#1c713b" d="M102 129Q89 87 116 62Q107 99 117 117L135 126L109 122L88 141Z" />
      <path fill="#40863f" stroke="#86b747" strokeWidth="3" d="M64 144C22 147 26 184 41 219C69 270 162 335 229 337Q247 334 230 322C172 280 141 222 118 164Q102 129 64 144Z" />
      <path fill="#9bc842" d="M59 157Q93 129 108 166Q130 244 207 308L114 252L64 216Z" />
      <path fill="#dce599" d="M49 161L82 176L91 203L110 213L105 232Q142 273 202 311L91 237L85 212L68 209Z" />
      <path fill="#185934" stroke="#559458" strokeWidth="5" d="M48 158L66 145Q35 83 60 77Q50 101 76 140L101 153L78 149L65 166L66 151Z" />
    </g>
    <Serial plate={props.plate} ink={yellow} top={103} bottom={333} start={264} end={987} square weight={28} />
    <NewMexicoLegends red="#c6222c" green="#008957" chile />
  </VariantPlate>;
}
