/** Minh họa hero dạng hình học (thay bằng ảnh công trình thật khi có). */
export function HeroArt() {
  const B6 = "#0A5CC2", B1 = "#D6E5F8", AC = "#F28C28", B5 = "#3F7FD6";
  return (
    <svg viewBox="0 0 560 440" className="h-full w-full" role="img" aria-label="Minh họa công trình xây dựng với khung kết cấu, cần cẩu và vật liệu">
      {/* lưới nền */}
      <g stroke="#FFFFFF" strokeOpacity="0.07">
        {Array.from({ length: 12 }).map((_, i) => <path key={`v${i}`} d={`M${i * 48} 0V440`} />)}
        {Array.from({ length: 10 }).map((_, i) => <path key={`h${i}`} d={`M0 ${i * 48}H560`} />)}
      </g>
      {/* cần cẩu */}
      <g className="fx-layer" style={{ ["--d" as string]: "14px" }} stroke={AC} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M418 400V70" />
        <path d="M418 70H150M418 70h80" />
        <path d="M418 70 300 120M418 70l60 30" strokeWidth="2.5" />
        <path d="M206 70v60" strokeWidth="2.5" />
      </g>
      <rect x="186" y="130" width="40" height="22" rx="3" fill={B1} />
      <rect x="486" y="76" width="26" height="30" rx="3" fill={AC} />
      {/* khung kết cấu nhà */}
      <g className="fx-layer" style={{ ["--d" as string]: "6px" }} fill="none" stroke={B5} strokeWidth="7">
        <path d="M90 400V190h240v210" />
        <path d="M90 260h240M90 330h240M170 190v210M250 190v210" strokeWidth="5" />
      </g>
      <g fill={B6} fillOpacity="0.55">
        <rect x="96" y="336" width="68" height="60" /><rect x="176" y="266" width="68" height="60" /><rect x="256" y="336" width="68" height="60" />
      </g>
      <rect x="176" y="196" width="68" height="60" fill={AC} fillOpacity="0.9" />
      {/* vật liệu xếp chồng */}
      <g className="fx-layer" style={{ ["--d" as string]: "10px" }}>
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
          <rect key={`${r}${c}`} x={350 + c * 26 + (r % 2 ? 13 : 0)} y={386 - r * 16} width="24" height="13" rx="2" fill={(r + c) % 2 ? B1 : "#FFFFFF"} fillOpacity={(r + c) % 2 ? 1 : 0.85} />
        )))}
        {[0, 1, 2, 3].map((i) => <rect key={i} x={20} y={360 + i * 9} width={56} height={6} rx={3} fill={B1} />)}
      </g>
      <path d="M0 400H560" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />
    </svg>
  );
}
