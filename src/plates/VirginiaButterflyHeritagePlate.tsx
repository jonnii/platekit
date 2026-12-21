"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { VIRGINIA_SPECIALTY_DIES } from "../internal/virginiaSpecialtyRegistration.js";

function TigerSwallowtail({ id }: { id: string }) {
  const gold = `url(#${id}-gold)`;
  return <g aria-label="Eastern tiger swallowtail" strokeLinejoin="round">
    <defs>
      <linearGradient id={`${id}-gold`} x1=".16" y1=".13" x2=".81" y2=".88">
        <stop stopColor="#fbeb43" /><stop offset=".49" stopColor="#e9d332" /><stop offset="1" stopColor="#9c7e19" />
      </linearGradient>
      <linearGradient id={`${id}-black`} x1=".17" y1=".11" x2=".77" y2=".86">
        <stop stopColor="#24221b" /><stop offset=".6" stopColor="#101018" /><stop offset="1" stopColor="#080a0d" />
      </linearGradient>
    </defs>

    {/* The right forewing rises behind the nearer, more steeply folded wing. */}
    <path fill={`url(#${id}-black)`} d="M834 224Q834 202 854 184Q870 162 886 153Q894 148 901 154Q907 163 906 183L909 198 906 210 909 217 908 244Q907 254 895 265Q882 280 874 310L854 324 840 275Z" />
    <path fill={gold} d="M841 225Q842 206 858 188Q876 164 886 160Q890 165 888 176L889 198 886 229Q889 246 883 267Q875 285 873 299L861 306 852 278Z" />
    <path fill="#202015" d="M845 207Q851 203 854 207L864 217 866 226 857 221 845 220Z M857 189L866 180Q865 190 872 197L871 204 865 201Z M876 169L881 163Q879 178 877 183L874 187Z M845 228Q849 223 857 227L866 241 863 249 858 242 853 250 847 251 843 239Z M853 260L864 255 872 266 870 275 862 273 858 282Z M881 207L886 205 887 208 880 216 875 215Z" />
    <path fill="none" stroke="#857922" strokeWidth="1.25" d="M871 194Q872 218 878 256M860 212Q864 232 875 248M873 255L863 260M877 226L864 226M885 184L876 193" />

    {/* Scalloped hindwing and the characteristic pair of trailing points. */}
    <path fill={`url(#${id}-black)`} d="M877 274Q889 261 901 266Q917 272 919 282L922 292 927 296 925 303 931 311 929 321 937 324 929 333 936 342 963 358 959 362 929 350 923 353 937 369 931 372 915 358 906 363 898 366 893 360 884 360 877 355Q854 338 847 309L856 293Z" />
    <path fill={gold} d="M878 276Q882 287 878 301L869 324Q863 322 859 308L856 292 865 287 871 291Z M899 271Q903 270 907 274L909 280 903 284 899 280Z M913 289Q918 287 919 293L916 299 911 296Z M920 309L925 307 925 315Q922 320 918 318Z M921 324L928 323 927 329 922 333Z M914 341Q922 337 924 343L921 348 914 349Z M888 337Q896 335 899 342L896 347 889 344Z" />
    <path fill="#577c9b" d="M886 324L891 317 896 321 895 327 888 332Z M899 329L903 322 909 324 906 331 902 333Z M910 317L915 313 917 319 913 325 909 323Z M902 351L906 347 911 350 908 356Z" />
    <path fill="#a47731" d="M880 346L888 350 890 357 882 354Z M895 355L899 350 902 356 900 361Z" />

    <path fill={`url(#${id}-black)`} d="M808 153Q817 162 819 181L824 195 830 202 832 216Q839 223 844 239L862 269Q875 286 882 313L883 332Q868 335 856 325L845 312 845 329 838 335 830 332 827 324 821 327 815 319 812 306 806 300Q803 294 803 277L799 257 800 238 797 222 799 205 797 190 800 176 801 163Z" />
    <path fill={gold} d="M808 166L814 181Q816 196 822 208L827 224Q841 248 843 257L856 276 867 288 869 304 877 321Q870 328 863 321L844 301 832 286 820 273 810 252Q804 233 805 218L802 201 805 184Z M808 270Q817 280 824 286L831 303 843 315 842 328 836 325 831 316 825 314 819 300 811 291Z" />
    <path fill="#202018" d="M806 179L811 174 816 188 816 194 812 192Z M803 209Q810 208 814 216L813 222 820 227 818 233 808 228Z M810 240Q821 242 825 251L824 257 833 266 832 272 824 265 815 256Z M827 222L831 229 832 239 827 235 825 232Z M836 253Q846 257 850 267L849 272 844 268Z M854 280L864 286 867 296 865 302 858 292Z M818 281Q823 281 827 287L830 296 825 294Z M834 307L839 310 842 321 839 322Z" />
    <path d="M804 285Q826 297 839 312Q862 340 885 354" fill="none" stroke="#171916" strokeWidth="5.2" strokeLinecap="round" />
    <path d="M805 285Q818 293 825 302L847 322" fill="none" stroke="#b69e35" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M805 283Q793 270 796 252M804 286Q797 279 786 291" fill="none" stroke="#323528" strokeWidth="1.45" strokeLinecap="round" />
    <circle cx="803" cy="283" r="3.7" fill="#171916" />
    <path fill="#b7a95c" d="M897 159L901 160 901 165 898 166Z M898 173L902 173 903 180 899 181Z M898 184L902 185 903 191 898 192Z M898 197L902 196 904 202 900 204Z M900 211L904 211 904 218 901 219Z M899 225L903 225 903 232 899 236Z M899 242L902 240 902 246 898 251Z" />
    <path fill="none" stroke="#f7e467" strokeWidth="1.5" strokeLinecap="round" d="M810 203Q812 219 821 237M823 243L829 254M836 260L842 270M858 218L862 225M878 199L882 188M879 214L882 208M868 274L863 282" opacity=".78" />
  </g>;
}

export default function VirginiaButterflyHeritagePlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  const navy = "#162780";
  return <VariantPlate {...props} jurisdiction="Virginia" background="#fcfefa"
    mountingPoints={[[194,34],[192,430],[785,30],[784,433]]}>
    <rect x="16" y="9" width="970" height="471" rx="27" fill="none" stroke="#dfe2d8" strokeWidth="3.5" />
    <path d="M19 447V46Q19 21 46 21H951Q979 21 979 46" fill="none" stroke="#fff" strokeOpacity=".32" strokeWidth="3" />
    <g transform="translate(-7 -7)"><TigerSwallowtail id={id} /></g>
    <Legend x={490} y={99} width={487} size={104} ink={navy} font="serif">VIRGINIA</Legend>
    <Legend x={489} y={408} width={380} size={37} ink="#3c4b63" font="serif">TIGER SWALLOWTAIL</Legend>
    <Legend x={489} y={446} width={244} size={37} ink="#3c4b63" font="serif">STATE INSECT</Legend>
    <Registration text={serial} face={VIRGINIA_SPECIALTY_DIES} x={400} y={365} width={706}
      fontSize={Math.min(312, 2550 / Math.max(serial.length, 1))} fixedPitch textAnchor="middle"
      fill="#0d0d13" stroke="#0d0d13" strokeWidth={2} strokeLinejoin="round" fillRule="evenodd" />
    {props.registrationStickerAreas && <>
      <Sticker x={37} y={44} width={98} height={29} color={navy} />
      <Sticker x={839} y={41} width={98} height={29} color={navy} />
    </>}
  </VariantPlate>;
}
