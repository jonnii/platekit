"use client";

import BaselinePlate, { PLATE_SANS } from "../internal/BaselinePlate.js";
import { cleanRegistration } from "../internal/Registration.js";
import { ROUNDED_DIES, StampedGroups } from "../internal/StampedSerial.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import type { PlateProps } from "../types.js";

const WISCONSIN_DIES: RegistrationFace = {
  id: "wisconsin-dies",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    A: [420, "M90 -34L200 -666H220L330 -34M115 -145H305"],
    J: [420, "M335 -666V-148C335 5 85 5 85 -148V-176"],
    2: [420, "M67 -580C98 -711 353 -691 353 -540C353 -323 67 -380 67 -99V-34H353"],
    3: [420, "M68 -583C100 -708 353 -693 353 -537V-467Q353 -350 210 -350H179M210 -350Q353 -350 353 -220V-167C353 -3 90 10 67 -129"],
    6: [420, "M294 -662Q67 -480 67 -267V-159C67 10 353 10 353 -159V-224C353 -393 67 -393 67 -224"],
  },
};

/** Seven-character plates have a shorter group to the left of the stamped dash. */
export default function WisconsinPlate(props: PlateProps) {
  const text = cleanRegistration(props.plate);
  const issued = /^[A-Z*]{3}[0-9*]{4}$/.test(text);
  return (
    <BaselinePlate {...props} registrationFace={BARLOW_CONDENSED_500} state={props.state ?? "Wisconsin"}
      name="Wisconsin"
      colors={["#c3c2bd", "#bfbdb8", "#c0bec5", "#c3bfbe", "#c7c6c3"]}
      stops={[0, .08, .5, .93, 1]}
      heading="WISCONSIN"
      headingStyle={{ font: PLATE_SANS, color: "#780e0a", size: 102, italic: true, weight: 900,
        length: 526, x: 282, y: 105, stroke: "#780e0a", strokeWidth: 3 }}
      ink="#080809"
      serial={{ custom: issued ? (
        <StampedGroups face={WISCONSIN_DIES} ink="#080809" baseline={375} size={329} weight={25} cap="square"
          left={{ x: 198, width: 316, letterSpacing: 45, text: text.slice(0, 3) }}
          right={{ x: 729, width: 462, letterSpacing: 20, text: text.slice(3) }}
          separator={<rect x="405" y="247" width="52" height="24" rx="3" stroke="none" fill="#080809" />} />
      ) : undefined }}
      footer="America's Dairyland"
      footerStyle={{ color: "#721511", y: 452, size: 64, length: 530, letterSpacing: 4, stroke: "#721511", strokeWidth: 2,
        font: "Arial, sans-serif", italic: true, weight: 700 }}
    >
      <rect x="19" y="20" width="962" height="459" rx="22" stroke="#b2b2b4" strokeWidth="4" fill="none" />
      <rect x="21" y="23" width="958" height="453" rx="20" stroke="#fff" strokeOpacity=".46" strokeWidth="3" fill="none" />
      <path d="M9 120H991" stroke="#16244d" strokeWidth="9" />
      <path d="M576 105A37 37 0 1 1 634 105H619L630 57L600 105Z" fill="#b44215" />
      <g fill="#142345">
        <path d="M646 52Q658 50 668 55L660 41Q670 43 672 55L681 58L664 57Z M682 49L704 42L717 45L726 53L710 48L699 50Z" />
        <path d="M911 87V68H930V87ZM929 80H976V83H929ZM942 72H976V75H942ZM948 70H952V89H948ZM967 70H971V89H967Z" />
      </g>
      <path fill="#0d7052" d="M679 102Q675 66 708 67Q715 51 732 56Q747 26 774 44Q785 54 798 41Q807 36 814 43L789 72L760 65L748 70L735 65L690 95Q720 75 733 83Q743 71 765 86Q794 74 808 90Q836 86 846 94Q862 88 881 94Q901 90 912 94Q923 90 939 98Q959 92 986 102Z" />
      <path fill="#911719" d="M797 77L853 34L874 47V33Q888 26 897 33V65H928V88H810V77Z" />
      <path stroke="#250f18" fill="none" strokeWidth="5" d="M795 78L852 36L878 53M812 88V73L847 46V88M878 56V34H893V86M896 68H929" />
      <path fill="#24101a" d="M826 88V74H840V88ZM861 88V68H878V88ZM851 56H859V61H851Z" />
      <path fill="#147859" d="M734 101Q748 88 771 96Q789 81 811 96Q840 78 854 97Q873 82 899 97Q921 84 934 97L971 101Z" />
    </BaselinePlate>
  );
}
