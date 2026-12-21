"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganPatrioticPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="cause" footer="Proud To Be An American" color="#b32227" width={501} size={35}>
    <path fill="#0864a2" d="M35 180L69 165L97 143L118 138Q94 158 94 170L103 164L116 167L129 183L147 188L160 177L198 171L197 185L220 188L230 208L192 204L152 213L136 229L90 203L46 193Z
      M95 229L114 220L151 237L178 232L199 215L247 236L257 262L252 289L233 303L235 315L247 317L259 299L275 297L282 304L285 365L274 362L248 405H130Q169 353 132 309Z" />
    <path fill="#faf9f6" d="M48 295Q92 238 124 264C183 319 134 167 209 245L236 326C174 283 207 391 149 316Q128 293 55 354Z" />
    <path fill="#083c75" d="M36 234L71 197L110 211L138 272Q104 236 47 300Z" />
    {Array.from({ length: 5 }, (_, row) => <path key={row} fill="none" stroke="#e7ecf0" strokeWidth="3" strokeDasharray="3 7"
      transform={`translate(${row * 2} ${row * 10})`} d="M42 241Q83 187 109 217" />)}
    {Array.from({ length: 3 }, (_, row) => <path key={row} fill="none" stroke="#a9322d" strokeWidth="6"
      transform={`translate(${row * 2} ${row * 19})`} d="M49 315C82 303 102 254 139 280C202 333 161 221 229 280" />)}
    <path fill="none" stroke="#a9322d" strokeWidth="5" d="M120 227Q145 252 157 235T190 228M124 244Q150 269 164 250T202 245M128 260Q155 285 169 265T215 262" />
  </MichiganSpecialty>;
}
