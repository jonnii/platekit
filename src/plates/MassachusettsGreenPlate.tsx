"use client";

import { useId } from "react";
import VariantPlate, { Serial, Stamp } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";

const green = "#236c38";
const greenDies: RegistrationFace = { id: "massachusetts-green", glyphs: {
  ...BEBAS_NEUE_400.glyphs,
  1: [453, "M121 -617Q192 -640 247 -700H325V0H213V-540H121Z"],
  2: [453, "M66 -496C65 -618 128 -711 239 -711C342 -711 407 -637 407 -530C407 -421 353 -308 267 -191L203 -101H403V0H66V-103L185 -268Q292 -419 292 -528Q292 -621 239 -621Q173 -621 180 -496Z"],
  3: [453, "M78 -509C78 -638 144 -710 242 -710C337 -710 397 -634 397 -516Q397 -401 340 -362Q410 -330 410 -213C410 -79 347 8 241 8C135 8 67 -76 69 -206H178Q178 -85 242 -85Q300 -85 300 -216Q300 -312 228 -312H192V-413H219Q286 -413 286 -516Q286 -616 239 -616Q181 -616 184 -509Z"],
  A: [453, "M48 0L170 -700H305L425 0H310L287 -150H182L159 0Z M194 -251H274L239 -548H228Z"],
  B: [453, "M85 0V-700H220C343 -700 419 -635 419 -517Q419 -408 341 -364Q429 -318 429 -190C429 -60 356 0 239 0Z M196 -413H221Q306 -413 306 -511Q306 -600 226 -600H196Z M196 -101H232Q316 -101 316 -204Q316 -312 230 -312H196Z"],
  C: [453, "M115 -504C115 -643 178 -715 292 -715C404 -715 455 -634 455 -503V-471H345V-527Q345 -618 291 -618Q234 -618 234 -524V-179Q234 -82 292 -82Q345 -82 345 -177V-250H455V-191C455 -60 405 9 291 9C178 9 115 -66 115 -200Z"],
}};

export default function MassachusettsGreenPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  const dot = <circle cx="489" cy="277" r="15" fill={green} stroke="#d7ddd1" strokeWidth="3" />;
  return <VariantPlate {...props} jurisdiction="Massachusetts" background={`url(#${id}-metal)`}>
    <defs>
      <linearGradient id={`${id}-metal`} x1=".17" y1=".08" x2=".61" y2=".93">
        <stop stopColor="#eeefec" /><stop offset=".48" stopColor="#eceeea" /><stop offset="1" stopColor="#e6e7e3" />
      </linearGradient>
      <linearGradient id={`${id}-green`} x2="1" y2=".87">
        <stop stopColor="#347666" /><stop offset=".46" stopColor="#245c36" /><stop offset="1" stopColor="#275e40" />
      </linearGradient>
    </defs>
    <rect x="20" y="21" width="962" height="456" rx="26" fill="none" stroke={`url(#${id}-green)`} strokeWidth="6" />
    <path d="M30 456V52Q30 31 52 31H954Q972 31 972 52M30 456Q31 469 49 469H955" fill="none" stroke="#f7faf3" strokeOpacity=".84" strokeWidth="4" />
    <Stamp text="MASSACHUSETTS" top={78} height={53} width={632} ink={green} weight={85} />
    {/^[A-Z0-9*]{6}$/.test(serial) ? <>
      <Registration face={greenDies} text={serial.slice(0, 3)} x={250} y={395} fontSize={318}
        width={434} textAnchor="middle" fill={green} fillRule="evenodd" />
      {dot}
      <Registration face={greenDies} text={serial.slice(3)} x={720} y={393} fontSize={318}
        width={461} textAnchor="middle" fill={green} fillRule="evenodd" />
    </> : <Serial plate={props.plate} ink={green} start={54} end={946} top={173} bottom={390}
      weight={32} square gap={[468, 532]} separator={dot} />}
  </VariantPlate>;
}
