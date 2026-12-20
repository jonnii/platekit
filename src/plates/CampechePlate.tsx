"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Flower, Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function CampechePlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Campeche">
    <path fill="#8b2251" d="M0 430L191 457L248 433L329 454L380 420L502 439L656 399L710 433L826 399L918 435L1000 410V500H0Z" />
    <path d="M0 475Q303 427 501 479T1000 465" stroke="#da616e" strokeWidth="16" fill="none" />
    <Flower x={929} y={367} ink="#952a56" />
    <Legend y={82} width={315} size={55} ink="#9a1941">CAMPECHE</Legend>
    <Legend y={114} width={180} size={20} ink="#9b1737">¡ALMA DE MÉXICO!</Legend>
    <Legend y={378} width={325} size={22} ink="#251728">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={84} y={404} ink="#998866" />
  </MexicoPassenger>;
}
