import React from "react"
import { cn } from "@/lib/utils"

const PHONE_WIDTH = 433
const PHONE_HEIGHT = 882
const SCREEN_X = 21.25
const SCREEN_Y = 19.25
const SCREEN_WIDTH = 389.5
const SCREEN_HEIGHT = 843.5
const SCREEN_RADIUS = 55.75

const LEFT_PCT = (SCREEN_X / PHONE_WIDTH) * 100
const TOP_PCT = (SCREEN_Y / PHONE_HEIGHT) * 100
const WIDTH_PCT = (SCREEN_WIDTH / PHONE_WIDTH) * 100
const HEIGHT_PCT = (SCREEN_HEIGHT / PHONE_HEIGHT) * 100
const RADIUS_H = (SCREEN_RADIUS / SCREEN_WIDTH) * 100
const RADIUS_V = (SCREEN_RADIUS / SCREEN_HEIGHT) * 100

export function Iphone({
    src,
    videoSrc,
    className,
    style,
    children,
    ...props
}) {
    const hasVideo = !!videoSrc
    const hasImage = !!src
    const hasMedia = hasVideo || hasImage || !!children
    const uid = React.useId().replace(/:/g, '')

    return (
        <div
            className={cn("relative inline-block w-full align-middle leading-none", className)}
            style={{
                aspectRatio: `${PHONE_WIDTH}/${PHONE_HEIGHT}`,
                ...style,
            }}
            {...props}
        >
            {/* === Media / Children layer === */}
            {hasVideo && (
                <div
                    className="pointer-events-none absolute z-0 overflow-hidden"
                    style={{
                        left: `${LEFT_PCT}%`,
                        top: `${TOP_PCT}%`,
                        width: `${WIDTH_PCT}%`,
                        height: `${HEIGHT_PCT}%`,
                        borderRadius: `${RADIUS_H}% / ${RADIUS_V}%`,
                    }}
                >
                    <video
                        className="block size-full object-cover"
                        src={videoSrc}
                        autoPlay loop muted playsInline preload="metadata"
                    />
                </div>
            )}

            {!hasVideo && src && (
                <div
                    className="pointer-events-none absolute z-0 overflow-hidden"
                    style={{
                        left: `${LEFT_PCT}%`,
                        top: `${TOP_PCT}%`,
                        width: `${WIDTH_PCT}%`,
                        height: `${HEIGHT_PCT}%`,
                        borderRadius: `${RADIUS_H}% / ${RADIUS_V}%`,
                    }}
                >
                    <img src={src} alt="" className="block size-full object-cover object-top" />
                </div>
            )}

            {!hasVideo && !src && children && (
                <div
                    className="absolute z-0 overflow-hidden"
                    style={{
                        left: `${LEFT_PCT}%`,
                        top: `${TOP_PCT}%`,
                        width: `${WIDTH_PCT}%`,
                        height: `${HEIGHT_PCT}%`,
                        borderRadius: `${RADIUS_H}% / ${RADIUS_V}%`,
                    }}
                >
                    {children}
                </div>
            )}

            {/* === SVG Frame === */}
            <svg
                viewBox={`0 0 ${PHONE_WIDTH} ${PHONE_HEIGHT}`}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 size-full pointer-events-none"
                style={{ transform: "translateZ(0)" }}
            >
                <defs>
                    {/* Mask lubang layar */}
                    <mask id={`sp-${uid}`} maskUnits="userSpaceOnUse">
                        <rect x="0" y="0" width={PHONE_WIDTH} height={PHONE_HEIGHT} fill="white" />
                        <rect x={SCREEN_X} y={SCREEN_Y} width={SCREEN_WIDTH} height={SCREEN_HEIGHT} rx={SCREEN_RADIUS} ry={SCREEN_RADIUS} fill="black" />
                    </mask>

                    {/* Gradien metalik bezel luar — light: silver, dark: charcoal */}
                    <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#C8C8C8" />
                        <stop offset="45%" stopColor="#B0B0B0" />
                        <stop offset="100%" stopColor="#A0A0A0" />
                    </linearGradient>
                    <linearGradient id={`bg-dk-${uid}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#555555" />
                        <stop offset="45%" stopColor="#404040" />
                        <stop offset="100%" stopColor="#303030" />
                    </linearGradient>

                    {/* Gradien inner bezel — layer dalam yang lebih terang */}
                    <linearGradient id={`inner-${uid}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#EBEBEB" />
                        <stop offset="100%" stopColor="#D4D4D4" />
                    </linearGradient>
                    <linearGradient id={`inner-dk-${uid}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#383838" />
                        <stop offset="100%" stopColor="#262626" />
                    </linearGradient>

                    {/* Gradien tombol samping */}
                    <linearGradient id={`btn-${uid}`} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#B8B8B8" />
                        <stop offset="100%" stopColor="#CACACA" />
                    </linearGradient>
                    <linearGradient id={`btn-dk-${uid}`} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#3A3A3A" />
                        <stop offset="100%" stopColor="#505050" />
                    </linearGradient>

                    {/* Overlay kilap halus — hanya sisi atas-kiri */}
                    <radialGradient id={`shine-${uid}`} cx="20%" cy="10%" r="60%">
                        <stop offset="0%" stopColor="white" stopOpacity="0.10" />
                        <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* === Body outer bezel === */}
                <g mask={hasMedia ? `url(#sp-${uid})` : undefined}>
                    {/* Light mode bezel */}
                    <path
                        d="M2 73C2 32.6832 34.6832 0 75 0H357C397.317 0 430 32.6832 430 73V809C430 849.317 397.317 882 357 882H75C34.6832 882 2 849.317 2 809V73Z"
                        fill={`url(#bg-${uid})`}
                        className="dark:hidden"
                    />
                    {/* Dark mode bezel */}
                    <path
                        d="M2 73C2 32.6832 34.6832 0 75 0H357C397.317 0 430 32.6832 430 73V809C430 849.317 397.317 882 357 882H75C34.6832 882 2 849.317 2 809V73Z"
                        fill={`url(#bg-dk-${uid})`}
                        className="hidden dark:block"
                    />

                    {/* Inner bezel light */}
                    <path
                        d="M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 846.66 6 808V74Z"
                        fill={`url(#inner-${uid})`}
                        className="dark:hidden"
                    />
                    {/* Inner bezel dark */}
                    <path
                        d="M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 846.66 6 808V74Z"
                        fill={`url(#inner-dk-${uid})`}
                        className="hidden dark:block"
                    />

                    {/* Screen border area */}
                    <path
                        d={`M${SCREEN_X} 75C${SCREEN_X} 44.2101 46.2101 ${SCREEN_Y} 77 ${SCREEN_Y}H355C385.79 ${SCREEN_Y} 410.75 44.2101 410.75 75V807C410.75 837.79 385.79 862.75 355 862.75H77C46.2101 862.75 ${SCREEN_X} 837.79 ${SCREEN_X} 807V75Z`}
                        fill={`url(#inner-${uid})`}
                        className="dark:hidden"
                        mask={hasMedia ? `url(#sp-${uid})` : undefined}
                    />
                    <path
                        d={`M${SCREEN_X} 75C${SCREEN_X} 44.2101 46.2101 ${SCREEN_Y} 77 ${SCREEN_Y}H355C385.79 ${SCREEN_Y} 410.75 44.2101 410.75 75V807C410.75 837.79 385.79 862.75 355 862.75H77C46.2101 862.75 ${SCREEN_X} 837.79 ${SCREEN_X} 807V75Z`}
                        fill={`url(#inner-dk-${uid})`}
                        className="hidden dark:block"
                        mask={hasMedia ? `url(#sp-${uid})` : undefined}
                    />

                    {/* Kilap radial subtle — tidak ada garis, hanya blur halus */}
                    <path
                        d="M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 846.66 6 808V74Z"
                        fill={`url(#shine-${uid})`}
                    />
                </g>

                {/* === Tombol Volume Kiri === */}
                {/* Silent switch */}
                <path d="M0 171C0 170.448 0.447715 170 1 170H3V204H1C0.447715 204 0 203.552 0 203V171Z"
                    fill={`url(#btn-${uid})`} className="dark:hidden" />
                <path d="M0 171C0 170.448 0.447715 170 1 170H3V204H1C0.447715 204 0 203.552 0 203V171Z"
                    fill={`url(#btn-dk-${uid})`} className="hidden dark:block" />
                {/* Volume Up */}
                <path d="M1 234C1 233.448 1.44772 233 2 233H3.5V300H2C1.44772 300 1 299.552 1 299V234Z"
                    fill={`url(#btn-${uid})`} className="dark:hidden" />
                <path d="M1 234C1 233.448 1.44772 233 2 233H3.5V300H2C1.44772 300 1 299.552 1 299V234Z"
                    fill={`url(#btn-dk-${uid})`} className="hidden dark:block" />
                {/* Volume Down */}
                <path d="M1 319C1 318.448 1.44772 318 2 318H3.5V385H2C1.44772 385 1 384.552 1 384V319Z"
                    fill={`url(#btn-${uid})`} className="dark:hidden" />
                <path d="M1 319C1 318.448 1.44772 318 2 318H3.5V385H2C1.44772 385 1 384.552 1 384V319Z"
                    fill={`url(#btn-dk-${uid})`} className="hidden dark:block" />

                {/* === Tombol Power Kanan === */}
                <path d="M430 279H432C432.552 279 433 279.448 433 280V384C433 384.552 432.552 385 432 385H430V279Z"
                    fill={`url(#btn-${uid})`} className="dark:hidden" />
                <path d="M430 279H432C432.552 279 433 279.448 433 280V384C433 384.552 432.552 385 432 385H430V279Z"
                    fill={`url(#btn-dk-${uid})`} className="hidden dark:block" />

                {/* === Dynamic Island === */}
                {/* Pill utama */}
                <path
                    d="M154 48.5C154 38.2827 162.283 30 172.5 30H259.5C269.717 30 278 38.2827 278 48.5C278 58.7173 269.717 67 259.5 67H172.5C162.283 67 154 58.7173 154 48.5Z"
                    fill="#111111"
                />
                {/* Sensor kamera */}
                <circle cx="259.5" cy="48.5" r="8.5" fill="#1A1A1A" />
                <circle cx="259.5" cy="48.5" r="3.8" fill="#1C2A3A" />
                {/* Specular kecil kamera */}
                <circle cx="257.8" cy="46.8" r="1.2" fill="white" fillOpacity="0.15" />

                {/* Speakerbar */}
                <path
                    opacity="0.35"
                    d="M174 5H258V5.5C258 6.60457 257.105 7.5 256 7.5H176C174.895 7.5 174 6.60457 174 5.5V5Z"
                    className="fill-[#888] dark:fill-[#666]"
                />
            </svg>
        </div>
    )
}
