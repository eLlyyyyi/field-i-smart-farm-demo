import './App.css'
import { useEffect, useMemo, useRef, useState } from "react";
import demoFarmerAvatar from "./demo-avatar.svg";
import roadviewWatermelonCard from "./roadview-watermelon-card.png";
import roadviewTomatoCard from "./roadview-tomato.png";
import roadviewGreenhouse from "./roadview-greenhouse.png";
import registrationCameraImage from "./registration-camera.png";
import logoGreen from "./logo-green.png";
import logoWhite from "./logo-white.png";
import framedPicture from "./framed-picture.png";
import pinataImage from "./pinata.png";
import haloSmile from "./smiling-face-with-halo.png";
import demoTeam from "./demo-team.svg";

const SCREENS = {
  SPLASH: "splash",
  ONBOARDING: "onboarding",
  LOGIN: "login",
  FACE_RECOGNITION: "face_recognition",
  WELCOME: "welcome",
  HOME: "home",
  CATEGORY: "category",
  FARMER_DETAIL: "farmer_detail",
  ROADVIEW_LIST: "roadview_list",
  ROADVIEW_DETAIL: "roadview_detail",
  MARKET: "market",
  MARKET_PURCHASE: "market_purchase",
  CHAT: "chat",
};

const GreenBtn = ({ children, onClick, style = {} }) => (
  <button
    onClick={onClick}
    style={{
      width: "100%",
      padding: "18px",
      background: "#00C951",
      color: "#fff",
      border: "none",
      borderRadius: "14px",
      fontSize: "17px",
      fontWeight: "700",
      cursor: "pointer",
      ...style,
    }}
  >
    {children}
  </button>
);

const FieldILogo = ({ tone = "green", width = 112 }) => {
  const src = tone === "white" ? logoWhite : logoGreen;
  const ratio = tone === "white" ? 1506 / 1045 : 1779 / 884;

  return (
    <img
      src={src}
      alt="FIELD-I"
      style={{
        width,
        height: width / ratio,
        objectFit: "contain",
        display: "block",
        flexShrink: 0,
      }}
    />
  );
};

const NotificationBell = ({ size = 24 }) => (
  <span style={{ width: size, height: size, display: "inline-flex", alignItems: "center", justifyContent: "center", position: "relative", flexShrink: 0 }}>
    <svg width={size} height={size} viewBox="0 0 42 42" aria-hidden="true" style={{ display: "block" }}>
      <path
        d="M12.8 29.4c2.2-2.5 2.7-6.3 2.7-11.2 0-5 3.3-8.8 7.9-8.8 4.7 0 8 3.8 8 8.8 0 4.9.5 8.7 2.7 11.2H12.8Z"
        fill="#fff"
        stroke="#111"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M19.6 33.1c1 1.4 2.5 2 3.8 2s2.8-.6 3.8-2" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="31.5" cy="9.5" r="5.1" fill="#ff1010" />
    </svg>
  </span>
);

const SettingsIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 42 42" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
    <path d="M21 15.4a5.6 5.6 0 1 0 0 11.2 5.6 5.6 0 0 0 0-11.2Z" fill="#fff" stroke="#111" strokeWidth="2.4" />
    <path
      d="m22.9 4.5 1.1 5.1c1 .3 1.9.7 2.8 1.2L31.3 8l3.1 5.4-4.1 3.3c.1.5.2 1.1.2 1.7s-.1 1.2-.2 1.8l4.1 3.2-3.1 5.4-4.5-2.8c-.9.6-1.8 1-2.8 1.2l-1.1 5.2h-6.2l-1.1-5.2c-1-.3-1.9-.7-2.8-1.2l-4.5 2.8-3.1-5.4 4.1-3.2c-.1-.6-.2-1.2-.2-1.8s.1-1.2.2-1.7l-4.1-3.3L8.3 8l4.5 2.8c.9-.5 1.8-.9 2.8-1.2l1.1-5.1h6.2Z"
      fill="#fff"
      stroke="#111"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  </svg>
);

const SortTriangles = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 18 22" aria-hidden="true" style={{ display: "inline-block", verticalAlign: "-3px", marginLeft: "4px", flexShrink: 0 }}>
    <path d="M9 1 17 9H1L9 1Z" fill="#8d8d8d" />
    <path d="M9 21 1 13h16L9 21Z" fill="#8d8d8d" />
  </svg>
);

const MetricLogo = ({ type, size = 28, color }) => {
  const stroke = color || (type === "water" || type === "air" || type === "wind" || type === "rain" ? "#2387E8" : type === "ec" || type === "sun" ? "#FF9C1A" : type === "temp" ? "#FF3A35" : "#12A947");
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
      {type === "sugar" && (
        <>
          <circle cx="20" cy="20" r="15" fill="#E9FFF0" stroke={stroke} strokeWidth="3" />
          <path d="M14 8c3.2-4 8.7-3.4 11.5-.3" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <path d="M20 7c-1.2 3.3-.5 6.6 2.4 9.3" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M14 19c1.1-1.2 2.4-1.2 3.5 0M23 19c1.1-1.2 2.4-1.2 3.5 0M15 25c3.2 3.2 7.2 3.2 10.4 0" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {type === "water" && (
        <>
          <path d="M20 5C14 13 10 18.5 10 25a10 10 0 0 0 20 0c0-6.5-4-12-10-20Z" fill="#E8F3FF" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <path d="M15 25c0 3 2.2 5 5 5" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {type === "ph" && (
        <>
          <circle cx="20" cy="20" r="15" fill="#EFFFF5" stroke={stroke} strokeWidth="3" />
          <path d="M12 21c2.5-8 9-10.5 17-7-1.5 6.8-7.1 10.5-15.5 8.4" fill={stroke} opacity="0.95" />
          <path d="M16 24c1.8 2.7 4.6 4.6 8.2 5.3" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {type === "co2" && (
        <>
          <path d="M14 27h18a7 7 0 0 0 .2-14 9.5 9.5 0 0 0-18.1-3A8.5 8.5 0 0 0 14 27Z" fill="#EFFFF5" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          <text x="20" y="23" textAnchor="middle" fontSize="8" fontWeight="900" fill={stroke}>CO2</text>
        </>
      )}
      {type === "ec" && (
        <path d="M23 3 9 22h10l-3 15 15-21H20l3-13Z" fill={stroke} />
      )}
      {(type === "air" || type === "wind") && (
        <>
          <path d="M7 15h17a5 5 0 1 0-5-5" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <path d="M5 22h25a4.5 4.5 0 1 1-4.5 4.5" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <path d="M10 29h10" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {type === "temp" && (
        <>
          <path d="M17 8a3 3 0 0 1 6 0v14.5a8 8 0 1 1-6 0V8Z" fill="#FFF0F0" stroke={stroke} strokeWidth="3" />
          <path d="M20 13v16" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {type === "sun" && (
        <>
          <circle cx="20" cy="20" r="7" fill="#FFF6D8" stroke={stroke} strokeWidth="3" />
          <path d="M20 4v5M20 31v5M4 20h5M31 20h5M8.7 8.7l3.5 3.5M27.8 27.8l3.5 3.5M31.3 8.7l-3.5 3.5M12.2 27.8l-3.5 3.5" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {type === "rain" && (
        <>
          <path d="M12 24h17a7 7 0 0 0 0-14 10 10 0 0 0-19-2A8 8 0 0 0 12 24Z" fill="#E8F3FF" stroke={stroke} strokeWidth="3" />
          <path d="M13 30v4M20 29v5M27 30v4" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

const CameraDevice = () => (
  <div style={{ position: "relative", width: "170px", height: "330px", margin: "0 auto" }}>
    <div style={{ position: "absolute", left: "50%", bottom: "12px", transform: "translateX(-50%)", width: "170px", height: "58px", borderRadius: "50%", background: "radial-gradient(circle, rgba(10,142,55,0.18), rgba(10,142,55,0.06) 48%, rgba(10,142,55,0) 70%)" }} />
    <div style={{ position: "absolute", left: "50%", bottom: "40px", transform: "translateX(-50%)", width: "94px", height: "22px", borderRadius: "50%", background: "linear-gradient(#cfcfcf, #979797)", border: "1px solid #777" }} />
    <div style={{ position: "absolute", left: "50%", bottom: "50px", transform: "translateX(-50%)", width: "74px", height: "18px", borderRadius: "50%", background: "linear-gradient(#eeeeee, #bdbdbd)", border: "1px solid #888" }} />
    <div style={{ position: "absolute", left: "50%", bottom: "60px", transform: "translateX(-50%)", width: "42px", height: "210px", borderRadius: "20px 20px 10px 10px", background: "linear-gradient(90deg, #f8f8f8 0%, #d9d9d9 50%, #f7f7f7 100%)", boxShadow: "inset 0 0 16px rgba(0,0,0,0.11), 0 10px 18px rgba(0,0,0,0.1)" }} />
    <div style={{ position: "absolute", left: "50%", bottom: "132px", transform: "translateX(-50%)", width: "3px", height: "34px", borderRadius: "999px", background: "#1AC955" }} />
    <div style={{ position: "absolute", left: "50%", top: "24px", transform: "translateX(-50%)", width: "76px", height: "38px", borderRadius: "44px 44px 14px 14px", background: "linear-gradient(#fdfdfd, #dcdcdc)", border: "1px solid #c9c9c9", boxShadow: "0 8px 18px rgba(0,0,0,0.1)" }}>
      <div style={{ position: "absolute", left: "13px", top: "13px", width: "18px", height: "18px", borderRadius: "6px", background: "#151515" }}>
        <span style={{ position: "absolute", left: "6px", top: "5px", width: "5px", height: "5px", borderRadius: "50%", background: "#555" }} />
      </div>
      <div style={{ position: "absolute", right: "13px", top: "13px", width: "18px", height: "18px", borderRadius: "6px", background: "#151515" }}>
        <span style={{ position: "absolute", left: "6px", top: "5px", width: "5px", height: "5px", borderRadius: "50%", background: "#555" }} />
      </div>
    </div>
  </div>
);

const DottedSpinner = () => (
  <div style={{ width: "48px", height: "48px", borderRadius: "50%", border: "5px dotted #086B24", animation: "spin 1.1s linear infinite", margin: "0 auto" }} />
);

const CameraActionIcon = ({ type }) => {
  const common = { fill: "none", stroke: "#555", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" style={{ display: "block" }}>
      {type === "camera" && (
        <>
          <path {...common} d="M8.5 10.5 10.2 8h7.6l1.7 2.5H23v11H5v-11h3.5Z" />
          <circle {...common} cx="14" cy="16" r="3.7" />
        </>
      )}
      {type === "mic" && (
        <>
          <path {...common} d="M14 5.5a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0v-6a3 3 0 0 0-3-3Z" />
          <path {...common} d="M7.5 13.5a6.5 6.5 0 0 0 13 0" />
          <path {...common} d="M14 20v3.5" />
        </>
      )}
      {type === "video" && (
        <>
          <rect {...common} x="5.5" y="9" width="13" height="10" rx="1.4" />
          <path {...common} d="m18.5 12 4-2.5v9l-4-2.5" />
        </>
      )}
      {type === "expand" && (
        <>
          <path {...common} d="M9.5 5.5H5.5v4" />
          <path {...common} d="M18.5 5.5h4v4" />
          <path {...common} d="M9.5 22.5H5.5v-4" />
          <path {...common} d="M18.5 22.5h4v-4" />
          <path {...common} d="M5.5 5.5 10 10" />
          <path {...common} d="M22.5 5.5 18 10" />
          <path {...common} d="M5.5 22.5 10 18" />
          <path {...common} d="M22.5 22.5 18 18" />
        </>
      )}
    </svg>
  );
};

const RoadviewRegistrationFlow = ({ step, zone = "A", status = "정상", previewUrl, captureUrl: captureEndpoint, generatedRoadviewUrl, onStart, onClose, onBack, onComplete, onCaptureStart, onCaptureComplete }) => {
  const deviceId = `FIELD-I_${zone}_001`;
  const [captureStatus, setCaptureStatus] = useState("");
  const captureUrl = captureEndpoint || (previewUrl ? previewUrl.replace(/\/preview\/?$/, "/capture") : "");
  const hasCaptureDevice = Boolean(captureUrl);

  const handleCapture = async (event) => {
    event.stopPropagation();
    if (!captureUrl) return;
    setCaptureStatus("촬영 요청 중...");
    try {
      await fetch(captureUrl, { mode: "no-cors", cache: "no-store" }).catch(() => {});
    } catch {
      // The ESP32 camera may not return a browser-readable response; the app flow should not wait for it.
    }
    const capturedUrl = `${captureUrl}${captureUrl.includes("?") ? "&" : "?"}t=${Date.now()}`;
    onCaptureStart?.(capturedUrl);
    window.setTimeout(() => {
      onCaptureComplete?.(capturedUrl);
    }, 900);
  };

  if (step === "building") {
    return (
      <div style={{ position: "absolute", inset: 0, zIndex: 70, background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 28px", textAlign: "center" }}>
        <div style={{ width: "120px", height: "120px", borderRadius: "50%", background: "radial-gradient(circle, #E9FFF0 0%, #E9FFF0 42%, transparent 43%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <div style={{ width: "86px", height: "86px", borderRadius: "50%", border: "8px solid #E4F5EA", borderTopColor: "#00A83B", animation: "spin 1s linear infinite" }} />
          <span style={{ position: "absolute", color: "#00A83B", fontSize: "28px", fontWeight: "900" }}>360</span>
        </div>
        <p style={{ marginTop: "34px", fontSize: "31px", lineHeight: 1.25, fontWeight: "900", color: "#111" }}>로드뷰ing...</p>
        <p style={{ marginTop: "16px", color: "#777", fontSize: "15px", lineHeight: 1.6, fontWeight: "800" }}>촬영한 이미지를 로드뷰로<br />변환하고 있어요.</p>
        <div style={{ width: "78%", height: "6px", borderRadius: "999px", background: "#E8E8E8", marginTop: "42px", overflow: "hidden" }}>
          <div style={{ width: "68%", height: "100%", borderRadius: "999px", background: "#00A83B", animation: "fieldi-progress 1.8s ease-in-out infinite" }} />
        </div>
      </div>
    );
  }

  if (step === "complete") {
    return (
      <div style={{ position: "absolute", inset: 0, zIndex: 70, background: "#fff", display: "flex", flexDirection: "column", padding: "80px 26px 24px", textAlign: "center" }}>
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto", WebkitOverflowScrolling: "touch" }}>
          <div style={{ width: "78px", height: "78px", borderRadius: "50%", margin: "0 auto 28px", background: "#27C55A", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "42px", boxShadow: "0 8px 18px rgba(39,197,90,0.25)" }}>✓</div>
          <p style={{ fontSize: "26px", lineHeight: 1.42, fontWeight: "900", color: "#111" }}>{zone} 구역 등록이<br />완료되었습니다!</p>
          <p style={{ fontSize: "15px", lineHeight: 1.75, color: "#777", fontWeight: "800", marginTop: "22px" }}>실시간 모니터링과 데이터 수집이<br />시작됩니다.</p>
          <div style={{ marginTop: "36px", borderTop: "1px solid #eee", borderBottom: "1px solid #eee", padding: "15px 0 12px", textAlign: "left" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
              <div style={{ width: "54px", height: "54px", borderRadius: "6px", background: "#09A641", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "27px", fontWeight: "900" }}>{zone}</div>
              <p style={{ flex: 1, fontSize: "18px", fontWeight: "900", color: "#111" }}>{zone} 구역</p>
              <span style={{ padding: "7px 16px", borderRadius: "999px", background: "#BFF0D0", color: "#087D2F", fontSize: "13px", fontWeight: "900" }}>{status}</span>
            </div>
            {[
              ["▣", "등록일", "2026.06.19"],
              ["♧", "작물", "수박"],
              ["⌂", "면적", "1,200 m²"],
              ["⌾", "위치", "1동"],
              ["▤", "연결 기기", deviceId],
            ].map(([icon, label, value]) => (
              <div key={label} style={{ display: "grid", gridTemplateColumns: "26px 1fr auto", alignItems: "center", minHeight: "42px", color: "#111" }}>
                <span style={{ color: "#999", fontSize: "18px" }}>{icon}</span>
                <span style={{ color: "#777", fontSize: "14px", fontWeight: "800" }}>{label}</span>
                <span style={{ fontSize: "14px", fontWeight: "800" }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
        <button onClick={onClose} style={{ height: "56px", borderRadius: "8px", border: "none", background: "#008D2F", color: "#fff", fontSize: "17px", fontWeight: "900", marginTop: "18px", cursor: "pointer" }}>{generatedRoadviewUrl ? "로드뷰 보기" : "로드뷰로 돌아가기"}</button>
      </div>
    );
  }

  if (step === "camera") {
    return (
      <div onClick={hasCaptureDevice ? undefined : onComplete} style={{ position: "absolute", inset: 0, zIndex: 70, background: "#fff", display: "flex", flexDirection: "column", cursor: hasCaptureDevice ? "default" : "pointer" }}>
        <div style={{ height: "55px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "35px 30px", borderBottom: "1px solid #eee", flexShrink: 0 }}>
          <button onClick={(e) => { e.stopPropagation(); onBack(); }} style={{ border: "none", background: "transparent", fontSize: "30px", lineHeight: 1, cursor: "pointer" }}>‹</button>
          <p style={{ fontSize: "19px", fontWeight: "900" }}>실시간 농장 카메라</p>
          <button aria-label="설정" onClick={(e) => e.stopPropagation()} style={{ border: "none", background: "transparent", padding: 0, lineHeight: 1, cursor: "pointer" }}><SettingsIcon size={26} /></button>
        </div>
        <div style={{ padding: "4px 18px 12px", flexShrink: 0 }}>
          <p style={{ fontSize: "18px", fontWeight: "900", color: "#111" }}>카메라 위치를 설정해주세요</p>
          <p style={{ fontSize: "12px", color: "#777", fontWeight: "700", marginTop: "6px" }}>카메라 방향을 설정합니다.</p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ fontSize: "19px", fontWeight: "900" }}>{zone}구역 카메라</p>
              <p style={{ fontSize: "13px", color: "#111", fontWeight: "800", marginTop: "3px" }}><span style={{ color: "#0DA53B", fontSize: "15px", marginRight: "5px" }}>●</span>실시간</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <span style={{ border: "1.5px solid #555", borderRadius: "5px", padding: "2px 5px", fontSize: "12px", fontWeight: "900" }}>HD</span>
              <span style={{ fontSize: "25px" }}>⌕</span>
            </div>
          </div>
        </div>
        <div style={{ position: "relative", flex: 1, minHeight: 0, overflow: "hidden", background: "#111" }}>
          <img src={previewUrl || registrationCameraImage} alt={`${zone}구역 카메라 위치 설정`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          <button style={{ position: "absolute", top: "14px", right: "10px", border: "1px solid #d7d7d7", borderRadius: "999px", background: "rgba(255,255,255,0.92)", padding: "6px 10px", color: "#333", fontSize: "10px", fontWeight: "900" }}>전체보기</button>
          {[
            ["up", "⌃", "50%", "15%", "translate(-50%, 0)"],
            ["down", "⌄", "50%", "78%", "translate(-50%, 0)"],
            ["left", "‹", "7%", "50%", "translate(0, -50%)"],
            ["right", "›", "84%", "50%", "translate(0, -50%)"],
          ].map(([key, arrow, left, top, transform]) => (
            <span key={key} style={{ position: "absolute", left, top, transform, width: "34px", height: "34px", borderRadius: "50%", background: "rgba(255,255,255,0.96)", display: "flex", alignItems: "center", justifyContent: "center", color: "#444", fontSize: "23px", fontWeight: "900", boxShadow: "0 3px 10px rgba(0,0,0,0.18)" }}>{arrow}</span>
          ))}
          <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "42px", height: "42px", borderRadius: "50%", background: "#fff", border: "3px solid #0DBA4A", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 3px 14px rgba(0,0,0,0.28)" }}>
            <span style={{ width: "22px", height: "22px", borderRadius: "50%", background: "#111", display: "block", position: "relative" }}>
              <span style={{ position: "absolute", inset: "6px", borderRadius: "50%", background: "#fff" }} />
            </span>
          </span>
          {hasCaptureDevice && captureStatus && (
            <span style={{ position: "absolute", left: "50%", bottom: "16px", transform: "translateX(-50%)", padding: "8px 13px", borderRadius: "999px", background: "rgba(0,0,0,0.62)", color: "#fff", fontSize: "12px", fontWeight: "800", whiteSpace: "nowrap" }}>{captureStatus}</span>
          )}
        </div>
        <div style={{ height: "95px", borderTop: "1px solid #eee", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", alignItems: "center", flexShrink: 0, background: "#fff" }}>
          {[
            ["camera", hasCaptureDevice ? "촬영하기" : "사진 저장"],
            ["mic", "음성"],
            ["video", "영상 녹화"],
            ["expand", "화면 확대"],
          ].map(([icon, label]) => (
            <button key={label} onClick={icon === "camera" && hasCaptureDevice ? handleCapture : (e) => e.stopPropagation()} style={{ border: "none", background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", color: icon === "camera" && hasCaptureDevice ? "#0BA543" : "#333", fontSize: "12px", fontWeight: "800" }}>
              <CameraActionIcon type={icon} />
              {label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const isReady = step === "ready";
  const isSearching = step === "searching";

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 70, background: "linear-gradient(180deg, #fff 0%, #fdfdfd 58%, #fff 100%)", display: "flex", flexDirection: "column", padding: "34px 28px 28px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <FieldILogo tone="green" width={120} />
        <button onClick={onClose} style={{ border: "none", background: "transparent", fontSize: "33px", lineHeight: 1, cursor: "pointer" }}>×</button>
      </div>
      <div style={{ flex: 1, minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "22px" }}>
        <CameraDevice />
      </div>
      <div style={{ margin: "0 -8px", padding: "30px 24px 22px", borderRadius: "34px 34px 0 0", background: "#fff", boxShadow: "0 -12px 32px rgba(0,0,0,0.08)", textAlign: "center", flexShrink: 0 }}>
        {isReady ? (
          <>
            <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#EAF8ED", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#086B24", fontSize: "25px", marginBottom: "18px" }}>▣</div>
            <p style={{ fontSize: "26px", lineHeight: 1.35, fontWeight: "900", color: "#111" }}>촬영 준비 완료되면<br />시작 버튼을 누르세요!</p>
            <p style={{ fontSize: "16px", lineHeight: 1.55, color: "#555", marginTop: "22px", fontWeight: "700" }}>기기를 작물 쪽으로 향하게 해주세요<br />정확한 진단을 위해 일정한 거리(1.5m)를<br />유지해 주세요</p>
            <button onClick={onStart} style={{ width: "100%", height: "60px", borderRadius: "999px", border: "none", background: "#006B22", color: "#fff", fontSize: "20px", fontWeight: "900", marginTop: "34px", cursor: "pointer" }}>시작하기</button>
          </>
        ) : (
          <>
            <DottedSpinner />
            <p style={{ fontSize: "28px", lineHeight: 1.35, fontWeight: "900", color: "#111", marginTop: "24px" }}>{isSearching ? "기기를 찾는중..." : "기기를 찾았어요"}</p>
            <p style={{ fontSize: "16px", lineHeight: 1.55, color: "#111", marginTop: "18px", fontWeight: "700", whiteSpace: "pre-line" }}>{isSearching ? "주변 FIELD-I 기기를 검색하고 있어요" : "이제 기기에 연결할\nWi-Fi를 찾아볼게요"}</p>
            <div style={{ height: "5px", borderRadius: "999px", background: "#e8e8e8", marginTop: "42px", overflow: "hidden" }}>
              <div style={{ width: isSearching ? "48%" : "78%", height: "100%", background: "#086B24", borderRadius: "999px", transition: "width 0.4s" }} />
            </div>
            <p style={{ fontSize: "15px", color: "#555", fontWeight: "700", marginTop: "26px" }}>⌁ 연결 중...</p>
          </>
        )}
      </div>
    </div>
  );
};

const BottomNav = ({ active, onNav }) => {
  const items = [
    { id: "home", icon: "home", label: "홈" },
    { id: "chat", icon: "chat", label: "채팅" },
    { id: "market", icon: "cart", label: "거래" },
    { id: "roadview_list", icon: "user", label: "프로필" },
    { id: "menu", icon: "menu", label: "메뉴" },
  ];
  const NavIcon = ({ name, color }) => {
    const common = { fill: "none", stroke: color, strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" };
    return (
      <svg width="31" height="31" viewBox="0 0 32 32" aria-hidden="true" style={{ display: "block" }}>
        {name === "home" && <><path {...common} d="M6.5 14.5 16 6l9.5 8.5" /><path {...common} d="M9 13.2V26h14V13.2" /><path {...common} d="M13.5 26v-7h5v7" /></>}
        {name === "chat" && <><path {...common} d="M8 8h16a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H14l-6 4v-4a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3Z" /><path {...common} d="M12 15h.1M16 15h.1M20 15h.1" /></>}
        {name === "cart" && <><path {...common} d="M5.5 8h3l2.2 11.5h11.5l3-8.5H10" /><path {...common} d="M13 26h.1M22 26h.1" /></>}
        {name === "user" && <><circle {...common} cx="16" cy="11" r="5" /><path {...common} d="M7 27a9 9 0 0 1 18 0" /></>}
        {name === "menu" && <><path {...common} d="M8 10h16" /><path {...common} d="M8 16h16" /><path {...common} d="M8 22h16" /></>}
      </svg>
    );
  };
  return (
    <div style={{
      display: "flex", borderTop: "1px solid #eee",
      background: "#fff", padding: "7px 0 calc(13px + env(safe-area-inset-bottom, 0px))",
    }}>
      {items.map(it => {
        const isActive = active === it.id;
        const color = isActive ? "#00C951" : "#111";
        return (
        <button key={it.id} onClick={() => onNav(it.id)}
          style={{
            flex: 1, border: "none", background: "none",
            display: "flex", flexDirection: "column", alignItems: "center",
            gap: "3px", cursor: "pointer", padding: 0,
            color,
          }}>
          <NavIcon name={it.icon} color={color} />
          <span style={{ fontSize: "11px", lineHeight: 1, fontWeight: "500", color }}>{it.label}</span>
        </button>
      )})}
    </div>
  );
};


const MenuDrawer = ({ onClose, onNav }) => {
  const primaryItems = [
    { id: "home", icon: "home", label: "홈" },
    { id: "chat", icon: "chat", label: "채팅" },
    { id: "market", icon: "cart", label: "거래" },
    { id: "roadview_list", icon: "user", label: "프로필" },
  ];
  const contentItems = [
    { id: "roadview_list", icon: "headphones", label: "로드뷰" },
    { id: "roadview_list", icon: "document", label: "스토리" },
  ];
  const supportItems = [
    { id: "notice", icon: "bell", label: "알림", badge: true },
    { id: "settings", icon: "settings", label: "설정" },
    { id: "help", icon: "help", label: "고객센터" },
  ];

  const go = (id) => {
    if (["notice", "settings", "help"].includes(id)) return;
    onNav(id);
    onClose();
  };

  const rowStyle = {
    width: "100%", height: "47px", border: "none", background: "transparent",
    display: "flex", alignItems: "center", gap: "18px", padding: "0 28px",
    fontSize: "16px", fontWeight: "800", color: "#111", cursor: "pointer",
  };

  const Icon = ({ name, color = "#111" }) => {
    if (name === "bell") return <NotificationBell size={22} />;

    const common = { fill: "none", stroke: color, strokeWidth: 2.1, strokeLinecap: "round", strokeLinejoin: "round" };
    return (
      <span style={{ width: "22px", height: "22px", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          {name === "home" && <><path {...common} d="M4 11.5 12 4l8 7.5" /><path {...common} d="M7 10.5V20h10v-9.5" /></>}
          {name === "chat" && <><path {...common} d="M5 6h14v10H9l-4 4V6Z" /><path {...common} d="M9 10h6" /><path {...common} d="M9 13h4" /></>}
          {name === "cart" && <><path {...common} d="M5 6h2l2 10h8l2-7H8" /><path {...common} d="M10 20h.1" /><path {...common} d="M17 20h.1" /></>}
          {name === "user" && <><path {...common} d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" /><path {...common} d="M5 21a7 7 0 0 1 14 0" /></>}
          {name === "headphones" && <><path {...common} d="M4 14v-2a8 8 0 0 1 16 0v2" /><path {...common} d="M4 14h3v5H4v-5Z" /><path {...common} d="M17 14h3v5h-3v-5Z" /></>}
          {name === "document" && <><path {...common} d="M7 3h7l4 4v14H7V3Z" /><path {...common} d="M14 3v5h5" /><path {...common} d="M10 12h5" /><path {...common} d="M10 16h5" /></>}
          {name === "settings" && <><path {...common} d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" /><path {...common} d="M19 12a7.6 7.6 0 0 0-.1-1l2-1.5-2-3.4-2.4 1a7 7 0 0 0-1.7-1L14.5 3h-5l-.3 3.1a7 7 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.5a7.6 7.6 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a7 7 0 0 0 1.7 1l.3 3.1h5l.3-3.1a7 7 0 0 0 1.7-1l2.4 1 2-3.4-2-1.5c.1-.3.1-.7.1-1Z" /></>}
          {name === "help" && <><circle {...common} cx="12" cy="12" r="9" /><path {...common} d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-.9.6-1.7 1.1-1.7 2.5" /><path {...common} d="M12 17h.1" /></>}
          {name === "logout" && <><path {...common} d="M10 5H5v14h5" /><path {...common} d="M14 8l4 4-4 4" /><path {...common} d="M8 12h10" /></>}
        </svg>
      </span>
    );
  };

  return (
    <div onClick={onClose} style={{ position: "absolute", inset: 0, zIndex: 80, background: "rgba(0,0,0,0.46)", display: "flex" }}>
      <aside onClick={(e) => e.stopPropagation()} style={{ width: "244px", height: "100%", background: "#fff", boxShadow: "18px 0 34px rgba(0,0,0,0.20)", display: "flex", flexDirection: "column", paddingTop: "40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 28px 30px" }}>
          <div style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#22C95A", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "18px", fontWeight: "900", letterSpacing: "-0.08em" }}>
            fi
          </div>
          <div>
            <p style={{ fontSize: "17px", fontWeight: "900", lineHeight: 1.2 }}>앙잉웅</p>
            <p style={{ fontSize: "12px", color: "#777", marginTop: "4px", fontWeight: "700" }}>오정동, 10분 이내 대화</p>
          </div>
        </div>

        <nav style={{ display: "flex", flexDirection: "column" }}>
          {primaryItems.map((item) => (
            <button key={item.label} onClick={() => go(item.id)} style={rowStyle}>
              <Icon name={item.icon} color={item.id === "home" ? "#22C95A" : "#111"} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div style={{ height: "1px", background: "#eee", margin: "16px 24px" }} />

        <nav style={{ display: "flex", flexDirection: "column" }}>
          {contentItems.map((item) => (
            <button key={item.label} onClick={() => go(item.id)} style={rowStyle}>
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div style={{ height: "1px", background: "#eee", margin: "16px 24px" }} />

        <nav style={{ display: "flex", flexDirection: "column" }}>
          {supportItems.map((item) => (
            <button key={item.label} onClick={() => go(item.id)} style={rowStyle}>
              <Icon name={item.icon} />
              <span style={{ position: "relative" }}>{item.label}{item.badge && <span style={{ position: "absolute", top: "2px", right: "-12px", width: "6px", height: "6px", borderRadius: "50%", background: "#ff2f20" }} />}</span>
            </button>
          ))}
        </nav>

        <div style={{ height: "1px", background: "#eee", margin: "16px 24px" }} />

        <button onClick={() => go("home")} style={{ ...rowStyle, color: "#ff342b", marginTop: "2px" }}>
          <Icon name="logout" color="#ff342b" />
          <span>로그아웃</span>
        </button>
      </aside>
    </div>
  );
};

const ROAD_NODES = [
  { name: "Road 1", panorama: "/demo/greenhouse-placeholder.svg" },
  { name: "Road 2", panorama: "/demo/greenhouse-placeholder.svg" },
  { name: "Road 3", panorama: "/demo/greenhouse-placeholder.svg" },
  { name: "Road 4", panorama: "/demo/greenhouse-placeholder.svg" },
  { name: "Road 5", panorama: "/demo/greenhouse-placeholder.svg" },
  { name: "Road 6", panorama: "/demo/greenhouse-placeholder.svg" },
  { name: "Road 7", panorama: "/demo/greenhouse-placeholder.svg" },
];

const ZONE_MARKERS = [
  { zone: "A", pitch: -20, yaw: 30, title: "A구역", desc: "좌측 재배 라인", color: "#1D9E75" },
  { zone: "B", pitch: -10, yaw: 35, title: "B구역", desc: "우측 재배 라인", color: "#2D5BE3" },
  { zone: "C", pitch: -20, yaw: -70, title: "C구역", desc: "뒤쪽 좌측", color: "#B87A00" },
  { zone: "D", pitch: -8, yaw: 70, title: "D구역", desc: "뒤쪽 우측", color: "#C0392B" },
];

const ROAD_ZONE_MARKERS = {
  0: [
    { pitch: -30, yaw: -10, title: "입구", desc: "비닐하우스 전체 로드뷰", color: "#C0392B" },
  ],
  1: [
    { pitch: -30, yaw: -10, title: "입구", desc: "비닐하우스 전체 로드뷰", color: "#C0392B" },
  ],
  2: [
    { pitch: -12, yaw: -30, title: "D구역", desc: "입구쪽 왼쪽 재배 라인", color: "#C0392B" },
    { pitch: -10, yaw: 20, title: "C구역", desc: "입구쪽 오른쪽 재배 라인", color: "#B87A00" },
  ],
  3: [
    { pitch: -12, yaw: -20, title: "D구역", desc: "입구쪽 왼쪽 재배 라인", color: "#C0392B" },
    { pitch: -10, yaw: 30, title: "C구역", desc: "입구쪽 오른쪽 재배 라인", color: "#B87A00" },
  ],
  4: [
    { pitch: -5, yaw: -20, title: "D구역", desc: "입구쪽 왼쪽 재배 라인", color: "#C0392B" },
    { pitch: -5, yaw: 20, title: "C구역", desc: "입구쪽 오른쪽 재배 라인", color: "#B87A00" },
    { pitch: -30, yaw: -20, title: "B구역", desc: "뒤쪽 왼쪽 재배 라인", color: "#C0392B" },
    { pitch: -30, yaw: 20, title: "A구역", desc: "뒤쪽 오른쪽 재배 라인", color: "#B87A00" },
  ],
  5: [
    { pitch: 0, yaw: -30, title: "D구역", desc: "입구쪽 왼쪽 재배 라인", color: "#C0392B" },
    { pitch: 0, yaw: 10, title: "C구역", desc: "입구쪽 오른쪽 재배 라인", color: "#B87A00" },
    { pitch: -25, yaw: -40, title: "B구역", desc: "뒤쪽 왼쪽 재배 라인", color: "#C0392B" },
    { pitch: -25, yaw: 20, title: "A구역", desc: "뒤쪽 오른쪽 재배 라인", color: "#B87A00" },
  ],
  6: [
    { pitch: 0, yaw: -20, title: "D구역", desc: "입구쪽 왼쪽 재배 라인", color: "#C0392B" },
    { pitch: 0, yaw: 15, title: "C구역", desc: "입구쪽 오른쪽 재배 라인", color: "#B87A00" },
    { pitch: -20, yaw: -20, title: "B구역", desc: "뒤쪽 왼쪽 재배 라인", color: "#C0392B" },
    { pitch: -20, yaw: 20, title: "A구역", desc: "뒤쪽 오른쪽 재배 라인", color: "#B87A00" },
  ],
};

const SHARED_GUIDE_POINTS = [
  { pitch: -6, yaw: 94 }, { pitch: -7.5, yaw: 95.5 }, { pitch: -9, yaw: 97 },
  { pitch: -10.5, yaw: 98.5 }, { pitch: -12, yaw: 100 }, { pitch: -13.5, yaw: 101.5 },
  { pitch: -15, yaw: 103 }, { pitch: -16.5, yaw: 104.5 }, { pitch: -18, yaw: 106 },
  { pitch: -19.5, yaw: 107.5 }, { pitch: -21, yaw: 109 }, { pitch: -22.5, yaw: 110.5 },
  { pitch: -24, yaw: 112 }, { pitch: -25.5, yaw: 113.5 }, { pitch: -27, yaw: 115 },
  { pitch: -28.5, yaw: 116.5 }, { pitch: -30, yaw: 118 }, { pitch: -31.5, yaw: 119.5 },
  { pitch: -33, yaw: 121 }, { pitch: -34.5, yaw: 122.5 }, { pitch: -36, yaw: 124 },
  { pitch: -37.5, yaw: 125.5 }, { pitch: -39, yaw: 127 }, { pitch: -40.5, yaw: 128.5 },
  { pitch: -42, yaw: 130 },
  { pitch: -16, yaw: 50 }, { pitch: -16, yaw: 54 }, { pitch: -16, yaw: 58 },
  { pitch: -16, yaw: 62 }, { pitch: -16, yaw: 66 }, { pitch: -16, yaw: 70 },
  { pitch: -16, yaw: 74 }, { pitch: -16, yaw: 78 }, { pitch: -16, yaw: 82 },
  { pitch: -16, yaw: 86 }, { pitch: -16, yaw: 90 }, { pitch: -16, yaw: 94 },
  { pitch: -16, yaw: 98 }, { pitch: -16, yaw: 102 }, { pitch: -16, yaw: 106 },
  { pitch: -16, yaw: 110 }, { pitch: -16, yaw: 114 }, { pitch: -16, yaw: 118 },
  { pitch: -16, yaw: 122 }, { pitch: -16, yaw: 126 }, { pitch: -16, yaw: 130 },
  { pitch: -16, yaw: 134 }, { pitch: -16, yaw: 138 },
];

const createZoneLabelHotspot = (div, marker) => {
  div.classList.add("zone-label-hotspot");
  div.innerHTML = `
    <span class="zone-label-dot" style="background:${marker.color}"></span>
    <span class="zone-label-text"><strong>${marker.title}</strong><em>${marker.desc}</em></span>
  `;
};

const PannellumViewer = ({ panorama, zone, initialYaw = 0, hotSpots = [], scenes, firstScene, onSceneChange, onWatermelonClick }) => {
  const viewerRef = useRef(null);
  const containerId = `pano-${zone}`;

  useEffect(() => {
    let viewer;

    const toPannellumHotSpot = (spot) => {
      const hotSpot = {
        pitch: spot.pitch,
        yaw: spot.yaw,
        type: spot.type || "info",
        text: spot.text || spot.title,
      };

      if (spot.sceneId) hotSpot.sceneId = spot.sceneId;
      if (spot.cssClass) hotSpot.cssClass = spot.cssClass;
      if (spot.createTooltipFunc) hotSpot.createTooltipFunc = spot.createTooltipFunc;
      if (spot.createTooltipArgs) hotSpot.createTooltipArgs = spot.createTooltipArgs;
      if (spot.clickHandlerArgs) hotSpot.clickHandlerArgs = spot.clickHandlerArgs;
      if (spot.clickHandlerFunc) hotSpot.clickHandlerFunc = spot.clickHandlerFunc;
      if (spot.imgUrl) hotSpot.clickHandlerFunc = () => onWatermelonClick?.(spot);

      return hotSpot;
    };

    const startViewer = () => {
      const pannellum = window.pannellum;
      const el = document.getElementById(containerId);
      if (!pannellum || !el) return false;

      el.innerHTML = "";
      viewer = pannellum.viewer(containerId, scenes ? {
        default: {
          firstScene,
          sceneFadeDuration: 500,
          autoLoad: true,
          showZoomCtrl: true,
          showFullscreenCtrl: false,
          mouseZoom: true,
          hfov: 95,
        },
        scenes,
      } : {
        type: "equirectangular",
        panorama,
        autoLoad: true,
        showZoomCtrl: true,
        showFullscreenCtrl: false,
        mouseZoom: true,
        yaw: initialYaw,
        pitch: 0,
        hfov: 95,
        hotSpots: hotSpots.map(toPannellumHotSpot),
      });

      if (onSceneChange) viewer.on("scenechange", onSceneChange);
      viewerRef.current = viewer;
      return true;
    };

    if (!startViewer()) {
      const timer = window.setInterval(() => {
        if (startViewer()) window.clearInterval(timer);
      }, 120);

      return () => {
        window.clearInterval(timer);
        if (viewerRef.current) viewerRef.current.destroy();
      };
    }

    return () => {
      if (viewerRef.current) viewerRef.current.destroy();
    };
  }, [containerId, panorama, initialYaw, hotSpots, scenes, firstScene, onSceneChange, onWatermelonClick]);

  return (
    <div style={{ width: "100%", height: "100%", position: "relative", background: "#111" }}>
      <div id={containerId} style={{ position: "absolute", inset: 0 }} />
      <div style={{
        position: "absolute", top: "14px", left: "14px", zIndex: 2,
        background: "rgba(0,0,0,0.58)", color: "#fff", borderRadius: "22px",
        padding: "6px 12px", fontSize: "13px", fontWeight: "900",
      }}>360°</div>
    </div>
  );
};

const CapturedRoadviewViewer = ({ src, alt, fit = "cover" }) => {
  const [view, setView] = useState({ x: 0, y: 0, scale: 1.18 });
  const dragRef = useRef(null);

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const updateView = (next) => {
    setView((current) => {
      const resolved = typeof next === "function" ? next(current) : next;
      const scale = clamp(resolved.scale ?? current.scale, 1, 2.8);
      return {
        scale,
        x: clamp(resolved.x ?? current.x, -180 * scale, 180 * scale),
        y: clamp(resolved.y ?? current.y, -160 * scale, 160 * scale),
      };
    });
  };

  const startDrag = (event) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, originX: view.x, originY: view.y };
  };

  const moveDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    updateView({ ...view, x: drag.originX + event.clientX - drag.startX, y: drag.originY + event.clientY - drag.startY });
  };

  const endDrag = (event) => {
    if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null;
  };

  return (
    <div
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onDoubleClick={() => updateView({ x: 0, y: 0, scale: 1.18 })}
      style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", background: "#050505", touchAction: "none", cursor: dragRef.current ? "grabbing" : "grab" }}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        style={{
          width: "100%",
          height: "100%",
          objectFit: fit,
          display: "block",
          userSelect: "none",
          pointerEvents: "none",
          transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
          transformOrigin: "center center",
          transition: dragRef.current ? "none" : "transform 0.16s ease-out",
        }}
      />
      <div style={{ position: "absolute", left: "14px", bottom: "14px", borderRadius: "999px", background: "rgba(0,0,0,0.64)", color: "#fff", padding: "7px 12px", fontSize: "12px", fontWeight: "900" }}>드래그해서 둘러보기</div>
      <div style={{ position: "absolute", right: "14px", bottom: "14px", display: "flex", gap: "7px" }}>
        {[
          ["-", () => updateView((v) => ({ ...v, scale: v.scale - 0.18 }))],
          ["+", () => updateView((v) => ({ ...v, scale: v.scale + 0.18 }))],
        ].map(([label, onClick]) => (
          <button key={label} onClick={(event) => { event.stopPropagation(); onClick(); }} style={{ width: "32px", height: "32px", borderRadius: "50%", border: "none", background: "rgba(255,255,255,0.92)", color: "#111", fontSize: "18px", fontWeight: "900", cursor: "pointer" }}>{label}</button>
        ))}
      </div>
    </div>
  );
};

// ── 1. 스플래시 ──
const SplashScreen = ({ onNext }) => (
  <div style={{
    flex: 1, background: "#00C951",
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", gap: "16px",
  }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "120px" }}>
      <FieldILogo tone="white" width={250} />
    </div>
    <button onClick={onNext} style={{
      marginTop: "40px", padding: "12px 32px",
      background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.5)",
      borderRadius: "20px", color: "#fff", fontSize: "14px", cursor: "pointer",
    }}>
      시작하기 →
    </button>
  </div>
);

// ── 2. 온보딩 ──
const OnboardingScreen = ({ onNext }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "48px 24px 32px" }}>
    <div style={{ flex: 1 }}>
      <h1 style={{ fontSize: "26px", fontWeight: "800", lineHeight: "1.35", marginBottom: "12px" }}>
        안전하고 편리한 판매,<br />
        <span style={{ color: "#00C951" }}>FIELD-I</span>와 함께해요!
      </h1>
      <ul style={{ listStyle: "none", padding: 0, color: "#555", fontSize: "14px", lineHeight: "1.8" }}>
        <li>• 위치를 켜면 농장 위치와 농부의 위치를 알 수 있어요.</li>
        <li>• 알림 및 서비스 혜택을 받으려면 알림을 켜주세요.</li>
      </ul>
      <div style={{
        margin: "40px auto", width: "160px", height: "160px",
        background: "#f0f9f4", borderRadius: "24px",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <img src={framedPicture} alt="사진 등록" style={{ width: "116px", height: "116px", objectFit: "contain" }} />
      </div>
    </div>
    <GreenBtn onClick={onNext}>확인</GreenBtn>
  </div>
);

// ── 3. 로그인 ──
const LoginScreen = ({ onNext }) => {
  const logins = [
    { label: "Apple로 로그인", bg: "#000", color: "#fff", icon: "" },
    { label: "카카오톡으로 로그인", bg: "#FEE500", color: "#000", icon: "💬" },
    { label: "네이버로 로그인", bg: "#03C75A", color: "#fff", icon: "N" },
    { label: "페이스북으로 로그인", bg: "#1877F2", color: "#fff", icon: "f" },
    { label: "이메일 로그인", bg: "#4A90E2", color: "#fff", icon: "✉" },
  ];
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "40px 24px 32px", alignItems: "center" }}>
      <FieldILogo tone="green" width={116} />
      <img src={pinataImage} alt="시작 장식" style={{ width: "104px", height: "104px", objectFit: "contain", margin: "20px 0" }} />
      <h2 style={{ fontSize: "24px", fontWeight: "800", textAlign: "center", marginBottom: "32px", lineHeight: "1.4" }}>
        지금 <span style={{ color: "#00C951" }}>FIELD-I</span>와<br />판매를 시작하세요!
      </h2>
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "10px" }}>
        {logins.map((l, i) => (
          <button key={i} onClick={onNext} style={{
            width: "100%", padding: "16px", background: l.bg, color: l.color,
            border: "none", borderRadius: "12px", fontSize: "15px", fontWeight: "600",
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
          }}>
            <span style={{ fontSize: "16px", fontWeight: "800" }}>{l.icon}</span>
            {l.label}
          </button>
        ))}
      </div>
      <p style={{ marginTop: "20px", fontSize: "11px", color: "#aaa", textAlign: "center" }}>
        이 화면은 포트폴리오용 데모입니다.
      </p>
    </div>
  );
};

// ── 3-1. 얼굴 인식 ──
const FaceRecognitionScreen = ({ onNext }) => (
  <div className="face-recognition-screen">
    <span className="face-sparkle face-sparkle-one">✦</span>
    <span className="face-sparkle face-sparkle-two">✳</span>
    <span className="face-sparkle face-sparkle-three">＋</span>

    <div style={{ display: "flex", justifyContent: "center", marginBottom: "70px", marginTop: "-40px"}}>
      <FieldILogo tone="green" width={112} />
    </div>

    <section style={{textAlign: "center", marginBottom: "25px", marginTop: "-65px"}}>
      <h2 style={{ fontSize: "28px", fontWeight: "900", letterSpacing: 0, lineHeight: 1.25 }}>
        얼굴 인식을 <span style={{ color: "#00C951" }}>시작합니다</span>
      </h2>
      <p style={{ marginTop: "11px", fontSize: "17px", color: "#7a7a7a", fontWeight: "800" }}>
        정면을 바라봐 주세요 👀
      </p>
    </section>

    <div className="face-scan-shell">
      <div className="face-scan-rays" />
      <div className="face-photo-frame">
        <img src={demoFarmerAvatar} alt="익명화된 데모 사용자" className="face-photo" />
        <svg className="face-mesh" viewBox="0 0 220 220" aria-hidden="true">
          <g fill="none" stroke="#9BFF8A" strokeWidth="1.3" opacity="0.88">
            <path d="M110 34 84 54 65 84 66 126 88 166 110 185 132 166 154 126 155 84 136 54Z" />
            <path d="M84 54 102 70 86 88 65 84M136 54 118 70 134 88 155 84" />
            <path d="M86 88 104 92 110 108 116 92 134 88" />
            <path d="M66 126 92 122 110 132 128 122 154 126" />
            <path d="M88 166 110 154 132 166M92 122 86 88M128 122 134 88" />
            <path d="M104 92 96 116 110 132 124 116 116 92M96 116H124" />
            <path d="M84 54 110 34 136 54M88 166 66 126M132 166 154 126" />
          </g>
          <g fill="#DFFF8A">
            {[
              [110,34],[84,54],[136,54],[65,84],[86,88],[104,92],[116,92],[134,88],[155,84],
              [96,116],[124,116],[66,126],[92,122],[110,132],[128,122],[154,126],[88,166],[110,154],[132,166],[110,185]
            ].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="3" />)}
          </g>
        </svg>
      </div>
    </div>

    <div className="face-status-card">
      <div className="face-status-icon">
        <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M10 4H6a2 2 0 0 0-2 2v4M22 4h4a2 2 0 0 1 2 2v4M10 28H6a2 2 0 0 1-2-2v-4M22 28h4a2 2 0 0 0 2-2v-4" fill="none" stroke="#00C951" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M11 17c1.2 2 3 3 5 3s3.8-1 5-3M12 13h.1M20 13h.1" fill="none" stroke="#00C951" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </div>
      <div>
        <p style={{ fontSize: "17px", fontWeight: "900", color: "#222" }}>얼굴 인식을 시작합니다</p>
        <p style={{ fontSize: "14px", fontWeight: "800", color: "#00A944", marginTop: "2px" }}>잠시만 기다려 주세요 ⏳</p>
      </div>
    </div>

    <div className="face-tip-card">
      <span className="face-tip-badge">TIP</span>
      <p>밝은 곳에서 정면을 바라보면<br />더 빠르고 정확하게 인식돼요!</p>
    </div>

    <button onClick={onNext} className="face-complete-btn">인식 완료</button>
  </div>
);

// ── 4. 웰컴 ──
const WelcomeScreen = ({ onNext }) => (
  <div style={{
    flex: 1, background: "#00C951",
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "space-between",
    padding: "48px 24px 40px",
  }}>
    <div style={{ textAlign: "center", width: "100%" }}>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <FieldILogo tone="white" width={116} />
      </div>
      <h2 style={{ color: "#fff", fontSize: "22px", fontWeight: "800", marginTop: "8px", lineHeight: "1.4" }}>
        <span style={{ color: "#FFEE58" }}>데모 사용자</span>님의 프로필이<br />완성되었어요!
      </h2>
    </div>
    <div style={{ textAlign: "center", position: "relative", width: "100%", minHeight: "278px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <p style={{ color: "#fff", fontSize: "18px", fontWeight: "600", marginBottom: "55px" }}>Welcome!</p>
      <div style={{
        position: "relative", width: "242px", height: "215px",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ position: "absolute", inset: "2px 8px 16px", borderRadius: "49% 51% 45% 55% / 47% 42% 58% 53%", background: "rgba(255,255,255,0.92)" }} />
        <div style={{ position: "absolute", inset: "-22px -18px -8px", borderRadius: "49% 51% 45% 55% / 47% 42% 58% 53%", border: "28px solid rgba(180,247,167,0.72)" }} />
        <div style={{ position: "absolute", inset: "-42px -38px -28px", borderRadius: "49% 51% 45% 55% / 47% 42% 58% 53%", border: "24px solid rgba(79,219,103,0.65)" }} />
        <img src={haloSmile} alt="프로필 이미지" style={{ position: "relative", zIndex: 1, width: "118px", height: "118px", objectFit: "contain" }} />
        <div style={{
          position: "absolute", zIndex: 2, left: "50%", bottom: "0", transform: "translateX(-50%)",
          background: "#fff", border: "3px solid #00C951", borderRadius: "999px",
          padding: "13px 34px", minWidth: "150px",
          fontSize: "20px", fontWeight: "900", color: "#111",
          boxShadow: "0 8px 18px rgba(0,0,0,0.08)",
        }}>아이고종강이야</div>
      </div>
    </div>
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "12px" }}>
      <GreenBtn onClick={onNext} style={{ background: "#fff", color: "#00C951" }}>시작하기</GreenBtn>
      <button style={{ background: "none", border: "none", color: "rgba(255,255,255,0.7)", fontSize: "13px", cursor: "pointer" }}>
        다시 만들고 싶어요
      </button>
    </div>
  </div>
);

// ── 5. 홈 ──
const HomeScreen = ({ onNav }) => {
  const veggies = ["오이", "양배추", "무", "배추", "당근"];
  const fruits = ["딸기", "사과", "참외", "복숭아", "포도"];
  const emoji = { 오이: "🥒", 양배추: "🥬", 무: "🥕", 배추: "🥬", 당근: "🥕", 딸기: "🍓", 사과: "🍎", 참외: "🍈", 복숭아: "🍑", 포도: "🍇" };
  return (
    <div style={{ flex: 1, overflowY: "auto", background: "#fff" }}>
      <div style={{ padding: "10px 16px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <FieldILogo tone="green" width={112} />
        <div style={{ display: "flex", gap: "12px" }}>
          <button aria-label="알림" style={{ border: "none", background: "transparent", padding: 0, cursor: "pointer", display: "inline-flex" }}>
            <NotificationBell size={25} />
          </button>
          <button aria-label="설정" style={{ border: "none", background: "transparent", padding: 0, cursor: "pointer", display: "inline-flex", transform: "translateY(2px)" }}><SettingsIcon size={25} /></button>
        </div>
      </div>
      <div style={{ padding: "0 16px 8px" }}>
        <p style={{ fontWeight: "700", fontSize: "17px", marginBottom: "7px", color: "#111" }}>농부 찾기</p>
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          border: "1px solid #eee", borderRadius: "24px", padding: "9px 16px",
        }}>
          <span style={{ color: "#aaa" }}>🔍</span>
          <input placeholder="Search" style={{ border: "none", outline: "none", flex: 1, fontSize: "14px" }} />
        </div>
      </div>
      <div style={{ padding: "0 16px 6px" }}>
        <p style={{ fontWeight: "700", fontSize: "16px", marginBottom: "8px", color: "#111" }}>채소</p>
        <div style={{ display: "flex", gap: "9px", overflowX: "auto", paddingBottom: "6px" }}>
          {veggies.map(v => (
            <button key={v} onClick={() => onNav("category")} style={{
              minWidth: "68px", height: "74px", background: "#f5faf6",
              border: "1px solid #e0f0e5", borderRadius: "16px",
              display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", gap: "4px", cursor: "pointer", color: "#111",
            }}>
              <span style={{ fontSize: "26px" }}>{emoji[v]}</span>
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#111" }}>{v}</span>
            </button>
          ))}
        </div>
        <p style={{ fontWeight: "700", fontSize: "16px", margin: "8px 0 8px", color: "#111" }}>과일</p>
        <div style={{ display: "flex", gap: "9px", overflowX: "auto", paddingBottom: "6px" }}>
          {fruits.map(f => (
            <button key={f} onClick={() => onNav("category")} style={{
              minWidth: "68px", height: "74px", background: "#f5faf6",
              border: "1px solid #e0f0e5", borderRadius: "16px",
              display: "flex", flexDirection: "column", alignItems: "center",
              justifyContent: "center", gap: "4px", cursor: "pointer", color: "#111",
            }}>
              <span style={{ fontSize: "26px" }}>{emoji[f]}</span>
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#111" }}>{f}</span>
            </button>
          ))}
        </div>
      </div>
      <div style={{
        margin: "8px 16px", height: "112px", borderRadius: "0", overflow: "hidden",
        background: "#C9F6FF", position: "relative", boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
      }}>
        <p style={{
          position: "absolute", left: "10px", top: "17px", zIndex: 2,
          fontSize: "16px", fontWeight: "900", color: "#050505", letterSpacing: "-0.5px",
        }}>자기야, 우리 민주 농장에</p>
        <img src={demoTeam} alt="익명화된 FIELD-I 데모 팀" style={{
          position: "absolute", left: "45px", bottom: "0", zIndex: 1,
          width: "138px", height: "86px", objectFit: "cover", objectPosition: "50% 58%",
        }} />
        <p style={{
          position: "absolute", right: "9px", top: "15px", zIndex: 2,
          fontSize: "42px", fontWeight: "900", color: "#050505", letterSpacing: "-2px", lineHeight: 1,
        }}>FIELD-I</p>
        <p style={{
          position: "absolute", right: "12px", bottom: "19px", zIndex: 2,
          fontSize: "17px", fontWeight: "900", color: "#050505", letterSpacing: "-0.8px",
        }}>놓아 주자ㅋ</p>
      </div>
      <div style={{ padding: "0 16px 12px" }}>
        <p style={{ fontWeight: "700", fontSize: "16px", marginBottom: "8px", color: "#111" }}>오늘의 수확</p>
        <div style={{
          border: "1px solid #eee", borderRadius: "14px", padding: "14px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <p style={{ fontSize: "11px", color: "#00C951", fontWeight: "600" }}>샘플 농장 A</p>
            <p style={{ fontWeight: "700", fontSize: "15px" }}>데모 농부 A</p>
            <p style={{ fontSize: "12px", color: "#888" }}>주소 | 대전 대덕구 오정동 99번지</p>
          </div>
          <span style={{ fontSize: "36px" }}>🍓</span>
        </div>
      </div>
    </div>
  );
};

// ── 6. 카테고리 (채소 목록) ──
const CategoryScreen = ({ onBack, onNav }) => {
  const farmers = [
    { farm: "샘플 농장 A", name: "데모 농부 A", star: 5.0, addr: "충청권 데모 지역 A", img: demoFarmerAvatar },
    { farm: "샘플 농장 B", name: "데모 농부 B", star: 4.9, addr: "충청권 데모 지역 B", img: demoFarmerAvatar },
    { farm: "샘플 농장 C", name: "데모 농부 C", star: 4.8, addr: "충청권 데모 지역 C", img: demoFarmerAvatar },
    { farm: "샘플 농장 D", name: "데모 농부 D", star: 4.7, addr: "충청권 데모 지역 D", img: demoFarmerAvatar },
    { farm: "샘플 농장 E", name: "데모 농부 E", star: 4.6, addr: "충청권 데모 지역 E", img: demoFarmerAvatar },
    { farm: "샘플 농장 F", name: "데모 농부 F", star: 4.5, addr: "충청권 데모 지역 F", img: demoFarmerAvatar },
    { farm: "샘플 농장 G", name: "데모 농부 G", star: 4.4, addr: "충청권 데모 지역 G", img: demoFarmerAvatar },
    { farm: "샘플 농장 H", name: "데모 농부 H", star: 4.3, addr: "충청권 데모 지역 H", img: demoFarmerAvatar },
  ];
  const tabs = ["오이", "양배추", "무", "배추", "당근", "토마토"];
  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", background: "#fff" }}>
      <div style={{ padding: "14px 16px 12px", display: "grid", gridTemplateColumns: "40px 1fr 40px", alignItems: "center" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#111" }}>←</button>
        <p style={{ fontWeight: "800", fontSize: "24px", textAlign: "center" }}>채소</p>
        <div />
      </div>
      <div style={{ display: "flex", gap: "0", overflowX: "auto", borderBottom: "1px solid #eee" }}>
        {tabs.map((t, i) => (
          <button key={t} style={{
            minWidth: "78px", padding: "12px 10px", border: "none", background: "none",
            fontWeight: i === 3 ? "800" : "700", fontSize: "18px",
            borderBottom: i === 3 ? "2px solid #222" : "none",
            cursor: "pointer", whiteSpace: "nowrap", color: i === 3 ? "#000" : "#bbb",
          }}>{t}</button>
        ))}
      </div>
      <div style={{ padding: "12px 16px 6px" }}>
        <button style={{
          border: "1px solid #ddd", borderRadius: "20px", padding: "6px 14px",
          fontSize: "13px", background: "#fff", color: "#888", cursor: "pointer", fontWeight: "700",
        }}><SortTriangles size={12} /> 추천순</button>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", WebkitOverflowScrolling: "touch" }}>
        {farmers.map((f, i) => (
          <button key={i} onClick={() => onNav("farmer_detail")} style={{
            width: "100%", minHeight: "116px", padding: "10px 18px 10px 22px", border: "none", background: "#fff",
            borderBottom: "1px solid #f0f0f0", display: "flex",
            alignItems: "center", gap: "12px", cursor: "pointer", textAlign: "left",
            color: "#111",
          }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: "13px", color: "#111", fontWeight: "800", marginBottom: "5px" }}>{f.farm}</p>
              <p style={{ fontWeight: "800", fontSize: "19px", display: "flex", alignItems: "center", gap: "4px", whiteSpace: "nowrap" }}>
                <span style={{ color: "#111" }}>{f.name}</span>
                <span style={{ color: "#FFC400", fontSize: "18px", marginLeft: "6px" }}>★</span>
                <span style={{ color: "#111" }}>{f.star.toFixed(1)}</span>
                <span style={{ color: "#bbb", fontSize: "12px", fontWeight: "800" }}>(10+)</span>
              </p>
              <p style={{ fontSize: "12px", color: "#555", marginTop: "5px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>주소 | {f.addr}</p>
            </div>
            <div style={{
              width: "120px", height: "104px", overflow: "hidden",
              display: "flex", alignItems: "flex-start", justifyContent: "center",
              flexShrink: 0, background: "#fff",
            }}>
              <img src={f.img} alt={`${f.name} 사진`} style={{
                width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 3%",
                display: "block", transform: "scale(1.08)",
              }} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};


// ── 7. 농부 상세 ──
const FarmerDetailScreen = ({ onBack, onNav }) => {
  const [detailTab, setDetailTab] = useState("정보");
  const [selectedMetric, setSelectedMetric] = useState("sugar");
  const [certificateOpen, setCertificateOpen] = useState(false);
  const tabs = ["정보", "로드뷰", "데이터", "스토리"];
  const farmerDetailGreenhouse = "/farmer-detail/greenhouse.png";
  const organicMark = "/demo/certification-placeholder.svg";
  const organicCertificate = "/demo/certification-placeholder.svg";
  const crops = [
    { name: "딸기", img: "/crops/strawberryyy.png" },
    { name: "수박", img: "/crops/waterme_long.png" },
    { name: "배추", img: "/crops/be_chu.png" },
  ];
  const metricData = {
    sugar: {
      type: "sugar", label: "당도", value: "11.8", unit: "Brix", status: "높음",
      range: "수박 권장 범위 10.0 ~ 13.0 Brix", min: "0", midLeft: "8.0", mid: "10.0", midRight: "13.0", max: "15.0", needle: 62,
      title: "당도가 높아요!", desc: "현재 당도가 높아 맛이 좋은 수박이 자라고 있어요. 지금 상태를 유지하면 더욱 달콤한 수확이 기대돼요.",
      stagesTitle: "당도 단계별 영향",
      stages: [
        ["매우 낮음", "~8.0 Brix", "맛이 밍밍하고 상품 가치가 떨어질 수 있어요.", "#F03A33"],
        ["낮음", "8.0~10.0 Brix", "단맛이 부족해 아쉬운 맛이 날 수 있어요.", "#FF8A00"],
        ["적정", "10.0~13.0 Brix", "단맛과 품질이 좋은 최적 상태예요.", "#12A947"],
        ["높음", "13.0~15.0 Brix", "달콤하고 맛있는 수박으로 성장하고 있어요.", "#139DDB"],
        ["매우 높음", "15.0+ Brix", "과숙 위험이 있어 열과를 확인해야 해요.", "#965CF4"],
      ],
      tip: "당도를 높이려면 충분한 일조량을 확보하고, 수확 전 과도한 관수는 줄여주세요.",
    },
    water: {
      type: "water", label: "토양수분", value: "42", unit: "%", status: "적정 범위",
      range: "수박 권장 범위 35 ~ 60%", min: "0%", midLeft: "35%", mid: "42%", midRight: "60%", max: "100%", needle: 42,
      title: "생육에 좋아요!", desc: "토양수분이 적정 범위 내에 있어 뿌리 활력이 좋고 광합성이 원활해요.",
      stagesTitle: "토양수분 단계별 영향",
      stages: [
        ["매우 낮음", "0~20%", "수분 부족으로 잎이 시들고 성장이 저하돼요.", "#F03A33"],
        ["낮음", "20~35%", "수분이 부족해 열매 비대가 둔해질 수 있어요.", "#FF8A00"],
        ["적정", "35~60%", "뿌리 활력이 좋고 건강한 생육이 이루어져요.", "#12A947"],
        ["높음", "60~80%", "과습으로 호흡이 저하될 수 있어요.", "#139DDB"],
        ["매우 높음", "80~100%", "지속적인 과습은 생육 불량의 원인이 돼요.", "#965CF4"],
      ],
      tip: "현재 토양수분을 유지하며, 토양이 마르면 관수를 진행해 주세요.",
    },
    ph: {
      type: "ph", label: "pH", value: "6.3", unit: "", status: "적정 범위",
      range: "수박 권장 범위 5.8 ~ 6.5", min: "산성", midLeft: "5.0", mid: "6.3", midRight: "6.5", max: "알칼리성", needle: 52,
      title: "pH가 적정 범위예요!", desc: "현재 pH는 영양분 흡수가 잘 이루어지는 최적의 범위입니다. 안정적인 생육이 기대돼요.",
      stagesTitle: "pH 단계별 영향",
      stages: [
        ["매우 낮음", "~5.0", "산성이 강해 양분 흡수가 어려워질 수 있어요.", "#F03A33"],
        ["낮음", "5.0~5.8", "일부 영양소 흡수가 제한될 수 있어요.", "#FF8A00"],
        ["적정", "5.8~6.5", "영양분 흡수가 원활한 건강한 범위예요.", "#12A947"],
        ["높음", "6.5~7.0", "일부 미량요소 흡수가 감소할 수 있어요.", "#139DDB"],
        ["매우 높음", "7.0~8.0", "알칼리성이 강해 생육 저하 위험이 있어요.", "#965CF4"],
      ],
      tip: "pH가 높아지면 산성 비료를, 낮아지면 석회질 비료를 소량씩 사용해 주세요.",
    },
    co2: {
      type: "co2", label: "CO₂", value: "420", unit: "ppm", status: "적정 범위",
      range: "수박 권장 범위 350 ~ 800 ppm", min: "0", midLeft: "350", mid: "420", midRight: "800", max: "1500", needle: 46,
      title: "CO₂ 농도가 적정해요!", desc: "현재 CO₂ 농도는 수박 광합성에 적절한 환경이에요. 품질 좋은 수박이 자랄 수 있어요.",
      stagesTitle: "CO₂ 단계별 영향",
      stages: [
        ["매우 낮음", "~350 ppm", "광합성이 줄어 생육이 느려질 수 있어요.", "#F03A33"],
        ["낮음", "350~800 ppm", "광합성이 다소 부족해질 수 있어요.", "#FF8A00"],
        ["적정", "350~800 ppm", "광합성이 활발해 건강하게 자라요.", "#12A947"],
        ["높음", "800~1200 ppm", "환기 부족 시 생육 불균형이 생길 수 있어요.", "#139DDB"],
        ["매우 높음", "1200 ppm~", "과도한 CO₂는 생육이 저하돼요.", "#965CF4"],
      ],
      tip: "환기를 적절히 해주고, 낮에는 CO₂가 너무 높아지지 않도록 관리해 주세요.",
    },
    ec: {
      type: "ec", label: "EC", value: "1.2", unit: "dS/m", status: "적정 범위",
      range: "수박 권장 범위 1.0 ~ 2.0 dS/m", min: "0", midLeft: "1.0", mid: "1.2", midRight: "2.0", max: "3.0+", needle: 50,
      title: "EC가 적정 범위예요!", desc: "양분 농도가 적절하여 수박이 건강하게 자라고 있어요. 수확량과 당도에 좋은 상태예요.",
      stagesTitle: "EC 단계별 영향",
      stages: [
        ["매우 낮음", "~0.8 dS/m", "양분이 부족해 생육이 느려질 수 있어요.", "#F03A33"],
        ["낮음", "0.8~1.0 dS/m", "양분 부족이 시작돼 수확량이 감소할 수 있어요.", "#FF8A00"],
        ["적정", "1.0~2.0 dS/m", "양분 농도가 적절한 최적 상태예요.", "#12A947"],
        ["높음", "2.0~3.0 dS/m", "과다 시 잎 끝 마름이 나타날 수 있어요.", "#139DDB"],
        ["매우 높음", "3.0+ dS/m", "뿌리 손상과 품질 저하 위험이 있어요.", "#965CF4"],
      ],
      tip: "EC가 높아지면 물 주기나 배액을 확인해 주세요.",
    },
    air: {
      type: "air", label: "공기질", value: "43", unit: "AQI", status: "좋음",
    },
  };
  const stories = [
    { img: "/demo/greenhouse-placeholder.svg", title: "오늘은 비료 작업을 했어요", desc: "A구역부터 천천히 생육 상태를 확인했어요.", time: "2일 전" },
    { img: "/demo/greenhouse-placeholder.svg", title: "첫 수확 시작!", desc: "올해도 잘 부탁드려요", time: "5일 전" },
    { img: "/demo/greenhouse-placeholder.svg", title: "무럭무럭 자라고 있는 배추들!", desc: "하우스 안쪽까지 초록초록합니다.", time: "1주일 전" },
    { img: "/demo/greenhouse-placeholder.svg", title: "새 비료를 줬어요", desc: "토양수분과 온도 모두 안정적이에요.", time: "방금 전" },
  ];
  const tradeInfo = [
    { label: "누적 판매", value: "1,049건", iconImg: "/farmer-detail/cart.png" },
    { label: "재구매율", value: "92%", icon: "↻" },
    { label: "평균 평점", value: "4.9", icon: "☆" },
    { label: "리뷰 수", value: "132개", iconImg: "/farmer-detail/person.png" },
  ];

  const SectionTitle = ({ title, action = true, color = "#111" }) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
      <h2 style={{ fontSize: "20px", fontWeight: "900", margin: 0, color }}>{title}</h2>
      {action && <button style={{ border: "none", background: "transparent", color: "#333", fontSize: "13px", fontWeight: "800", cursor: "pointer" }}>더보기 〉</button>}
    </div>
  );

  const InfoTab = () => (
    <>
      <section style={{ padding: "26px 22px 24px" }}>
        <SectionTitle title="판매 중 작물" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
          {crops.map((crop) => (
            <div key={crop.name} style={{ borderRadius: "12px", overflow: "hidden", background: "#fff", boxShadow: "0 8px 22px rgba(0,0,0,0.07)" }}>
              <img src={crop.img} alt={crop.name} style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", display: "block" }} />
              <p style={{ textAlign: "center", padding: "12px 0", fontSize: "15px", fontWeight: "900" }}>{crop.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "0 22px 24px" }}>
        <SectionTitle title="거래 정보" action={false} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
          {tradeInfo.map((info) => (
            <div key={info.label} style={{ border: "1px solid #eee", borderRadius: "11px", padding: "12px 4px", textAlign: "center", background: "#fff" }}>
              <p style={{ fontSize: "11px", color: "#777", fontWeight: "800" }}>{info.label}</p>
              <p style={{ fontSize: "20px", fontWeight: "900", marginTop: "8px" }}>{info.value}</p>
              {info.iconImg ? (
                <img src={info.iconImg} alt="" style={{ width: "27px", height: "27px", objectFit: "contain", margin: "8px auto 0", display: "block" }} />
              ) : (
                <p style={{ fontSize: "21px", color: "#12B64B", marginTop: "8px" }}>{info.icon}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "0 22px 26px" }}>
        <SectionTitle title="신뢰도" action={false} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 130px", gap: "18px", alignItems: "end" }}>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "9px" }}>
            {["FIELD-I 인증 농가", "데이터 공개율 100%", "최근 업데이트 2시간 전", "거래 완료 1,049건", "리뷰 132개"].map((item) => (
              <li key={item} style={{ fontSize: "14px", fontWeight: "800", color: "#333" }}><span style={{ color: "#19B84A", marginRight: "7px" }}>●</span>{item}</li>
            ))}
          </ul>
          <div style={{ textAlign: "center" }}>
            <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "120px", height: "40px", borderRadius: "20px", background: "#18B84A", color: "#fff", fontSize: "15px", fontWeight: "900", marginBottom: "12px" }}>FIELD-I 인증<br /></div>
            <img src={farmerDetailGreenhouse} alt="하우스 일러스트" style={{ width: "124px", height: "78px", borderRadius: "12px", objectFit: "contain", opacity: 0.9 }} />
          </div>
        </div>
        <button onClick={() => setCertificateOpen(true)} style={{
          width: "100%", marginTop: "16px", padding: "12px", border: "1px solid #e4eee7",
          borderRadius: "14px", background: "#fff", display: "grid", gridTemplateColumns: "96px 1fr",
          gap: "12px", alignItems: "center", textAlign: "left", cursor: "pointer",
          boxShadow: "0 8px 20px rgba(0,0,0,0.04)", color: "#111",
        }}>
          <img src={organicCertificate} alt="유기농 인증서" style={{ width: "96px", height: "124px", objectFit: "cover", objectPosition: "top center", borderRadius: "8px", border: "1px solid #e8e8e8" }} />
          <div>
            <p style={{ fontSize: "17px", fontWeight: "900", color: "#0B9D3A" }}>유기농 인증서</p>
            <p style={{ marginTop: "7px", fontSize: "13px", lineHeight: 1.45, color: "#555", fontWeight: "700" }}>농산물 제조·가공 및 취급 기준 적합 인증</p>
            <span style={{ display: "inline-flex", marginTop: "12px", padding: "7px 11px", borderRadius: "999px", background: "#F0FFF5", color: "#0B9D3A", fontSize: "12px", fontWeight: "900" }}>인증서 크게 보기</span>
          </div>
        </button>
      </section>
    </>
  );

  const RoadviewTab = () => (
    <section style={{ padding: "26px 22px 28px" }}>
      <SectionTitle title="농장 실시간 보기" action={false} color="#0BA543" />
      <button onClick={() => onNav("roadview_list")} style={{ width: "100%", border: "none", borderRadius: "18px", overflow: "hidden", padding: 0, minHeight: "190px", position: "relative", cursor: "pointer", textAlign: "left", background: "#EFFFF0", boxShadow: "0 12px 28px rgba(0,0,0,0.09)" }}>
        <img src={farmerDetailGreenhouse} alt="농장 로드뷰" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", objectPosition: "right center", background: "#F4FFFA" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(235,255,238,0.98) 0%, rgba(235,255,238,0.82) 48%, rgba(235,255,238,0.12) 100%)" }} />
        <div style={{ position: "relative", zIndex: 1, padding: "22px" }}>
          <p style={{ color: "#0BA543", fontSize: "21px", fontWeight: "900" }}>1동 로드뷰</p>
          <p style={{ color: "#555", fontSize: "14px", fontWeight: "700", marginTop: "8px", lineHeight: 1.45 }}>샘플 농장의 하우스 내부를<br />360도 로드뷰로 확인해보세요.</p>
          <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", marginTop: "22px", height: "42px", minWidth: "116px", borderRadius: "999px", background: "#19BF4D", color: "#fff", fontWeight: "900", fontSize: "15px" }}>농장 보기</span>
        </div>
      </button>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "16px" }}>
        {["A구역", "B구역", "C구역", "D구역"].map((zone, i) => (
          <div key={zone} style={{ padding: "16px", borderRadius: "14px", border: "1px solid #e9efe9", background: i === 0 ? "#F0FFF5" : "#fff" }}>
            <p style={{ fontSize: "13px", color: "#0BA543", fontWeight: "900" }}>{zone}</p>
            <p style={{ fontSize: "18px", fontWeight: "900", marginTop: "6px" }}>{i === 0 ? "정상" : i === 1 ? "관찰" : "양호"}</p>
            <p style={{ fontSize: "12px", color: "#777", marginTop: "6px", lineHeight: 1.45 }}>최근 촬영 2시간 전</p>
          </div>
        ))}
      </div>
    </section>
  );

  const DataTab = () => {
    const metric = metricData[selectedMetric];
    const metricKeys = ["sugar", "water", "ph", "co2", "ec", "air"];
    const gaugeRotation = -90 + (metric.needle / 100) * 180;
    const isAir = selectedMetric === "air";
    const airItems = [
      ["미세먼지 (PM2.5)", "19", "㎍/m³", "좋음", "#2387E8", 24],
      ["초미세먼지 (PM10)", "28", "㎍/m³", "좋음", "#2387E8", 31],
      ["이산화질소 (NO₂)", "12", "ppb", "좋음", "#2387E8", 18],
      ["오존 (O₃)", "38", "ppb", "보통", "#12A947", 45],
      ["일산화탄소 (CO)", "0.3", "ppm", "좋음", "#2387E8", 16],
      ["아황산가스 (SO₂)", "3", "ppb", "좋음", "#2387E8", 18],
    ];
    const weatherItems = [
      ["temp", "온도", "28.6", "℃", "적정"],
      ["water", "습도", "58", "%", "적정"],
      ["sun", "일사량", "623", "W/m²", "적정"],
      ["rain", "강수량", "0", "mm", "-"],
      ["wind", "풍속", "2.1", "m/s", "약풍"],
    ];

    return (
      <section style={{ padding: "24px 18px 26px" }}>
        <div style={{ marginBottom: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <h2 style={{ fontSize: "22px", fontWeight: "900", margin: 0, color: "#111" }}>작물 생육 인사이트</h2>
            <span style={{ width: "20px", height: "20px", borderRadius: "50%", border: "1.5px solid #9da0a8", color: "#8b8e98", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "900" }}>i</span>
          </div>
          <p style={{ marginTop: "6px", color: "#6f6a7a", fontSize: "13px", fontWeight: "700" }}>주요 환경 데이터가 수박 생육에 미치는 영향</p>
        </div>

        <div style={{ border: "1px solid #ececf0", borderRadius: "14px", overflowX: "auto", overflowY: "hidden", display: "flex", marginBottom: "18px", WebkitOverflowScrolling: "touch" }}>
          {metricKeys.map((key) => {
            const item = metricData[key];
            const active = selectedMetric === key;
            return (
              <button key={key} onClick={() => setSelectedMetric(key)} style={{
                flex: "0 0 auto", minWidth: key === "air" ? "124px" : item.label.length > 3 ? "104px" : "72px", minHeight: "58px", border: "none", borderRight: key === "air" ? "none" : "1px solid #f1f1f4",
                background: active ? "#fff" : "#fcfcfd", color: active ? "#0BA543" : "#5f586c",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "7px",
                fontSize: "13px", fontWeight: "900", whiteSpace: "nowrap", boxShadow: active ? "0 0 0 1px #e4e4e8 inset, 0 4px 12px rgba(0,0,0,0.04)" : "none",
              }}>
                <MetricLogo type={item.type} size={24} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {isAir ? (
          <>
            <article style={{ border: "1px solid #ececf0", borderRadius: "14px", padding: "18px 16px 20px", background: "#fff" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                <h3 style={{ margin: 0, fontSize: "21px", fontWeight: "900", color: "#111" }}>현재 공기질</h3>
                <span style={{ padding: "7px 13px", borderRadius: "10px", background: "#E4F8EC", color: "#0BA543", fontSize: "14px", fontWeight: "900" }}>좋음</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "0.82fr 1.18fr", gap: "16px", alignItems: "center", marginBottom: "18px" }}>
                <svg width="100%" viewBox="0 0 150 145" aria-label="AQI 게이지" style={{ display: "block" }}>
                  <path d="M29 112a51 51 0 1 1 92 0" fill="none" stroke="#E5E5E8" strokeWidth="17" strokeLinecap="round" />
                  <path d="M34 101a51 51 0 0 1 30-36" fill="none" stroke="#2387E8" strokeWidth="15" strokeLinecap="round" />
                  <text x="75" y="89" textAnchor="middle" fontSize="35" fontWeight="900" fill="#111">43</text>
                  <text x="75" y="116" textAnchor="middle" fontSize="17" fontWeight="900" fill="#222">AQI</text>
                </svg>
                <div>
                  <p style={{ color: "#0BA543", fontSize: "18px", fontWeight: "900", lineHeight: 1.35 }}>현재 공기질은 좋음입니다.</p>
                  <p style={{ marginTop: "12px", color: "#34313b", fontSize: "14px", lineHeight: 1.65, fontWeight: "700" }}>깨끗한 공기가 수박 생육에 긍정적인 영향을 주고 있어요.</p>
                </div>
              </div>

              <div style={{ border: "1px solid #eef0f3", borderRadius: "12px", padding: "12px", display: "flex", flexDirection: "column", gap: "10px", background: "#fff" }}>
                {airItems.map(([label, value, unit, status, color, progress]) => (
                  <div key={label} style={{ display: "grid", gridTemplateColumns: "1fr 68px 52px 82px", gap: "8px", alignItems: "center", borderBottom: label === "아황산가스 (SO₂)" ? "none" : "1px solid #f0f0f2", paddingBottom: label === "아황산가스 (SO₂)" ? 0 : "9px" }}>
                    <span style={{ fontSize: "13px", color: "#292532", fontWeight: "800", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label}</span>
                    <span style={{ fontSize: "17px", color: "#111", fontWeight: "900", textAlign: "right" }}>{value}<small style={{ fontSize: "10px", marginLeft: "3px", fontWeight: "700" }}>{unit}</small></span>
                    <span style={{ padding: "5px 8px", borderRadius: "999px", background: color === "#12A947" ? "#E4F8EC" : "#EAF4FF", color, fontSize: "11px", fontWeight: "900", textAlign: "center" }}>{status}</span>
                    <span style={{ height: "6px", borderRadius: "999px", background: "#E1E3E8", overflow: "hidden" }}>
                      <span style={{ display: "block", height: "100%", width: `${progress}%`, borderRadius: "999px", background: color }} />
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: "18px", borderRadius: "12px", border: "1px solid #DDF0E4", background: "linear-gradient(135deg, #F1FFF6, #FBFFFC)", padding: "14px", display: "grid", gridTemplateColumns: "58px 1fr", gap: "12px", alignItems: "center" }}>
                <MetricLogo type="co2" size={50} color="#0BA543" />
                <div>
                  <p style={{ color: "#0BA543", fontSize: "17px", fontWeight: "900" }}>현재 공기질은 매우 좋은 상태입니다!</p>
                  <ul style={{ margin: "8px 0 0", padding: 0, listStyle: "none", display: "grid", gap: "5px", color: "#34313b", fontSize: "12.5px", lineHeight: 1.45, fontWeight: "700" }}>
                    {["깨끗한 공기는 광합성을 촉진합니다.", "병해 발생 가능성을 낮춥니다.", "건강한 잎과 줄기 성장에 도움이 됩니다.", "당도 형성에 긍정적인 영향을 줍니다."].map((text) => (
                      <li key={text} style={{ display: "grid", gridTemplateColumns: "16px 1fr", gap: "6px", alignItems: "start" }}>
                        <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#E4F8EC", display: "inline-flex", alignItems: "center", justifyContent: "center", marginTop: "2px" }}>
                          <svg width="9" height="9" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.2 5 8.7 9.8 3.4" fill="none" stroke="#0BA543" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </span>
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            <section style={{ marginTop: "16px" }}>
              <h3 style={{ margin: "0 0 12px", fontSize: "18px", fontWeight: "900", color: "#111" }}>공기질 단계별 작물 영향</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {[
                  ["좋음", "#0BA543", "광합성 원활", "병해충 위험 감소", "당도 향상 기대", true],
                  ["보통", "#E89B00", "생육 영향 적음", "지속 관찰 필요", "", null],
                  ["나쁨", "#F22525", "광합성 저하", "생육 스트레스 증가", "당도 저하 가능", false],
                ].map(([title, color, line1, line2, line3, smile]) => (
                  <div key={title} style={{ border: "1px solid #ececf0", borderRadius: "12px", padding: "14px 8px", background: "#fff", textAlign: "center" }}>
                    <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true" style={{ display: "block", margin: "0 auto 8px" }}>
                      <circle cx="20" cy="20" r="16" fill="none" stroke={color} strokeWidth="2.2" />
                      <circle cx="15" cy="17" r="2" fill={color} />
                      <circle cx="25" cy="17" r="2" fill={color} />
                      {smile === true && <path d="M14 24c3.4 3.4 8.6 3.4 12 0" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />}
                      {smile === null && <path d="M15 25h10" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />}
                      {smile === false && <path d="M14 27c3.4-3.4 8.6-3.4 12 0" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />}
                    </svg>
                    <p style={{ fontSize: "16px", fontWeight: "900", color }}>{title}</p>
                    <p style={{ marginTop: "10px", color: "#222", fontSize: "12.5px", lineHeight: 1.75, fontWeight: "700" }}>
                      {line1}<br />{line2}{line3 && <><br />{line3}</>}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section style={{ marginTop: "16px", borderRadius: "12px", background: "linear-gradient(135deg, #F0F7FF, #FBFDFF)", border: "1px solid #E6EEF8", padding: "14px 16px", display: "grid", gridTemplateColumns: "38px 1fr", gap: "10px", alignItems: "center" }}>
              <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
                <path d="M14 30h12M16 35h8" stroke="#2387E8" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M20 4a11 11 0 0 0-7 19c1.8 1.6 2.5 3.2 2.7 5h8.6c.2-1.8.9-3.4 2.7-5A11 11 0 0 0 20 4Z" fill="#E8F3FF" stroke="#2387E8" strokeWidth="2.4" />
                <path d="M5 18H2M38 18h-3M8 8 6 6M32 8l2-2" stroke="#2387E8" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div>
                <p style={{ fontSize: "14px", color: "#126EC9", fontWeight: "900" }}>관리 팁</p>
                <p style={{ marginTop: "4px", color: "#555062", fontSize: "12.5px", lineHeight: 1.55, fontWeight: "700" }}>지금처럼 깨끗한 공기 상태를 유지해 주세요. 환기를 적절히 해주면 더 좋아요!</p>
              </div>
            </section>
          </>
        ) : (
          <>

        <article style={{ border: "1px solid #ececf0", borderRadius: "14px", padding: "18px 16px 20px", background: "#fff" }}>
          <div style={{ display: "grid", gridTemplateColumns: "0.82fr 1.18fr", gap: "14px", alignItems: "center" }}>
            <div>
              <p style={{ fontSize: "14px", fontWeight: "800", color: "#373240" }}>현재 {metric.label}</p>
              <p style={{ marginTop: "8px", fontSize: "38px", lineHeight: 1, fontWeight: "900", color: "#625a70" }}>
                {metric.value}<span style={{ fontSize: metric.unit.length > 3 ? "18px" : "24px", marginLeft: "5px" }}>{metric.unit}</span>
              </p>
              <span style={{ display: "inline-flex", marginTop: "13px", padding: "7px 14px", borderRadius: "999px", background: "#DDF6E6", color: "#08963A", fontSize: "13px", fontWeight: "900" }}>{metric.status}</span>
              <p style={{ marginTop: "14px", fontSize: "13px", lineHeight: 1.45, color: "#5c5768", fontWeight: "700" }}>{metric.range}</p>
            </div>
            <div>
              <svg width="100%" viewBox="0 0 190 128" aria-label={`${metric.label} 게이지`} style={{ display: "block" }}>
                <path d="M26 98a69 69 0 0 1 19-48" fill="none" stroke="#F4493F" strokeWidth="22" strokeLinecap="round" />
                <path d="M45 50a69 69 0 0 1 33-18" fill="none" stroke="#FFAA32" strokeWidth="22" />
                <path d="M78 32a69 69 0 0 1 48 0" fill="none" stroke="#1FC55B" strokeWidth="22" />
                <path d="M126 32a69 69 0 0 1 33 18" fill="none" stroke="#68C8D8" strokeWidth="22" />
                <path d="M159 50a69 69 0 0 1 19 48" fill="none" stroke="#D9D9D9" strokeWidth="22" strokeLinecap="round" />
                <g transform={`rotate(${gaugeRotation} 95 98)`}>
                  <path d="M95 34 102 48 95 57 88 48Z" fill="#06983B" />
                  <circle cx="95" cy="38" r="12" fill="#0BA543" />
                  <circle cx="95" cy="38" r="4" fill="#fff" />
                </g>
                <circle cx="95" cy="80" r="27" fill="#fff" stroke="#A6E8BB" strokeWidth="2" />
                <foreignObject x="78" y="58" width="34" height="34">
                  <div xmlns="http://www.w3.org/1999/xhtml" style={{ width: "34px", height: "34px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <MetricLogo type={metric.type} size={30} />
                  </div>
                </foreignObject>
                <text x="95" y="105" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0BA543">{metric.status}</text>
                <text x="27" y="119" fontSize="11" fill="#555">{metric.min}</text>
                <text x="62" y="22" fontSize="11" fill="#555">{metric.midLeft}</text>
                <text x="92" y="13" fontSize="11" fill="#555">{metric.mid}</text>
                <text x="124" y="22" fontSize="11" fill="#555">{metric.midRight}</text>
                <text x="165" y="119" fontSize="11" fill="#555">{metric.max}</text>
              </svg>
            </div>
          </div>

          <div style={{ marginTop: "17px", borderRadius: "12px", border: "1px solid #DDF0E4", background: "linear-gradient(135deg, #F0FFF5, #FBFFFC)", padding: "14px", display: "grid", gridTemplateColumns: "54px 1fr", gap: "12px", alignItems: "center" }}>
            <MetricLogo type={metric.type} size={48} color="#0BA543" />
            <div>
              <p style={{ color: "#0BA543", fontSize: "19px", fontWeight: "900" }}>{metric.title}</p>
              <p style={{ marginTop: "7px", color: "#34313b", fontSize: "13px", lineHeight: 1.55, fontWeight: "700" }}>{metric.desc}</p>
            </div>
          </div>

          <h3 style={{ margin: "20px 0 12px", fontSize: "17px", fontWeight: "900", color: "#111" }}>{metric.stagesTitle}</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(92px, 1fr))", gap: "5px", overflowX: "auto", paddingBottom: "4px" }}>
            {metric.stages.map(([stage, range, desc, color], i) => {
              const isOptimal = i === 2;
              return (
                <div key={stage} style={{
                  minWidth: "92px", border: `1.4px solid ${isOptimal ? "#10A946" : "#e6e6ea"}`,
                  borderRadius: "10px", padding: "11px 7px", textAlign: "center",
                  background: isOptimal ? "linear-gradient(180deg, #F3FFF7, #fff)" : "#fff",
                }}>
                  <p style={{ fontSize: "12px", fontWeight: "900", color: "#111" }}>{stage}</p>
                  <p style={{ marginTop: "5px", fontSize: "11px", fontWeight: "900", color }}>{range}</p>
                  <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true" style={{ margin: "10px auto 8px", display: "block" }}>
                    <circle cx="20" cy="20" r="16" fill="none" stroke={color} strokeWidth="2.2" strokeDasharray="56 8" />
                    <circle cx="15" cy="17" r="2" fill={color} />
                    <circle cx="25" cy="17" r="2" fill={color} />
                    {isOptimal ? <path d="M14 24c3.4 3.4 8.6 3.4 12 0" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" /> : <path d="M14 27c3.4-3.4 8.6-3.4 12 0" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />}
                  </svg>
                  <p style={{ fontSize: "10.5px", lineHeight: 1.55, color: "#333", fontWeight: "700" }}>{desc}</p>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: "16px", borderRadius: "12px", background: "#FBFCFD", border: "1px solid #EEF0F3", padding: "13px 14px", display: "grid", gridTemplateColumns: "38px 1fr", gap: "10px", alignItems: "center" }}>
            <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
              <path d="M14 30h12M16 35h8" stroke="#2387E8" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M20 4a11 11 0 0 0-7 19c1.8 1.6 2.5 3.2 2.7 5h8.6c.2-1.8.9-3.4 2.7-5A11 11 0 0 0 20 4Z" fill="#E8F3FF" stroke="#2387E8" strokeWidth="2.4" />
              <path d="M5 18H2M38 18h-3M8 8 6 6M32 8l2-2" stroke="#2387E8" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div>
              <p style={{ fontSize: "14px", color: "#126EC9", fontWeight: "900" }}>관리 팁</p>
              <p style={{ marginTop: "4px", color: "#555062", fontSize: "12.5px", lineHeight: 1.55, fontWeight: "700" }}>{metric.tip}</p>
            </div>
          </div>
        </article>

        <div style={{ marginTop: "26px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
            <h2 style={{ fontSize: "22px", fontWeight: "900", margin: 0, color: "#111" }}>데이터 추이 그래프</h2>
            <button style={{ border: "1px solid #ddd", background: "#fff", borderRadius: "12px", padding: "9px 13px", fontSize: "13px", color: "#625a70", fontWeight: "900" }}>{metric.label}⌄</button>
          </div>
          <svg width="100%" height="178" viewBox="0 0 360 178" style={{ display: "block" }}>
            <text x="5" y="20" fontSize="11" fill="#777">{selectedMetric === "water" ? "%" : selectedMetric === "co2" ? "ppm" : selectedMetric === "ec" ? "dS/m" : ""}</text>
            {[
              { y: 26, label: selectedMetric === "co2" ? "1500" : selectedMetric === "ec" ? "3.0" : selectedMetric === "ph" ? "8.0" : "100" },
              { y: 54, label: selectedMetric === "co2" ? "1200" : selectedMetric === "ec" ? "2.4" : selectedMetric === "ph" ? "7.0" : "80" },
              { y: 82, label: selectedMetric === "co2" ? "800" : selectedMetric === "ec" ? "1.8" : selectedMetric === "ph" ? "6.5" : "60" },
              { y: 110, label: selectedMetric === "co2" ? "400" : selectedMetric === "ec" ? "1.2" : selectedMetric === "ph" ? "6.0" : "40" },
              { y: 138, label: selectedMetric === "co2" ? "0" : selectedMetric === "ec" ? "0.6" : selectedMetric === "ph" ? "5.0" : "20" },
            ].map((tick) => (
              <g key={`${tick.y}-${tick.label}`}>
                <text x="24" y={tick.y + 4} textAnchor="end" fontSize="11" fill="#777">{tick.label}</text>
                <line x1="34" y1={tick.y} x2="346" y2={tick.y} stroke="#ececec" strokeWidth="1" />
              </g>
            ))}
            <line x1="34" y1="26" x2="34" y2="138" stroke="#d8d8d8" strokeWidth="1.2" />
            <line x1="34" y1="138" x2="346" y2="138" stroke="#d8d8d8" strokeWidth="1.2" />
            <polyline points="46,118 92,94 140,66 188,84 236,108 284,96 330,84" fill="none" stroke="#159D3C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            {["46,118", "92,94", "140,66", "188,84", "236,108", "284,96", "330,84"].map((pt) => {
              const [cx, cy] = pt.split(",");
              return <circle key={pt} cx={cx} cy={cy} r="5" fill="#159D3C" />;
            })}
            {["05/10", "05/20", "05/30", "06/09", "06/19", "06/29", "07/09"].map((d, i) => (
              <text key={d} x={46 + i * 47} y="164" textAnchor="middle" fontSize="11" fill="#777">{d}</text>
            ))}
          </svg>
        </div>

        <div style={{ marginTop: "20px", borderRadius: "22px", padding: "24px 18px", background: "linear-gradient(135deg, #F2FFF6, #F8FBF5)", textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "9px" }}>
            <svg width="30" height="30" viewBox="0 0 40 40" aria-hidden="true">
              <rect x="8" y="12" width="24" height="20" rx="7" fill="#DFF2FF" stroke="#0B9D3A" strokeWidth="2.4" />
              <path d="M20 12V7M15 7h10" stroke="#0B9D3A" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="15" cy="21" r="2.3" fill="#0B9D3A" />
              <circle cx="25" cy="21" r="2.3" fill="#0B9D3A" />
              <path d="M15 27c3 2.4 7 2.4 10 0" fill="none" stroke="#0B9D3A" strokeWidth="2.3" strokeLinecap="round" />
            </svg>
            <p style={{ fontSize: "22px", color: "#10A946", fontWeight: "900" }}>AI 작황 분석</p>
          </div>
          <p style={{ fontSize: "15px", lineHeight: 1.65, color: "#333", marginTop: "14px", fontWeight: "700" }}>현재 작물 생육 상태는 '우수'입니다. 토양수분과 온도가 안정적이며, 7일 내 수확이 적합합니다.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "20px" }}>
            <div style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: "14px", padding: "16px 8px", textAlign: "center" }}>
              <p style={{ fontSize: "13px", color: "#6f6a7a", fontWeight: "800" }}>예상 수확량</p>
              <strong style={{ display: "block", marginTop: "8px", fontSize: "26px", color: "#625a70", fontWeight: "900" }}>280 kg</strong>
            </div>
            <div style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: "14px", padding: "16px 8px", textAlign: "center" }}>
              <p style={{ fontSize: "13px", color: "#6f6a7a", fontWeight: "800" }}>예상 특등급 비율</p>
              <strong style={{ display: "block", marginTop: "8px", fontSize: "26px", color: "#625a70", fontWeight: "900" }}>82 %</strong>
            </div>
          </div>
        </div>
          </>
        )}
      </section>
    );
  };

  const StoryTab = () => (
    <section style={{ padding: "26px 22px 30px" }}>
      <SectionTitle title="농부 스토리" />
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {stories.map((story) => (
          <article key={story.title} style={{ border: "1px solid #eee", borderRadius: "16px", overflow: "hidden", background: "#fff", boxShadow: "0 8px 22px rgba(0,0,0,0.05)" }}>
            <img src={story.img} alt={story.title} style={{ width: "100%", height: "188px", objectFit: "cover", display: "block" }} />
            <div style={{ padding: "14px 15px 16px" }}>
              <p style={{ fontSize: "17px", fontWeight: "900" }}>{story.title}</p>
              <p style={{ fontSize: "13px", color: "#555", marginTop: "7px", lineHeight: 1.45, fontWeight: "700" }}>{story.desc}</p>
              <p style={{ fontSize: "12px", color: "#999", marginTop: "11px", fontWeight: "700" }}>{story.time}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );

  const renderTab = () => {
    if (detailTab === "로드뷰") return <RoadviewTab />;
    if (detailTab === "데이터") return <DataTab />;
    if (detailTab === "스토리") return <StoryTab />;
    return <InfoTab />;
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", background: "#fff", position: "relative" }}>
      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", WebkitOverflowScrolling: "touch", paddingBottom: "10px" }}>
        <section style={{ position: "relative", minHeight: "308px", padding: "24px 22px 0", overflow: "hidden" }}>
          <img src={farmerDetailGreenhouse} alt="농장 배경" style={{ position: "absolute", right: "-22px", bottom: "18px", width: "58%", height: "42%", objectFit: "contain", opacity: 0.22 }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(255,255,255,0.86), rgba(255,255,255,0.98))" }} />
          <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "38px" }}>
            <button onClick={onBack} style={{ border: "none", background: "transparent", fontSize: "24px", cursor: "pointer", lineHeight: 1 }}>←</button>
            <p style={{ fontSize: "26px", fontWeight: "900", color: "#6b6175" }}>농부 상세</p>
            <button style={{ border: "none", background: "transparent", fontSize: "22px", cursor: "pointer", lineHeight: 1 }}>⌯</button>
          </div>

          <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "flex-end", minHeight: "198px" }}>
            <div style={{ flex: 1, paddingBottom: "26px" }}>
              <p style={{ color: "#00B845", fontSize: "14px", fontWeight: "900", marginBottom: "8px" }}>잠와 텃밭</p>
              <h1 style={{ fontSize: "30px", lineHeight: 1.12, fontWeight: "900", letterSpacing: "-0.8px", margin: 0 }}>데모 농부 E</h1>
              <p style={{ marginTop: "18px", fontSize: "16px", fontWeight: "900" }}><span style={{ color: "#FFC400" }}>★</span> 4.9 <span style={{ color: "#999", fontSize: "13px" }}>(132+)</span></p>
              <p style={{ marginTop: "14px", color: "#777", fontSize: "14px", fontWeight: "700" }}>📍 충청권 데모 지역 E</p>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginTop: "14px", padding: "7px 12px", borderRadius: "999px", border: "1.5px solid #18B94B", color: "#0A9B3D", background: "#F2FFF6", fontSize: "13px", fontWeight: "900" }}>▣ FIELD-I 인증 농가</div>
              <div style={{ display: "flex", width: "fit-content", marginTop: "10px", alignItems: "center", justifyContent: "center", paddingLeft: "7px" }}>
                <img src={organicMark} alt="유기농 무농약 인증 마크" style={{ width: "112px", height: "53px", objectFit: "contain", borderRadius: "6px", border: "1px solid #e4eee7", background: "#fff" }} />
              </div>
            </div>
            <img src={demoFarmerAvatar} alt="데모 농부 E" style={{ width: "172px", height: "210px", objectFit: "cover", objectPosition: "center 3%", alignSelf: "flex-end", marginRight: "-18px", filter: "drop-shadow(0 14px 18px rgba(0,0,0,0.12))" }} />
          </div>
        </section>

        <div style={{ padding: "0 22px 18px" }}>
          <div style={{ marginTop: "18px", padding: "22px 20px", borderRadius: "20px", background: "linear-gradient(135deg, #F5FFF8, #F3F8F5)", textAlign: "center", color: "#303030", fontSize: "14px", lineHeight: 1.65, fontWeight: "700" }}>
            3년째 가족과 함께 작물을 재배하고 있습니다.<br />
            FIELD-I를 통해 농장의 생육 데이터를<br />투명하게 공개하고 있습니다.
          </div>
        </div>

        <div style={{ position: "sticky", top: 0, zIndex: 5, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", background: "#fff", borderBottom: "1px solid #e9e9e9" }}>
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setDetailTab(tab)} style={{ height: "56px", border: "none", borderBottom: detailTab === tab ? "3px solid #14B84A" : "3px solid transparent", background: "#fff", color: detailTab === tab ? "#10A043" : "#555", fontSize: "16px", fontWeight: detailTab === tab ? "900" : "800", cursor: "pointer" }}>{tab}</button>
          ))}
        </div>

        {renderTab()}
      </div>

      <div style={{ flexShrink: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", padding: "14px 20px calc(18px + env(safe-area-inset-bottom, 0px))", borderTop: "1px solid #eee", background: "rgba(255,255,255,0.96)", boxShadow: "0 -10px 24px rgba(0,0,0,0.06)" }}>
        <button onClick={() => onNav("chat")} style={{ height: "54px", borderRadius: "12px", border: "1.5px solid #10B84B", background: "#fff", color: "#11A843", fontSize: "17px", fontWeight: "900", cursor: "pointer" }}>♡ 채팅하기</button>
        <button onClick={() => onNav("market_purchase")} style={{ height: "54px", borderRadius: "12px", border: "none", background: "linear-gradient(90deg, #18C854, #06A93B)", color: "#fff", fontSize: "17px", fontWeight: "900", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "7px" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style={{ display: "block" }}>
            <path d="M5 6h2l2 10h8l2-7H8" fill="none" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="10" cy="20" r="1.4" fill="#fff" />
            <circle cx="17" cy="20" r="1.4" fill="#fff" />
          </svg>
          구매하기
        </button>
      </div>
      {certificateOpen && (
        <div onClick={() => setCertificateOpen(false)} style={{
          position: "absolute", inset: 0, zIndex: 80, background: "rgba(0,0,0,0.72)",
          display: "flex", flexDirection: "column", padding: "22px 18px", color: "#fff",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", flexShrink: 0 }}>
            <p style={{ fontSize: "18px", fontWeight: "900" }}>유기농 인증서</p>
            <button onClick={() => setCertificateOpen(false)} style={{ width: "38px", height: "38px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.32)", background: "rgba(255,255,255,0.16)", color: "#fff", fontSize: "24px", lineHeight: 1, cursor: "pointer" }}>×</button>
          </div>
          <div onClick={(e) => e.stopPropagation()} style={{ flex: 1, minHeight: 0, overflow: "hidden", borderRadius: "14px", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src={organicCertificate} alt="유기농 인증서 크게 보기" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
          </div>
        </div>
      )}
    </div>
  );
};

// ── 8. 로드뷰 목록 / 스토리 ──
const RoadviewListScreen = ({ onNav }) => {
  const [activeTab, setActiveTab] = useState("로드뷰");
  const [storyOpen, setStoryOpen] = useState(false);
  const [storyIndex, setStoryIndex] = useState(0);
  const roadviews = [
    { img: roadviewWatermelonCard, alt: "1동 수박 로드뷰" },
    { img: roadviewTomatoCard, alt: "2동 토마토 로드뷰" },
  ];
  const storyPosts = [
    {
      time: "3시간 전",
      text: "오늘 영업 팀에서 저희 농장 영상 촬영을 왔어요! Field-i 너무 잘쓰고 있답니다^~^",
      img: "/demo/greenhouse-placeholder.svg",
    },
    {
      time: "어제 오후 6:12",
      text: "A구역 착과 상태가 제일 좋아요. 줄무늬도 또렷하게 올라왔습니다.",
      img: "/demo/greenhouse-placeholder.svg",
    },
    {
      time: "2일 전",
      text: "관수 후 잎이 다시 살아나는 중. 오늘 하우스 안 온도는 24.5도!",
      img: "/demo/greenhouse-placeholder.svg",
    },
    {
      time: "4일 전",
      text: "이번 주는 C구역 수확 후보를 집중 체크하고 있어요.",
      img: "/demo/greenhouse-placeholder.svg",
    },
  ];

  const storySlides = [
    {
      img: "/demo/greenhouse-placeholder.svg",
      title: "오늘 영업 팀에서 저희 농장 영상 촬영을 왔어요! Field-i 너무 잘쓰고 있답니다^~^",
      desc: "영업 팀이 직접 하우스에 와서 촬영하고, Field-i 로드뷰도 함께 확인했어요.",
    },
    {
      img: "/demo/greenhouse-placeholder.svg",
      title: "오늘은 수박에 새로운 비료를 줬어요!!",
      desc: "A구역부터 천천히 상태를 확인하면서 시비했습니다.",
    },
  ];
  const activeStory = storySlides[storyIndex];

  useEffect(() => {
    if (!storyOpen) return undefined;
    const timer = window.setTimeout(() => {
      if (storyIndex < storySlides.length - 1) setStoryIndex((i) => i + 1);
      else setStoryOpen(false);
    }, 10000);
    return () => window.clearTimeout(timer);
  }, [storyOpen, storyIndex, storySlides.length]);

  const Header = () => (
    <>
      <div style={{ padding: "10px 16px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <FieldILogo tone="green" width={112} />
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <button aria-label="알림" style={{ border: "none", background: "transparent", padding: 0, cursor: "pointer", display: "inline-flex" }}>
            <NotificationBell size={25} />
          </button>
          <span style={{ display: "inline-flex", transform: "translateY(2px)" }}><SettingsIcon size={25} /></span>
        </div>
      </div>
      <div style={{ display: "flex", borderBottom: "1px solid #ddd" }}>
        {["로드뷰", "스토리"].map((t) => (
          <button key={t} onClick={() => setActiveTab(t)} style={{
            flex: 1, padding: "15px 0 14px", border: "none", background: "none",
            fontWeight: "900", borderBottom: activeTab === t ? "2px solid #000" : "2px solid transparent",
            cursor: "pointer", fontSize: "19px", color: activeTab === t ? "#000" : "#b7b7b7",
          }}>{t}</button>
        ))}
      </div>
    </>
  );

  const RoadviewTab = () => (
    <div style={{ padding: "26px 28px 20px", flex: 1, overflowY: "auto" }}>
      <p style={{ fontWeight: "900", fontSize: "25px", marginBottom: "8px" }}>나의 로드뷰</p>
      <p style={{ fontSize: "14px", color: "#555", marginBottom: "24px" }}>오늘 업데이트 2026.06.29 10:30</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {roadviews.map((r) => (
          <button key={r.alt} onClick={() => onNav("roadview_detail")} style={{
            width: "100%", height: "104px", border: "none", borderRadius: "15px",
            overflow: "hidden", padding: 0, background: "#eee", cursor: "pointer",
            boxShadow: "0 8px 22px rgba(0,0,0,0.12)",
          }}>
            <img src={r.img} alt={r.alt} style={{ width: "110%", height: "100%", objectFit: "cover", display: "block" }} />
          </button>
        ))}
        {[0, 1, 2].map(i => (
          <button key={i} style={{
            height: "112px", borderRadius: "16px", border: "none",
            background: "#f7f7f7", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 12px 28px rgba(0,0,0,0.08)",
          }}>
            <span style={{
              width: "48px", height: "48px", borderRadius: "50%", background: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "34px", color: "#f0f0f0", fontWeight: "300",
            }}>+</span>
          </button>
        ))}
      </div>
    </div>
  );

  const StoryTab = () => (
    <div style={{ flex: 1, minHeight: 0, overflowY: "auto", background: "#fff", WebkitOverflowScrolling: "touch" }}>
      <div style={{ height: "178px", position: "relative", overflow: "hidden" }}>
        <img src={roadviewGreenhouse} alt="수박 비닐하우스" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(1px)", transform: "scale(1.04)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.92))" }} />
      </div>
      <div style={{ marginTop: "-58px", position: "relative", zIndex: 1, textAlign: "center", paddingBottom: "18px", borderBottom: "1px solid #eee" }}>
        <button onClick={() => { setStoryIndex(0); setStoryOpen(true); }} style={{
          width: "112px", height: "112px", padding: "4px", border: "none", borderRadius: "50%",
          background: "linear-gradient(135deg, #ff4fd8, #ff8a00, #ffd166)", cursor: "pointer",
          boxShadow: "0 8px 22px rgba(0,0,0,0.18)",
        }}>
          <span style={{ display: "block", width: "100%", height: "100%", borderRadius: "50%", padding: "4px", background: "#fff" }}>
            <img src={demoFarmerAvatar} alt="데모 농부 A" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", objectPosition: "center 8%" }} />
          </span>
        </button>
        <p style={{ fontSize: "20px", fontWeight: "900", marginTop: "10px" }}>데모 농부 A</p>
        <p style={{ fontSize: "13px", color: "#777", marginTop: "4px" }}>누적 판매 1,049건 · 단골 703명</p>
      </div>
      <div style={{ padding: "14px 0 26px" }}>
        {storyPosts.map((post) => (
          <article key={post.img} style={{ borderBottom: "10px solid #f4f4f4", background: "#fff" }}>
            <div style={{ padding: "13px 18px 10px", display: "flex", alignItems: "center", gap: "9px" }}>
              <img src={demoFarmerAvatar} alt="데모 농부 A" style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover", objectPosition: "center 8%" }} />
              <div>
                <p style={{ fontSize: "13px", fontWeight: "900" }}>데모 농부 A</p>
                <p style={{ fontSize: "11px", color: "#777", marginTop: "1px" }}>{post.time}</p>
              </div>
            </div>
            <p style={{ padding: "0 18px 12px", fontSize: "14px", lineHeight: 1.45, fontWeight: "700" }}>{post.text}</p>
            <img src={post.img} alt="스토리 게시글" style={{ width: "100%", maxHeight: "285px", objectFit: "cover", display: "block" }} />
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", background: "#fff", position: "relative" }}>
      <Header />
      {activeTab === "로드뷰" ? <RoadviewTab /> : <StoryTab />}
      {storyOpen && (
        <div
          onClick={() => {
            if (storyIndex < storySlides.length - 1) setStoryIndex((i) => i + 1);
            else setStoryOpen(false);
          }}
          style={{
            position: "absolute", inset: 0, zIndex: 50, background: "#111",
            color: "#fff", overflow: "hidden", cursor: "pointer",
          }}
        >
          <img src={activeStory.img} alt="데모 농부 A 스토리" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.12) 34%, rgba(0,0,0,0.10) 58%, rgba(0,0,0,0.76) 100%)" }} />

          <div style={{ position: "absolute", top: "18px", left: "18px", right: "18px", zIndex: 2 }}>
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${storySlides.length}, 1fr)`, gap: "4px" }}>
              {storySlides.map((_, i) => (
                <div key={i} style={{ height: "4px", borderRadius: "999px", background: "rgba(255,255,255,0.35)", overflow: "hidden" }}>
                  {i < storyIndex && <div style={{ width: "100%", height: "100%", background: "#fff" }} />}
                  {i === storyIndex && <div key={storyIndex} className="story-progress-fill" />}
                </div>
              ))}
            </div>
            <div style={{ marginTop: "18px", display: "flex", alignItems: "center", gap: "12px" }}>
              <img src={demoFarmerAvatar} alt="데모 농부 A" style={{ width: "48px", height: "48px", borderRadius: "50%", objectFit: "cover", objectPosition: "center 8%", border: "3px solid #fff" }} />
              <div style={{ flex: 1, textShadow: "0 2px 10px rgba(0,0,0,0.45)" }}>
                <p style={{ fontSize: "22px", fontWeight: "900", lineHeight: 1.1 }}>데모 농부 A</p>
                <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.86)", marginTop: "7px", fontWeight: "800" }}>방금 전 · 1동 로드뷰</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); setStoryOpen(false); }}
                style={{ width: "46px", height: "46px", borderRadius: "50%", border: "none", background: "rgba(0,0,0,0.34)", color: "#fff", fontSize: "28px", fontWeight: "900", cursor: "pointer" }}
                aria-label="스토리 닫기"
              >×</button>
            </div>
          </div>

          <div style={{ position: "absolute", left: "24px", right: "24px", bottom: "34px", zIndex: 2, textShadow: "0 3px 14px rgba(0,0,0,0.55)" }}>
            <p style={{ fontSize: "28px", fontWeight: "900", lineHeight: 1.25, letterSpacing: "-0.02em" }}>{activeStory.title}</p>
            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.82)", marginTop: "10px", lineHeight: 1.45, fontWeight: "700" }}>{activeStory.desc}</p>
          </div>
        </div>
      )}
    </div>
  );
};

// ── 8. 로드뷰 상세 ──
const RoadviewDetailScreen = ({ onBack }) => {
  const [selectedZone, setSelectedZone] = useState(null);
  const [watermelonSpot, setWatermelonSpot] = useState(null);
  const [roadIndex, setRoadIndex] = useState(0);
  const [detailTab, setDetailTab] = useState("로드뷰");
  const [detailStoryOpen, setDetailStoryOpen] = useState(false);
  const [detailStoryIndex, setDetailStoryIndex] = useState(0);
  const [registrationStep, setRegistrationStep] = useState(null);
  const [registrationZone, setRegistrationZone] = useState(null);
  const [capturedCZonePanorama, setCapturedCZonePanorama] = useState("");
  const [capturedDZonePanorama, setCapturedDZonePanorama] = useState("");
  const [fullscreenRoadview, setFullscreenRoadview] = useState(false);

  const detailStorySlides = [
    {
      img: "/demo/greenhouse-placeholder.svg",
      title: "오늘 영업 팀에서 저희 농장 영상 촬영을 왔어요! Field-i 너무 잘쓰고 있답니다^~^",
      desc: "영업 팀이 직접 하우스에 와서 촬영하고, Field-i 로드뷰도 함께 확인했어요.",
    },
    {
      img: "/demo/greenhouse-placeholder.svg",
      title: "오늘은 수박에 새로운 비료를 줬어요!!",
      desc: "A구역부터 천천히 상태를 확인하면서 시비했습니다.",
    },
  ];
  const activeDetailStory = detailStorySlides[detailStoryIndex];

  useEffect(() => {
    if (!detailStoryOpen) return undefined;
    const timer = window.setTimeout(() => {
      if (detailStoryIndex < detailStorySlides.length - 1) setDetailStoryIndex((i) => i + 1);
      else setDetailStoryOpen(false);
    }, 10000);
    return () => window.clearTimeout(timer);
  }, [detailStoryOpen, detailStoryIndex, detailStorySlides.length]);

  useEffect(() => {
    if (registrationStep !== "searching" && registrationStep !== "found") return undefined;

    const timer = window.setTimeout(() => {
      setRegistrationStep(registrationStep === "searching" ? "found" : "camera");
    }, registrationStep === "searching" ? 1500 : 1800);

    return () => window.clearTimeout(timer);
  }, [registrationStep]);

  useEffect(() => {
    if (registrationStep !== "building") return undefined;

    const timer = window.setTimeout(() => {
      setRegistrationStep("complete");
    }, 2600);

    return () => window.clearTimeout(timer);
  }, [registrationStep]);

  const roadScenes = useMemo(() => {
    const scenes = {};

    ROAD_NODES.forEach((node, i) => {
      const hotSpots = [];
      const nextYaw = i === 0 ? 0 : 180;
      const prevYaw = i === 0 ? 180 : 0;

      if (i < ROAD_NODES.length - 1) {
        hotSpots.push({
          pitch: -12,
          yaw: nextYaw,
          type: "scene",
          text: ROAD_NODES[i + 1].name,
          sceneId: `road${i + 1}`,
          cssClass: "arrow-flip",
        });
      }

      if (i > 0) {
        hotSpots.push({
          pitch: -12,
          yaw: prevYaw,
          type: "scene",
          text: ROAD_NODES[i - 1].name,
          sceneId: `road${i - 1}`,
        });
      }

      ROAD_ZONE_MARKERS[i]?.forEach((marker) => {
        hotSpots.push({
          pitch: marker.pitch,
          yaw: marker.yaw,
          type: "info",
          cssClass: "zone-label-hotspot-anchor",
          createTooltipFunc: createZoneLabelHotspot,
          createTooltipArgs: marker,
        });
      });

      scenes[`road${i}`] = {
        type: "equirectangular",
        panorama: node.panorama,
        yaw: 0,
        pitch: 0,
        hfov: 95,
        hotSpots,
      };
    });

    return scenes;
  }, []);

  const roadEntrance = {
    zone: "ROAD",
    status: "로드뷰",
    water: 42,
    ph: 6.3,
    ec: 1.2,
    panorama: ROAD_NODES[roadIndex].panorama,
    initialYaw: 0,
    memo: `1동 ${ROAD_NODES[roadIndex].name} 지점입니다. 화면 안의 화살표나 아래 버튼으로 Road 1부터 Road 7까지 이동할 수 있어요.`,
  };
  const zones = [
    { zone: "A", status: "정상", bg: "#fff", water: 42, ph: 6.3, ec: 1.2, panorama: "/demo/greenhouse-placeholder.svg", memo: "잎 생육이 균일하고 관수 상태가 안정적이에요." },
    { zone: "B", status: "위험", bg: "#fff5f5", water: 18, ph: 7.2, ec: 2.1, panorama: "/demo/greenhouse-placeholder.svg", memo: "수분이 낮아 관수 점검이 필요해요." },
    { zone: "C", status: "정상", bg: "#fff", water: 48, ph: 6.4, ec: 1.3, panorama: capturedCZonePanorama || "/demo/greenhouse-placeholder.svg", memo: capturedCZonePanorama ? "방금 촬영한 C구역 로드뷰입니다." : "수확 전 생육 상태가 좋아요." },
    { zone: "D", status: "주의", bg: "#fffaf0", water: 31, ph: 6.8, ec: 1.8, panorama: capturedDZonePanorama || "/demo/greenhouse-placeholder.svg", memo: capturedDZonePanorama ? "방금 촬영한 D구역 로드뷰입니다." : "EC가 조금 높아 배액 상태를 확인해 주세요." },
  ];
  const watermelonSpots = [
    { zone: "A", pitch: -40, yaw: -45, imgUrl: "/demo/greenhouse-placeholder.svg", title: "A구역 수박 1", size: "약 12cm", day: "개화 후 16일", count: "1개", note: "초기 착과 상태가 선명하게 확인됩니다." },
    { zone: "A", pitch: -22, yaw: 55, imgUrl: "/demo/greenhouse-placeholder.svg", title: "A구역 수박 2", size: "약 19cm", day: "개화 후 22일", count: "3개", note: "잎 사이로 비대 중인 개체가 잘 보입니다." },
    { zone: "A", pitch: -30, yaw: 100, imgUrl: "/demo/greenhouse-placeholder.svg", title: "A구역 수박 3", size: "약 21cm", day: "개화 후 24일", count: "2개", note: "큰 개체와 작은 개체가 함께 관찰됩니다." },
    { zone: "B", pitch: -20, yaw: -70, imgUrl: "/demo/greenhouse-placeholder.svg", title: "B구역 수박 1", size: "약 22cm", day: "개화 후 25일", count: "2개", note: "표면 줄무늬와 비대 상태가 양호합니다." },
    { zone: "B", pitch: -35, yaw: 30, imgUrl: "/demo/greenhouse-placeholder.svg", title: "B구역 수박 2", size: "약 24cm", day: "개화 후 27일", count: "3개", note: "여러 개체가 같은 라인에서 확인됩니다." },
    { zone: "B", pitch: -20, yaw: 100, imgUrl: "/demo/greenhouse-placeholder.svg", title: "B구역 수박 3", size: "약 20cm", day: "개화 후 23일", count: "4개", note: "군락 전체 생육이 균일한 편입니다." },
    { zone: "C", pitch: -22, yaw: -95, imgUrl: "/demo/greenhouse-placeholder.svg", title: "C구역 수박 1", size: "약 18cm", day: "개화 후 21일", count: "4개", note: "넓은 범위에서 착과 개체가 이어집니다." },
    { zone: "C", pitch: -18, yaw: 65, imgUrl: "/demo/greenhouse-placeholder.svg", title: "C구역 수박 2", size: "약 17cm", day: "개화 후 20일", count: "3개", note: "잎 피복이 많아 가까운 확인이 필요합니다." },
    { zone: "D", pitch: -50, yaw: -35, imgUrl: "/demo/greenhouse-placeholder.svg", title: "D구역 수박 1", size: "약 15cm", day: "개화 후 18일", count: "2개", note: "상세 사진으로 착과 위치를 확인할 수 있습니다." },
    { zone: "D", pitch: -26, yaw: 100, imgUrl: "/demo/greenhouse-placeholder.svg", title: "D구역 수박 2", size: "약 23cm", day: "개화 후 26일", count: "3개", note: "수확 전 모니터링 대상으로 표시했습니다." },
  ];
  const activeZone = selectedZone === "ROAD" ? roadEntrance : zones.find(z => z.zone === selectedZone);
  const activeRegistrationZone = registrationZone || zones[0];
  const isCapturedCZoneView = selectedZone === "C" && Boolean(capturedCZonePanorama);
  const isCapturedDZoneView = selectedZone === "D" && Boolean(capturedDZonePanorama);
  const isCapturedZoneView = isCapturedCZoneView || isCapturedDZoneView;
  const activeZoneHotSpots = activeZone && selectedZone !== "ROAD" ? [
    ...ZONE_MARKERS.filter((marker) => marker.zone === activeZone.zone).map((marker) => ({
      ...marker,
      cssClass: "zone-label-hotspot-anchor",
      createTooltipFunc: createZoneLabelHotspot,
      createTooltipArgs: marker,
    })),
    ...SHARED_GUIDE_POINTS.map((point) => ({
      ...point,
      type: "info",
      text: "",
      cssClass: "zone-line-hotspot",
    })),
    ...watermelonSpots.filter((spot) => spot.zone === activeZone.zone).map((spot) => ({
      ...spot,
      cssClass: "watermelon-hotspot",
    })),
  ] : [];

  const Header = () => (
    <>
      <div style={{ padding: "10px 16px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <FieldILogo tone="green" width={112} />
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <button aria-label="알림" style={{ border: "none", background: "transparent", padding: 0, cursor: "pointer", display: "inline-flex" }}>
            <NotificationBell size={25} />
          </button>
          <span style={{ display: "inline-flex", transform: "translateY(2px)" }}><SettingsIcon size={25} /></span>
        </div>
      </div>
      <div style={{ display: "flex", borderBottom: "1px solid #ddd" }}>
        {["로드뷰", "스토리"].map((t) => (
          <button key={t} onClick={() => setDetailTab(t)} style={{
            flex: 1, padding: "15px 0 14px", border: "none", background: "none",
            fontWeight: "900", borderBottom: detailTab === t ? "2px solid #000" : "2px solid transparent",
            cursor: "pointer", fontSize: "19px", color: detailTab === t ? "#000" : "#b7b7b7",
          }}>{t}</button>
        ))}
      </div>
    </>
  );

  const detailStoryPosts = [
    { time: "3시간 전", text: "오늘 샘플 농장의 영상 촬영을 진행했어요. 이 게시물은 포트폴리오용 데모입니다.", img: "/demo/greenhouse-placeholder.svg" },
    { time: "어제 오후 6:12", text: "A구역 착과 상태가 제일 좋아요. 줄무늬도 또렷하게 올라왔습니다.", img: "/demo/greenhouse-placeholder.svg" },
    { time: "2일 전", text: "관수 후 잎이 다시 살아나는 중. 오늘 하우스 안 온도는 24.5도!", img: "/demo/greenhouse-placeholder.svg" },
    { time: "4일 전", text: "이번 주는 C구역 수확 후보를 집중 체크하고 있어요.", img: "/demo/greenhouse-placeholder.svg" },
  ];

  const DetailStoryView = () => (
    <div style={{ flex: 1, minHeight: 0, overflowY: "auto", background: "#fff", WebkitOverflowScrolling: "touch" }}>
      <div style={{ height: "166px", position: "relative", overflow: "hidden" }}>
        <img src={roadviewGreenhouse} alt="수박 비닐하우스" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(1px)", transform: "scale(1.04)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.93))" }} />
      </div>
      <div style={{ marginTop: "-54px", position: "relative", zIndex: 1, textAlign: "center", paddingBottom: "17px", borderBottom: "1px solid #eee" }}>
        <button onClick={() => { setDetailStoryIndex(0); setDetailStoryOpen(true); }} style={{
          width: "106px", height: "106px", padding: "4px", border: "none", borderRadius: "50%",
          background: "linear-gradient(135deg, #ff4fd8, #ff8a00, #ffd166)", cursor: "pointer",
          boxShadow: "0 8px 22px rgba(0,0,0,0.18)",
        }}>
          <span style={{ display: "block", width: "100%", height: "100%", borderRadius: "50%", padding: "4px", background: "#fff" }}>
            <img src={demoFarmerAvatar} alt="데모 농부 A" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", objectPosition: "center 8%" }} />
          </span>
        </button>
        <p style={{ fontSize: "20px", fontWeight: "900", marginTop: "10px" }}>데모 농부 A</p>
        <p style={{ fontSize: "13px", color: "#777", marginTop: "4px" }}>누적 판매 1,049건 · 단골 703명</p>
      </div>
      <div style={{ padding: "14px 0 26px" }}>
        {detailStoryPosts.map((post) => (
          <article key={post.img} style={{ borderBottom: "10px solid #f4f4f4", background: "#fff" }}>
            <div style={{ padding: "13px 18px 10px", display: "flex", alignItems: "center", gap: "9px" }}>
              <img src={demoFarmerAvatar} alt="데모 농부 A" style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover", objectPosition: "center 8%" }} />
              <div>
                <p style={{ fontSize: "13px", fontWeight: "900" }}>데모 농부 A</p>
                <p style={{ fontSize: "11px", color: "#777", marginTop: "1px" }}>{post.time}</p>
              </div>
            </div>
            <p style={{ padding: "0 18px 12px", fontSize: "14px", lineHeight: 1.45, fontWeight: "700" }}>{post.text}</p>
            <img src={post.img} alt="스토리 게시글" style={{ width: "100%", maxHeight: "285px", objectFit: "cover", display: "block" }} />
          </article>
        ))}
      </div>
    </div>
  );

  if (detailTab === "스토리") {
    return (
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", background: "#fff", position: "relative" }}>
        <Header />
        <DetailStoryView />
        {detailStoryOpen && (
          <div
            onClick={() => {
              if (detailStoryIndex < detailStorySlides.length - 1) setDetailStoryIndex((i) => i + 1);
              else setDetailStoryOpen(false);
            }}
            style={{
              position: "absolute", inset: 0, zIndex: 50, background: "#111",
              color: "#fff", overflow: "hidden", cursor: "pointer",
            }}
          >
            <img src={activeDetailStory.img} alt="데모 농부 A 스토리" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.12) 34%, rgba(0,0,0,0.10) 58%, rgba(0,0,0,0.76) 100%)" }} />

            <div style={{ position: "absolute", top: "18px", left: "18px", right: "18px", zIndex: 2 }}>
              <div style={{ display: "grid", gridTemplateColumns: `repeat(${detailStorySlides.length}, 1fr)`, gap: "4px" }}>
                {detailStorySlides.map((_, i) => (
                  <div key={i} style={{ height: "4px", borderRadius: "999px", background: "rgba(255,255,255,0.35)", overflow: "hidden" }}>
                    {i < detailStoryIndex && <div style={{ width: "100%", height: "100%", background: "#fff" }} />}
                    {i === detailStoryIndex && <div key={detailStoryIndex} className="story-progress-fill" />}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "18px", display: "flex", alignItems: "center", gap: "12px" }}>
                <img src={demoFarmerAvatar} alt="데모 농부 A" style={{ width: "48px", height: "48px", borderRadius: "50%", objectFit: "cover", objectPosition: "center 8%", border: "3px solid #fff" }} />
                <div style={{ flex: 1, textShadow: "0 2px 10px rgba(0,0,0,0.45)" }}>
                  <p style={{ fontSize: "22px", fontWeight: "900", lineHeight: 1.1 }}>데모 농부 A</p>
                  <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.86)", marginTop: "7px", fontWeight: "800" }}>방금 전 · 1동 로드뷰</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); setDetailStoryOpen(false); }}
                  style={{ width: "46px", height: "46px", borderRadius: "50%", border: "none", background: "rgba(0,0,0,0.34)", color: "#fff", fontSize: "28px", fontWeight: "900", cursor: "pointer" }}
                  aria-label="스토리 닫기"
                >×</button>
              </div>
            </div>

            <div style={{ position: "absolute", left: "24px", right: "24px", bottom: "34px", zIndex: 2, textShadow: "0 3px 14px rgba(0,0,0,0.55)" }}>
              <p style={{ fontSize: "28px", fontWeight: "900", lineHeight: 1.25, letterSpacing: "-0.02em" }}>{activeDetailStory.title}</p>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.82)", marginTop: "10px", lineHeight: 1.45, fontWeight: "700" }}>{activeDetailStory.desc}</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (activeZone) {
    return (
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", background: "#fff", position: "relative" }}>
        <Header />
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "22px 28px 28px", WebkitOverflowScrolling: "touch" }}>
          <button onClick={() => setSelectedZone(null)} style={{
            border: "none", background: "none", padding: 0, marginBottom: "18px",
            fontSize: "16px", fontWeight: "800", cursor: "pointer", color: "#111",
          }}>← 1동 {selectedZone === "ROAD" ? "로드뷰" : `${activeZone.zone} 구역`}</button>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "12px" }}>
            <div>
              <p style={{ fontWeight: "900", fontSize: "25px" }}>{selectedZone === "ROAD" ? "1동 로드뷰" : `${activeZone.zone} 구역 로드뷰`}</p>
              <p style={{ fontSize: "13px", color: "#777", marginTop: "5px" }}>실제 360도 파노라마</p>
            </div>
            <span style={{
              background: activeZone.status === "위험" ? "#ffb7bd" : activeZone.status === "주의" ? "#ffe0a6" : "#86e5ad",
              borderRadius: "14px", padding: "4px 11px", fontSize: "13px", fontWeight: "900",
            }}>{activeZone.status}</span>
          </div>
          <div style={{
            height: "330px", borderRadius: "18px", overflow: "hidden", position: "relative",
            boxShadow: "0 16px 36px rgba(0,0,0,0.16)", background: "#111",
          }}>
            <PannellumViewer
              panorama={activeZone.panorama}
              zone={isCapturedZoneView ? `${activeZone.zone}-captured` : activeZone.zone}
              initialYaw={activeZone.initialYaw || 0}
              hotSpots={isCapturedZoneView ? [] : activeZoneHotSpots}
              scenes={selectedZone === "ROAD" ? roadScenes : null}
              firstScene={selectedZone === "ROAD" ? `road${roadIndex}` : undefined}
              onSceneChange={(sceneId) => {
                const nextIndex = Number(sceneId.replace("road", ""));
                if (!Number.isNaN(nextIndex)) setRoadIndex(nextIndex);
              }}
              onWatermelonClick={setWatermelonSpot}
            />
            <button
              onClick={() => setFullscreenRoadview(true)}
              style={{
                position: "absolute", top: "14px", right: "14px", zIndex: 3,
                height: "34px", padding: "0 12px", borderRadius: "999px", border: "none",
                background: "rgba(0,0,0,0.58)", color: "#fff", fontSize: "12px", fontWeight: "900",
                cursor: "pointer", backdropFilter: "blur(4px)",
              }}
            >전체보기</button>
            {selectedZone === "ROAD" && (
              <>
                <button
                  onClick={() => setRoadIndex((i) => Math.max(0, i - 1))}
                  disabled={roadIndex === 0}
                  style={{
                    position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)",
                    width: "40px", height: "40px", borderRadius: "50%", border: "none",
                    background: "rgba(255,255,255,0.9)", color: "#111", fontSize: "19px", fontWeight: "900",
                    cursor: roadIndex === 0 ? "default" : "pointer", opacity: roadIndex === 0 ? 0.35 : 1,
                  }}
                >‹</button>
                <button
                  onClick={() => setRoadIndex((i) => Math.min(ROAD_NODES.length - 1, i + 1))}
                  disabled={roadIndex === ROAD_NODES.length - 1}
                  style={{
                    position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
                    width: "40px", height: "40px", borderRadius: "50%", border: "none",
                    background: "rgba(255,255,255,0.9)", color: "#111", fontSize: "19px", fontWeight: "900",
                    cursor: roadIndex === ROAD_NODES.length - 1 ? "default" : "pointer", opacity: roadIndex === ROAD_NODES.length - 1 ? 0.35 : 1,
                  }}
                >›</button>
                <div style={{
                  position: "absolute", left: "50%", bottom: "14px", transform: "translateX(-50%)",
                  background: "rgba(0,0,0,0.58)", color: "#fff", borderRadius: "999px",
                  padding: "6px 12px", fontSize: "12px", fontWeight: "900",
                }}>{ROAD_NODES[roadIndex].name} / {ROAD_NODES.length}</div>
              </>
            )}
          </div>
          <div style={{
            marginTop: "18px", borderRadius: "16px", padding: "18px",
            background: "#fff", boxShadow: "0 12px 28px rgba(0,0,0,0.08)",
          }}>
            <p style={{ fontWeight: "900", fontSize: "19px", marginBottom: "8px" }}>{selectedZone === "ROAD" ? "1동 로드뷰 요약" : `${activeZone.zone} 구역 센서 요약`}</p>
            <p style={{ fontSize: "14px", color: "#999", marginBottom: "4px" }}>2026.05.24</p>
            <p style={{ fontSize: "16px", fontWeight: "800" }}>수분 {activeZone.water}%  |  pH {activeZone.ph}  |  EC {activeZone.ec}</p>
            <p style={{ fontSize: "13px", color: "#555", marginTop: "10px", lineHeight: 1.5 }}>{activeZone.memo}</p>
          </div>
          {watermelonSpot && (
            <div onClick={() => setWatermelonSpot(null)} style={{
              position: "absolute", inset: 0, zIndex: 30, background: "rgba(0,0,0,0.58)",
              display: "flex", alignItems: "center", justifyContent: "center", padding: "22px",
            }}>
              <div onClick={(e) => e.stopPropagation()} style={{
                width: "100%", maxWidth: "315px", maxHeight: "620px", overflow: "hidden",
                background: "#fff", borderRadius: "18px", boxShadow: "0 18px 60px rgba(0,0,0,0.32)",
              }}>
                <img src={watermelonSpot.imgUrl} alt={watermelonSpot.title} style={{
                  width: "100%", height: "190px", objectFit: "cover", display: "block", background: "#111",
                }} />
                <div style={{ padding: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", alignItems: "flex-start" }}>
                    <div>
                      <p style={{ fontSize: "18px", fontWeight: "900" }}>{watermelonSpot.title}</p>
                      <p style={{ fontSize: "12px", color: "#888", marginTop: "3px" }}>{activeZone.zone} 구역 · 착과 포인트</p>
                    </div>
                    <button onClick={() => setWatermelonSpot(null)} style={{
                      width: "32px", height: "32px", borderRadius: "50%", border: "1px solid #eee",
                      background: "#f8f8f8", fontSize: "18px", cursor: "pointer",
                    }}>×</button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginTop: "14px" }}>
                    {[
                      ["크기", watermelonSpot.size],
                      ["착과 일수", watermelonSpot.day],
                      ["주변 개체", watermelonSpot.count],
                    ].map(([label, value]) => (
                      <div key={label} style={{ background: "#f5f7f5", borderRadius: "10px", padding: "10px 8px" }}>
                        <p style={{ fontSize: "13px", fontWeight: "900" }}>{value}</p>
                        <p style={{ fontSize: "10px", color: "#777", marginTop: "3px" }}>{label}</p>
                      </div>
                    ))}
                  </div>
                  <p style={{
                    marginTop: "12px", padding: "11px 12px", borderRadius: "10px",
                    background: "#e8f7f2", color: "#0f6e56", fontSize: "13px", lineHeight: 1.45,
                  }}>{watermelonSpot.note}</p>
                </div>
              </div>
            </div>
          )}
          {fullscreenRoadview && (
            <div className="fullscreen-roadview-overlay" style={{ position: "absolute", top: "-26px", left: 0, right: 0, bottom: 0, zIndex: 90, background: "#050505", display: "flex", flexDirection: "column" }}>
              <div style={{ minHeight: "84px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "26px 18px 0", color: "#fff", background: "#050505" }}>
                <p style={{ fontSize: "17px", fontWeight: "900" }}>{selectedZone === "ROAD" ? `1동 ${ROAD_NODES[roadIndex].name}` : `${activeZone.zone} 구역 로드뷰`}</p>
                <button onClick={() => setFullscreenRoadview(false)} style={{ width: "36px", height: "36px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.24)", background: "rgba(255,255,255,0.12)", color: "#fff", fontSize: "24px", lineHeight: 1, cursor: "pointer" }}>×</button>
              </div>
              <div style={{ flex: 1, minHeight: 0, position: "relative" }}>
                <PannellumViewer
                  panorama={activeZone.panorama}
                  zone={`fullscreen-${activeZone.zone}-${isCapturedZoneView ? "captured" : roadIndex}`}
                  initialYaw={activeZone.initialYaw || 0}
                  hotSpots={isCapturedZoneView ? [] : activeZoneHotSpots}
                  scenes={selectedZone === "ROAD" ? roadScenes : null}
                  firstScene={selectedZone === "ROAD" ? `road${roadIndex}` : undefined}
                  onSceneChange={(sceneId) => {
                    const nextIndex = Number(sceneId.replace("road", ""));
                    if (!Number.isNaN(nextIndex)) setRoadIndex(nextIndex);
                  }}
                  onWatermelonClick={setWatermelonSpot}
                />
                {selectedZone === "ROAD" && (
                  <>
                    <button
                      onClick={() => setRoadIndex((i) => Math.max(0, i - 1))}
                      disabled={roadIndex === 0}
                      style={{
                        position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)",
                        width: "44px", height: "44px", borderRadius: "50%", border: "none",
                        background: "rgba(255,255,255,0.9)", color: "#111", fontSize: "22px", fontWeight: "900",
                        cursor: roadIndex === 0 ? "default" : "pointer", opacity: roadIndex === 0 ? 0.35 : 1,
                      }}
                    >‹</button>
                    <button
                      onClick={() => setRoadIndex((i) => Math.min(ROAD_NODES.length - 1, i + 1))}
                      disabled={roadIndex === ROAD_NODES.length - 1}
                      style={{
                        position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
                        width: "44px", height: "44px", borderRadius: "50%", border: "none",
                        background: "rgba(255,255,255,0.9)", color: "#111", fontSize: "22px", fontWeight: "900",
                        cursor: roadIndex === ROAD_NODES.length - 1 ? "default" : "pointer", opacity: roadIndex === ROAD_NODES.length - 1 ? 0.35 : 1,
                      }}
                    >›</button>
                    <div style={{ position: "absolute", left: "50%", bottom: "16px", transform: "translateX(-50%)", background: "rgba(0,0,0,0.62)", color: "#fff", borderRadius: "999px", padding: "7px 13px", fontSize: "12px", fontWeight: "900" }}>
                      {ROAD_NODES[roadIndex].name} / {ROAD_NODES.length}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", background: "#fff" }}>
      <Header />
      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "26px 28px 28px", WebkitOverflowScrolling: "touch" }}>
        <p style={{ fontWeight: "900", fontSize: "25px", marginBottom: "8px" }}>나의 로드뷰</p>
        <p style={{ fontSize: "14px", color: "#555", marginBottom: "24px" }}>오늘 업데이트 2026.06.29 10:30</p>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "10px" }}>
          <p style={{ fontWeight: "900", fontSize: "24px" }}>1동</p>
          <span style={{ fontSize: "22px", color: "#111" }}>⌄</span>
        </div>
        <button onClick={() => { setRoadIndex(0); setSelectedZone("ROAD"); }} style={{
          width: "100%", height: "142px", border: "none", borderRadius: "14px", overflow: "hidden",
          marginBottom: "28px", position: "relative", boxShadow: "0 12px 26px rgba(0,0,0,0.10)", padding: 0, cursor: "pointer",
        }}>
          <img src={roadviewGreenhouse} alt="1동 360도 로드뷰" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </button>
        {zones.map((z) => (
          <div key={z.zone} onClick={() => setSelectedZone(z.zone)} role="button" tabIndex={0} style={{
            border: `1px solid ${z.status === "위험" ? "#ff9fa4" : "transparent"}`,
            borderRadius: "16px", padding: "18px", marginBottom: "16px",
            background: z.bg, boxShadow: z.status === "위험" ? "none" : "0 12px 28px rgba(0,0,0,0.08)",
            cursor: "pointer",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <div style={{
                width: "64px", height: "64px", borderRadius: "8px",
                background: z.status === "위험" ? "#FF3B30" : z.status === "주의" ? "#FFB020" : "#00C951",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontWeight: "900", fontSize: "26px", flexShrink: 0,
              }}>{z.zone}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                  <p style={{ fontWeight: "900", fontSize: "19px" }}>{z.zone} 구역</p>
                  <span style={{
                    background: z.status === "위험" ? "#ffb7bd" : z.status === "주의" ? "#ffe0a6" : "#86e5ad",
                    color: "#111", borderRadius: "12px", padding: "3px 10px", fontSize: "13px", fontWeight: "900",
                  }}>{z.status}</span>
                </div>
                <p style={{ fontSize: "14px", color: "#999" }}>2026.05.24</p>
                <p style={{ fontSize: "15px", color: "#111", fontWeight: "700" }}>수분 {z.water}%  |  pH {z.ph}  |  EC {z.ec}</p>
              </div>
            </div>
            <button onClick={(e) => {
              e.stopPropagation();
              if (z.zone === "A" || z.zone === "C" || z.zone === "D") {
                setRegistrationZone(z);
                setRegistrationStep("ready");
                return;
              }
              setSelectedZone(z.zone);
            }} style={{
              width: "72%", marginTop: "18px", marginLeft: "82px", padding: "9px",
              border: "none",
              background: z.zone === "A" ? "#00C951" : z.status === "위험" ? "#FF3B30" : "#f3f3f3",
              color: z.zone === "A" || z.status === "위험" ? "#fff" : "#333",
              borderRadius: "7px", fontSize: "14px", fontWeight: "800", cursor: "pointer",
            }}>{z.zone === "A" ? "등록하기" : "수정하기"}</button>
          </div>
        ))}
      </div>
      {registrationStep && (
        <RoadviewRegistrationFlow
          step={registrationStep}
          zone={activeRegistrationZone.zone}
          status={activeRegistrationZone.status}
          previewUrl={activeRegistrationZone.zone === "D" ? "http://192.168.0.4/preview" : undefined}
          captureUrl={activeRegistrationZone.zone === "C" || activeRegistrationZone.zone === "D" ? "http://192.168.0.4/capture.jpg" : undefined}
          generatedRoadviewUrl={activeRegistrationZone.zone === "C" ? capturedCZonePanorama : activeRegistrationZone.zone === "D" ? capturedDZonePanorama : undefined}
          onStart={() => setRegistrationStep("searching")}
          onClose={() => {
            const nextZone = activeRegistrationZone.zone;
            setRegistrationStep(null);
            setRegistrationZone(null);
            if (nextZone === "C" && capturedCZonePanorama) setSelectedZone("C");
            if (nextZone === "D" && capturedDZonePanorama) setSelectedZone("D");
          }}
          onBack={() => setRegistrationStep("found")}
          onComplete={() => setRegistrationStep("complete")}
          onCaptureStart={(url) => {
            if (activeRegistrationZone.zone === "D") setCapturedDZonePanorama(url);
            else setCapturedCZonePanorama(url);
            setRegistrationStep("building");
          }}
          onCaptureComplete={(url) => {
            if (activeRegistrationZone.zone === "D") setCapturedDZonePanorama(url);
            else setCapturedCZonePanorama(url);
            setRegistrationStep("complete");
          }}
        />
      )}
    </div>
  );
};

// ── 9. 시세/판매 ──
const MarketScreen = () => {
  const [selectedMarketZone, setSelectedMarketZone] = useState("1동 A구역");
  const [zonePickerOpen, setZonePickerOpen] = useState(false);
  const [bidFlow, setBidFlow] = useState(null);
  const marketZones = [
    "1동 A구역", "1동 B구역", "1동 C구역", "1동 D구역",
    "2동 A구역", "2동 B구역", "2동 C구역", "2동 D구역",
    "3동 A구역", "3동 B구역", "3동 C구역", "3동 D구역",
  ];
  const trades = [
    { name: "김박박이", price: "135,000원", time: "1분 전" },
    { name: "그때살껄무새", price: "135,000원", time: "4분 전" },
    { name: "민성맘", price: "134,000원", time: "17분 전" },
    { name: "새갈치1호의 행방불명", price: "132,000원", time: "1시간 전" },
    { name: "오이소박이", price: "130,000원", time: "4시간 전" },
    { name: "아이고종강이야", price: "130,000원", time: "16시간 전" },
    { name: "딸기중독", price: "128,000원", time: "23시간 전" },
    { name: "쏘이네", price: "126,000원", time: "23시간 전" },
    { name: "다잘커", price: "126,000원", time: "1일 전" },
    { name: "오미키유쏘파인애플", price: "124,000원", time: "1일 전" },
    { name: "싱싱수박단", price: "124,000원", time: "2일 전" },
    { name: "초록장바구니", price: "122,000원", time: "2일 전" },
    { name: "달달마켓", price: "120,000원", time: "3일 전" },
    { name: "대덕청과", price: "120,000원", time: "3일 전" },
    { name: "수박고래", price: "118,000원", time: "4일 전" },
    { name: "과일좋아", price: "116,000원", time: "4일 전" },
  ];
  const chartSeries = Array.from({ length: 220 }, (_, i) => {
    const wave = Math.sin(i * 0.1) * 4 + Math.sin(i * 0.27) * 2.7;
    const jitter = ((i * 37) % 17) - 8;
    const slump = i > 125 && i < 166 ? (i < 146 ? i - 125 : 166 - i) * 1.25 : 0;
    const rebound = i > 172 ? (i - 172) * -0.08 : 0;
    const spike = [55, 102, 134, 151, 186, 202].includes(i) ? 34 : [44, 118, 171, 198].includes(i) ? 18 : 0;
    return Math.max(10, Math.min(91, 36 + wave + jitter * 0.72 + slump + rebound + spike));
  });
  const chartPoints = chartSeries.map((y, i, arr) => `${(i / (arr.length - 1)) * 300},${y}`).join(" ");
  const confetti = [
    ["#ff3f68", "14%", "6%", "0s"], ["#1ca4e8", "83%", "8%", ".12s"], ["#ffb000", "24%", "3%", ".18s"],
    ["#1aac4b", "74%", "4%", ".28s"], ["#ff3f68", "55%", "0%", ".36s"], ["#1ca4e8", "40%", "9%", ".45s"],
    ["#ffb000", "90%", "2%", ".52s"], ["#1aac4b", "10%", "14%", ".62s"], ["#ff3f68", "66%", "12%", ".72s"],
  ];
  const closeBidFlow = () => setBidFlow(null);
  const BidConfetti = () => (
    <div style={{ position: "absolute", inset: "0 0 auto", height: "170px", pointerEvents: "none", overflow: "hidden" }}>
      {confetti.map(([color, left, top, delay], i) => (
        <span key={i} className="bid-confetti-piece" style={{
          position: "absolute", left, top, width: "7px", height: "12px", borderRadius: "2px",
          background: color, animationDelay: delay, transform: `rotate(${i * 22}deg)`,
        }} />
      ))}
    </div>
  );
  const BidModal = () => {
    if (!bidFlow) return null;
    const isRegistered = bidFlow === "registered";
    const isUpdated = bidFlow === "updated";
    const isWon = bidFlow === "won";

    if (bidFlow === "status") {
      const statusRows = [
        { no: 1, name: "나 (현재 입찰가)", price: "140,000원", active: true },
        { no: 2, name: "김박박이", price: "135,000원" },
        { no: 3, name: "민성맘", price: "134,000원" },
        { no: 4, name: "새갈치1호의 ...", price: "132,000원" },
        { no: 5, name: "오이소박이", price: "130,000원" },
      ];
      return (
        <div style={{ position: "absolute", inset: 0, zIndex: 70, background: "#fff", display: "flex", flexDirection: "column" }}>
          <div style={{ height: "54px", display: "grid", gridTemplateColumns: "44px 1fr 44px", alignItems: "center", borderBottom: "1px solid #eee", padding: "0 12px" }}>
            <button onClick={closeBidFlow} style={{ border: "none", background: "transparent", fontSize: "24px", cursor: "pointer", color: "#111" }}>‹</button>
            <p style={{ textAlign: "center", fontSize: "18px", fontWeight: "900" }}>입찰 현황</p>
            <button onClick={() => setBidFlow("updated")} style={{ border: "none", background: "transparent", fontSize: "18px", cursor: "pointer", color: "#111" }}>↻</button>
          </div>
          <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "18px 18px 22px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", border: "1px solid #edf0ed", borderRadius: "12px", overflow: "hidden", marginBottom: "12px" }}>
              <div style={{ padding: "13px", textAlign: "center", borderRight: "1px solid #edf0ed" }}>
                <p style={{ fontSize: "12px", color: "#777", fontWeight: "800" }}>남은 시간</p>
                <p style={{ color: "#0BA543", fontSize: "18px", fontWeight: "900", marginTop: "4px" }}>02:14:32</p>
              </div>
              <div style={{ padding: "13px", textAlign: "center" }}>
                <p style={{ fontSize: "12px", color: "#777", fontWeight: "800" }}>현재 최고 입찰가</p>
                <p style={{ color: "#0BA543", fontSize: "18px", fontWeight: "900", marginTop: "4px" }}>140,000원</p>
              </div>
            </div>
            <div style={{ border: "1px solid #e6ece8", borderRadius: "12px", overflow: "hidden" }}>
              {statusRows.map((row) => (
                <div key={row.no} style={{
                  display: "grid", gridTemplateColumns: "28px 1fr auto", alignItems: "center", gap: "8px",
                  padding: "10px 11px", borderBottom: "1px solid #f1f1f1",
                  background: row.active ? "#F0FFF5" : "#fff", color: row.active ? "#0A9B3D" : "#111",
                }}>
                  <span style={{ fontSize: "13px", fontWeight: "900" }}>{row.no}</span>
                  <span style={{ fontSize: "13px", fontWeight: "800", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{row.name}</span>
                  <span style={{ fontSize: "13px", fontWeight: "900" }}>{row.price}</span>
                </div>
              ))}
            </div>
            <p style={{ margin: "22px 0 9px", fontSize: "17px", fontWeight: "900" }}>내 입찰가</p>
            <div style={{ height: "56px", border: "1.5px solid #0BA543", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px" }}>
              <span style={{ fontSize: "23px", fontWeight: "900" }}>142,000</span>
              <span style={{ color: "#555", fontSize: "14px", fontWeight: "800" }}>원</span>
            </div>
            <p style={{ color: "#777", fontSize: "12px", fontWeight: "700", marginTop: "8px" }}>최고가보다 높게 입력해야 합니다.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "18px" }}>
              <button onClick={closeBidFlow} style={{ height: "52px", borderRadius: "10px", border: "1px solid #eee", background: "#fff", fontSize: "16px", fontWeight: "900" }}>취소</button>
              <button onClick={() => setBidFlow("updated")} style={{ height: "52px", borderRadius: "10px", border: "none", background: "#0BA543", color: "#fff", fontSize: "16px", fontWeight: "900" }}>입찰하기</button>
            </div>
          </div>
        </div>
      );
    }

    if (bidFlow === "bid") {
      return (
        <div style={{ position: "absolute", inset: 0, zIndex: 70, background: "rgba(0,0,0,0.48)", backdropFilter: "blur(9px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div style={{ width: "100%", borderRadius: "18px", background: "#fff", padding: "18px", boxShadow: "0 18px 50px rgba(0,0,0,0.22)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee", paddingBottom: "14px" }}>
              <p style={{ fontSize: "18px", fontWeight: "900" }}><img src="/crops/market-watermelon.png" alt="" style={{ width: "21px", height: "21px", objectFit: "contain", verticalAlign: "-4px", marginRight: "7px" }} />영업 수박 구매 입찰</p>
              <button onClick={closeBidFlow} style={{ border: "none", background: "transparent", fontSize: "25px", cursor: "pointer" }}>×</button>
            </div>
            <p style={{ marginTop: "22px", textAlign: "center", color: "#555", fontSize: "13px", fontWeight: "800" }}>현재 최고 입찰가</p>
            <p style={{ marginTop: "8px", textAlign: "center", color: "#111", fontSize: "30px", fontWeight: "900" }}>135,000원</p>
            <p style={{ marginTop: "24px", textAlign: "center", color: "#555", fontSize: "13px", fontWeight: "800" }}>희망 구매가를 입력해주세요.</p>
            <div style={{ marginTop: "10px", height: "58px", border: "1.5px solid #0BA543", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px" }}>
              <span style={{ fontSize: "28px", fontWeight: "900" }}>140,000</span>
              <span style={{ fontSize: "15px", color: "#555", fontWeight: "800" }}>원</span>
            </div>
            <div style={{ marginTop: "14px", color: "#777", fontSize: "12px", lineHeight: 1.7, fontWeight: "700" }}>
              <p>• 최고 입찰가보다 높게 입력해야 합니다.</p>
              <p>• 낙찰 시 채팅방이 자동 생성됩니다.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "18px" }}>
              <button onClick={closeBidFlow} style={{ height: "50px", borderRadius: "10px", border: "1px solid #eee", background: "#fff", fontSize: "16px", fontWeight: "900" }}>취소</button>
              <button onClick={() => setBidFlow("registered")} style={{ height: "50px", borderRadius: "10px", border: "none", background: "#0BA543", color: "#fff", fontSize: "16px", fontWeight: "900" }}>입찰하기</button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div style={{ position: "absolute", inset: 0, zIndex: 70, background: "rgba(0,0,0,0.48)", backdropFilter: "blur(9px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
        <div style={{ width: "100%", minHeight: isWon ? "480px" : "420px", borderRadius: "18px", background: "#fff", padding: "22px 18px 20px", boxShadow: "0 18px 50px rgba(0,0,0,0.22)", position: "relative", overflow: "hidden" }}>
          {(isRegistered || isUpdated || isWon) && <BidConfetti />}
          <button onClick={closeBidFlow} style={{ position: "absolute", top: "14px", right: "14px", zIndex: 2, border: "none", background: "transparent", fontSize: "25px", cursor: "pointer" }}>×</button>
          <div style={{ textAlign: "center", paddingTop: "20px" }}>
            <div style={{ width: "72px", height: "72px", borderRadius: "50%", margin: "0 auto 18px", background: isWon ? "#EFFFF5" : "#0BA543", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {isWon ? (
                <svg width="54" height="54" viewBox="0 0 64 64" aria-hidden="true">
                  <path d="M12 46 50 16l-8 38-12-11-13 5Z" fill="#EFFFF5" stroke="#0BA543" strokeWidth="4" strokeLinejoin="round" />
                  <path d="M15 45c6-4 11-4 15-1" stroke="#0BA543" strokeWidth="3" strokeLinecap="round" />
                </svg>
              ) : isUpdated ? (
                <svg width="42" height="42" viewBox="0 0 48 48" aria-hidden="true"><path d="M13 18h28v4c0 9-6 16-14 17v4h8v4H13v-4h8v-4C13 38 7 31 7 22v-4h6Z" fill="#FFB000" /><path d="M18 7h18v14c0 8-4 13-9 13s-9-5-9-13V7Z" fill="#FFC633" /><path d="m27 13 2 5h5l-4 3 1.5 5-4.5-3-4.5 3 1.5-5-4-3h5Z" fill="#fff" /></svg>
              ) : (
                <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true"><path d="M10 21 17 28 31 12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              )}
            </div>
            <p style={{ fontSize: "20px", fontWeight: "900", color: isWon ? "#0BA543" : "#111", lineHeight: 1.35 }}>
              {isWon ? <>축하합니다!<br />낙찰에 성공했어요!</> : isUpdated ? "입찰가가 갱신되었어요!" : "입찰이 등록되었어요!"}
            </p>
            <div style={{ height: "1px", background: "#eee", margin: "18px 0" }} />
            <p style={{ fontSize: "13px", color: "#777", fontWeight: "800" }}>{isWon ? "낙찰가" : isUpdated ? "입찰가" : "입찰가"}</p>
            <p style={{ marginTop: "6px", fontSize: "26px", color: "#0BA543", fontWeight: "900" }}>{isWon || isUpdated ? "142,000원" : "140,000원"}</p>
            <div style={{ height: "1px", background: "#eee", margin: "18px 0" }} />
            {!isWon && (
              <>
                <p style={{ fontSize: "13px", color: "#777", fontWeight: "800" }}>현재 순위</p>
                <p style={{ marginTop: "6px", fontSize: "24px", color: "#0BA543", fontWeight: "900" }}>1위</p>
                <p style={{ marginTop: "15px", fontSize: "13px", color: "#777", fontWeight: "800" }}>남은 시간</p>
                <p style={{ marginTop: "5px", fontSize: "17px", color: "#111", fontWeight: "900" }}>{isUpdated ? "01시간 58분" : "02시간 14분"}</p>
              </>
            )}
            {isWon && (
              <>
                <p style={{ fontSize: "14px", color: "#555", fontWeight: "700", lineHeight: 1.5 }}>수박 생산자와 채팅을 시작할 수 있어요.</p>
                <div style={{ marginTop: "18px", border: "1px solid #dbeee2", borderRadius: "12px", background: "#F4FFF7", padding: "12px", display: "grid", gridTemplateColumns: "44px 1fr", gap: "10px", textAlign: "left", alignItems: "center" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#E3F6E9", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="28" height="28" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="13" r="7" fill="#F1B86A" /><path d="M8 36c1-9 7-14 12-14s11 5 12 14" fill="#0BA543" /><path d="M9 14h22l-4-7H13Z" fill="#D79A45" /></svg>
                  </div>
                  <div>
                    <p style={{ fontSize: "14px", color: "#0A9B3D", fontWeight: "900" }}>농부와 채팅하기</p>
                    <p style={{ marginTop: "3px", fontSize: "11px", color: "#777", fontWeight: "700" }}>빠른 거래를 위해 채팅을 시작해보세요.</p>
                  </div>
                </div>
              </>
            )}
            <button onClick={() => isWon ? closeBidFlow() : setBidFlow(isRegistered ? "status" : "won")} style={{
              width: "100%", height: "54px", marginTop: "22px", borderRadius: "10px",
              border: isWon ? "none" : "1.5px solid #10A946", background: isWon ? "#0BA543" : "#fff",
              color: isWon ? "#fff" : "#0BA543", fontSize: "16px", fontWeight: "900",
            }}>{isWon ? "채팅 시작하기" : "입찰 현황 보기"}</button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>
      <div style={{ padding: "10px 16px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <FieldILogo tone="green" width={112} />
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <button aria-label="알림" style={{ border: "none", background: "transparent", padding: 0, cursor: "pointer", display: "inline-flex" }}>
            <NotificationBell size={25} />
          </button>
          <span style={{ display: "inline-flex", transform: "translateY(2px)" }}><SettingsIcon size={25} /></span>
        </div>
      </div>
      <div style={{ padding: "0 16px 12px", display: "flex", alignItems: "center", gap: "20px" }}>
        <img src="/crops/market-watermelon.png" alt="수박" style={{ width: "42px", height: "42px", objectFit: "contain", flexShrink: 0 }} />
        <div>
          <p style={{ fontWeight: "700", fontSize: "18px" }}>달콤하고 맛있는 영업 수박</p>
          <p style={{ fontSize: "12px", color: "#aaa" }}>대전 대덕구 오정동 99번지</p>
        </div>
      </div>
      <div style={{ padding: "0 16px 12px", position: "relative", zIndex: 3 }}>
        <div style={{
          border: "1px solid #eee", borderRadius: "10px", padding: "12px 14px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          cursor: "pointer", background: "#fff",
        }} onClick={() => setZonePickerOpen((open) => !open)}>
          <span style={{ fontSize: "16px" }}>{selectedMarketZone}</span>
          <span style={{ color: "#777", transform: zonePickerOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>▼</span>
        </div>
        {zonePickerOpen && (
          <div style={{
            position: "absolute", top: "48px", left: "16px", right: "16px",
            maxHeight: "164px", overflowY: "auto", background: "#fff",
            border: "1px solid #e8e8e8", borderRadius: "10px", boxShadow: "0 12px 28px rgba(0,0,0,0.12)",
          }}>
            {marketZones.map((zone) => (
              <button key={zone} onClick={() => {
                setSelectedMarketZone(zone);
                setZonePickerOpen(false);
              }} style={{
                width: "100%", border: "none", background: selectedMarketZone === zone ? "#f1fff6" : "#fff",
                padding: "13px 14px", textAlign: "left", fontSize: "15px", fontWeight: selectedMarketZone === zone ? "900" : "600",
                color: selectedMarketZone === zone ? "#00A947" : "#222", cursor: "pointer",
              }}>{zone}</button>
            ))}
          </div>
        )}
      </div>
      <div style={{ padding: "0 16px 8px" }}>
        <p style={{ fontWeight: "700", fontSize: "20px", marginBottom: "10px" }}>입찰가</p>
        <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
          {["1주일", "2주일", "3주일", "4주일", "전체"].map((t, i) => (
            <button key={t} style={{
              padding: "6px 15px", borderRadius: "20px", fontSize: "12px",
              border: i === 4 ? "none" : "1px solid #eee",
              background: i === 4 ? "#222" : "#fff",
              color: i === 4 ? "#fff" : "#555", cursor: "pointer", fontWeight: i === 4 ? "700" : "400",
            }}>{t}</button>
          ))}
        </div>
        <div style={{
          height: "118px", background: "#fff", borderRadius: "10px",
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: "12px", position: "relative", overflow: "hidden",
        }}>
          <svg width="calc(100% - 72px)" height="104" viewBox="0 0 300 100" preserveAspectRatio="none" style={{ position: "absolute", left: 0, top: "8px" }}>
            <polyline points={chartPoints} fill="none" stroke="#D7644C" strokeWidth="1.15" strokeLinejoin="miter" strokeLinecap="butt" />
          </svg>
          <div style={{ position: "absolute", right: "6px", top: "22px", fontSize: "12px", fontWeight: "500", color: "#888", lineHeight: "1.28", textAlign: "left" }}>
            150,000<br />135,000<br />120,000<br />105,000<br />90,000
          </div>
        </div>
      </div>
      <div style={{ padding: "0 16px 8px", flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", marginBottom: "12px", flexShrink: 0 }}>
          <button onClick={() => setBidFlow("bid")} style={{
            flex: "0 0 100%", padding: "10px 0", border: "none", borderRadius: "50px",
            background: "#222", color: "#fff", fontSize: "16px", fontWeight: "700", cursor: "pointer",
          }}>구매 입찰</button>
        </div>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 130px 90px", alignItems: "center",
          padding: "8px 20px 10px", borderBottom: "1px solid #ddd", flexShrink: 0,
        }}>
          <p style={{ fontSize: "15px", color: "#111", fontWeight: "700" }}>입찰 대기</p>
          <p style={{ fontSize: "15px", color: "#111", fontWeight: "700", textAlign: "right" }}>구매가<SortTriangles size={14} /></p>
          <p style={{ fontSize: "15px", color: "#111", fontWeight: "900", textAlign: "right" }}>거래일<SortTriangles size={14} /></p>
        </div>
        <div style={{ overflowY: "auto", minHeight: 0, paddingRight: "2px" }}>
          {trades.map((t, i) => (
            <div key={i} style={{
              display: "grid", gridTemplateColumns: "1fr 130px 90px", alignItems: "center",
              padding: "10px 4px", borderBottom: "1px solid #f5f5f5", columnGap: "0",
            }}>
              <p style={{ fontSize: "15px", color: "#111", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textAlign: "left" }}>{t.name}</p>
              <p style={{ fontSize: "15px", fontWeight: "700", color: "#111", textAlign: "right" }}>{t.price}</p>
              <p style={{ fontSize: "14px", color: "#111", fontWeight: "800", textAlign: "right" }}>{t.time}</p>
            </div>
          ))}
        </div>
      </div>
      <BidModal />
    </div>
  );
};

const MarketDashboardScreen = () => {
  const bidRows = [
    { no: 1, buyer: "김박박이", price: "135,000원", time: "1분 전" },
    { no: 2, buyer: "그때살껄무새", price: "135,000원", time: "4분 전" },
    { no: 3, buyer: "민성맘", price: "134,000원", time: "17분 전" },
    { no: 4, buyer: "새갈치1호팬", price: "132,000원", time: "1시간 전" },
    { no: 5, buyer: "오이소박이", price: "130,000원", time: "4시간 전" },
    { no: 6, buyer: "아이고종강이야", price: "130,000원", time: "16시간 전" },
    { no: 7, buyer: "딸기중독", price: "128,000원", time: "23시간 전" },
    { no: 8, buyer: "쏘이네", price: "126,000원", time: "23시간 전" },
  ];
  const chartSeries = Array.from({ length: 220 }, (_, i) => {
    const wave = Math.sin(i * 0.1) * 4 + Math.sin(i * 0.27) * 2.7;
    const jitter = ((i * 37) % 17) - 8;
    const slump = i > 125 && i < 166 ? (i < 146 ? i - 125 : 166 - i) * 1.25 : 0;
    const rebound = i > 172 ? (i - 172) * -0.08 : 0;
    const spike = [55, 102, 134, 151, 186, 202].includes(i) ? 34 : [44, 118, 171, 198].includes(i) ? 18 : 0;
    return Math.max(10, Math.min(91, 36 + wave + jitter * 0.72 + slump + rebound + spike));
  });
  const chartPoints = chartSeries.map((y, i, arr) => `${(i / (arr.length - 1)) * 300},${y}`).join(" ");

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", background: "#fff", overflow: "hidden" }}>
      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "10px 16px 12px", WebkitOverflowScrolling: "touch" }}>
        <div style={{ paddingBottom: "8px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <FieldILogo tone="green" width={112} />
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button aria-label="알림" style={{ border: "none", background: "transparent", padding: 0, display: "inline-flex", cursor: "pointer" }}>
              <NotificationBell size={25} />
            </button>
            <span style={{ display: "inline-flex", transform: "translateY(2px)" }}><SettingsIcon size={25} /></span>
          </div>
        </div>

        <div style={{ padding: "8px 0 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "11px", minWidth: 0 }}>
            <img src="/crops/market-watermelon.png" alt="수박" style={{ width: "43px", height: "43px", objectFit: "contain", flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <p style={{ fontSize: "20px", lineHeight: 1.15, fontWeight: "900", color: "#111", whiteSpace: "nowrap" }}>수박 A구역</p>
              <p style={{ fontSize: "12px", lineHeight: 1.25, color: "#777", fontWeight: "800", marginTop: "5px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>대전 대덕구 오정동 99번지</p>
            </div>
          </div>
          <button style={{
            height: "36px", padding: "0 14px", borderRadius: "10px", border: "1px solid #e6e6e6",
            background: "#fff", color: "#111", fontSize: "13px", fontWeight: "900", whiteSpace: "nowrap", boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
          }}>판매 설정</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr 1fr", gap: "px", marginBottom: "14px" }}>
          {[
            { label: "판매 가능량", value: "280kg", note: "오늘 기준" },
            { label: "오늘 예상 매출", value: "4,200,000원", note: "예상 입찰가 기준" },
            { label: "입찰 참여", value: "8명", note: "오늘 기준" },
          ].map((card) => (
            <div key={card.label} style={{ minHeight: "78px", border: "1px solid #e7e7e7", borderRadius: "9px", background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
              <p style={{ fontSize: "12px", color: "#555", fontWeight: "800", marginBottom: "5px" }}>{card.label}</p>
              <p style={{ fontSize: card.value.length > 7 ? "15px" : "16px", color: "#111", fontWeight: "900", lineHeight: 1.05 }}>{card.value}</p>
              <p style={{ fontSize: "11px", color: "#777", fontWeight: "800", marginTop: "7px" }}>{card.note}</p>
            </div>
          ))}
        </div>

        <section style={{ border: "1px solid #e8e8e8", borderRadius: "10px", padding: "13px 12px 12px", marginBottom: "14px", background: "#fff" }}>
          <p style={{ fontSize: "17px", fontWeight: "900", color: "#111", marginBottom: "12px" }}>입찰가 추이</p>
          <div style={{ display: "flex", gap: "9px", marginBottom: "8px" }}>
            {["1주일", "2주일", "3주일", "4주일", "전체"].map((t, i) => (
              <button key={t} style={{
                height: "28px", minWidth: "50px", padding: "0 12px", borderRadius: "999px", border: i === 4 ? "none" : "1px solid #e8e8e8",
                background: i === 4 ? "#151515" : "#fff", color: i === 4 ? "#fff" : "#888", fontSize: "10px", fontWeight: "900",
              }}>{t}</button>
            ))}
          </div>
          <div style={{ height: "118px", position: "relative", overflow: "hidden" }}>
            <svg width="calc(100% - 72px)" height="104" viewBox="0 0 300 100" preserveAspectRatio="none" style={{ position: "absolute", left: 0, top: "8px" }}>
              <polyline points={chartPoints} fill="none" stroke="#D7644C" strokeWidth="1.15" strokeLinecap="butt" strokeLinejoin="miter" />
            </svg>
            <div style={{ position: "absolute", right: "6px", top: "22px", color: "#888", fontSize: "12px", fontWeight: "500", lineHeight: 1.28, textAlign: "left" }}>
              150,000<br />135,000<br />120,000<br />105,000<br />90,000
            </div>
          </div>
        </section>

        <section style={{ border: "1px solid #e8e8e8", borderRadius: "10px", overflow: "hidden", background: "#fff" }}>
          <div style={{ padding: "13px 14px 10px" }}>
            <p style={{ fontSize: "17px", fontWeight: "900", color: "#111" }}>입찰 현황</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "30px 1fr 92px 110px", alignItems: "center", height: "36px", background: "#f6f6f6", borderTop: "1px solid #f0f0f0", borderBottom: "1px solid #e9e9e9", padding: "0 8px", color: "#555", fontSize: "12px", fontWeight: "900" }}>
            <span style={{ textAlign: "left" }}><SortTriangles size={11} /></span>
            <span>입찰자</span>
            <span style={{ textAlign: "right" }}>입찰가</span>
            <span style={{ textAlign: "right" }}>입찰 시간</span>
          </div>
          <div style={{ maxHeight: "152px", overflowY: "auto", WebkitOverflowScrolling: "touch" }}>
            {bidRows.map((row) => (
              <div key={row.no} style={{ display: "grid", gridTemplateColumns: "20px 1fr 92px 70px", alignItems: "center", minHeight: "38px", borderBottom: "1px solid #efefef", padding: "0 8px", color: "#111" }}>
                <span style={{ textAlign: "left", fontSize: "14px", fontWeight: "900" }}>{row.no}</span>
                <span style={{ fontSize: "14px", fontWeight: "900", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", paddingRight: "8px" }}>{row.buyer}</span>
                <span style={{ textAlign: "right", fontSize: "14px", fontWeight: "900" }}>{row.price}</span>
                <span style={{ textAlign: "right", fontSize: "13px", fontWeight: "900" }}>{row.time}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div style={{ flexShrink: 0, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", padding: "10px 18px 12px", background: "#fff", borderTop: "1px solid #f0f0f0" }}>
        <button style={{ height: "50px", borderRadius: "8px", border: "1.5px solid #11A843", background: "#fff", color: "#10A043", fontSize: "15px", fontWeight: "900" }}>입찰 승인</button>
        <button style={{ height: "50px", borderRadius: "8px", border: "1.5px solid #11A843", background: "#fff", color: "#10A043", fontSize: "15px", fontWeight: "900" }}>거래 완료</button>
        <button style={{ height: "50px", borderRadius: "8px", border: "none", background: "#181818", color: "#fff", fontSize: "15px", fontWeight: "900" }}>가격 수정</button>
      </div>
    </div>
  );
};

// ── 10. 채팅 ──
const ChatScreen = ({ onBack }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
    <div style={{
      padding: "14px 16px", display: "flex", alignItems: "center",
      gap: "10px", borderBottom: "1px solid #eee",
    }}>
      <button onClick={onBack} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer" }}>←</button>
      <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#00C951" }} />
      <div>
        <p style={{ fontWeight: "700", fontSize: "20px" }}>앙잉웅</p>
        <p style={{ fontSize: "13px", color: "#aaa" }}>오정동, 10분 이내 대화</p>
      </div>
      <div style={{ marginLeft: "auto", display: "flex", gap: "12px", fontSize: "18px" }}>🔍 ⋮</div>
    </div>
    <div style={{ flex: 1, padding: "20px 16px", overflowY: "auto", background: "#fafafa" }}>
      <p style={{ textAlign: "center", fontSize: "12px", color: "#aaa", marginBottom: "20px" }}>2026.05.29.토</p>
      <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
        <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#00C951", flexShrink: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <div style={{ background: "#ebebeb", borderRadius: "0 14px 14px 14px", padding: "10px 14px", fontSize: "18px", maxWidth: "220px" }}>안녕하세요</div>
          <div style={{ background: "#ebebeb", borderRadius: "0 14px 14px 14px", padding: "10px 14px", fontSize: "18px", maxWidth: "220px" }}>딸기 문의 드리5</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" }}>
        <div style={{ background: "#00C951", borderRadius: "14px 0 14px 14px", padding: "10px 14px", fontSize: "18px", color: "#fff", maxWidth: "220px" }}>안녕하세요</div>
        <div style={{ background: "#00C951", borderRadius: "14px 0 14px 14px", padding: "10px 14px", fontSize: "18px", color: "#fff", maxWidth: "220px" }}>무엇이든 물어보슈~</div>
      </div>
    </div>
    <div style={{
      padding: "10px 16px", borderTop: "1px solid #eee", background: "#fff",
      display: "flex", alignItems: "center", gap: "10px",
    }}>
      <button style={{ fontSize: "22px", background: "none", border: "none", cursor: "pointer" }}>+</button>
      <input placeholder="메시지를 입력하세요" style={{
        flex: 1, border: "1px solid #eee", borderRadius: "20px",
        padding: "10px 14px", fontSize: "14px", outline: "none",
      }} />
      <button style={{ fontSize: "20px", background: "none", border: "none", cursor: "pointer" }}>😊</button>
      <button style={{ fontSize: "20px", background: "none", border: "none", cursor: "pointer", color: "#00C951" }}>➤</button>
    </div>
  </div>
);

// ── 메인 앱 ──
export default function App() {
  const [screen, setScreen] = useState(SCREENS.SPLASH);
  const [history, setHistory] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const isGreenScreen = [SCREENS.SPLASH, SCREENS.WELCOME].includes(screen);

  useEffect(() => {
    const color = isGreenScreen ? "#00C951" : "#fff";
    const themeColor = isGreenScreen ? "#00C951" : "#ffffff";
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    document.documentElement.style.backgroundColor = color;
    document.body.style.backgroundColor = color;
    if (themeMeta) themeMeta.setAttribute("content", themeColor);
  }, [isGreenScreen]);

  const goTo = (s) => {
    setMenuOpen(false);
    setHistory(h => [...h, screen]);
    setScreen(s);
  };

  const handleBottomNav = (id) => {
    if (id === "menu") {
      setMenuOpen(true);
      return;
    }
    goTo(id);
  };

  const goBack = () => {
    if (history.length > 0) {
      setScreen(history[history.length - 1]);
      setHistory(h => h.slice(0, -1));
    }
  };

  const hasBottomNav = [SCREENS.HOME, SCREENS.ROADVIEW_LIST, SCREENS.ROADVIEW_DETAIL, SCREENS.MARKET, SCREENS.MARKET_PURCHASE].includes(screen);

  const renderScreen = () => {
    switch (screen) {
      case SCREENS.SPLASH: return <SplashScreen onNext={() => goTo(SCREENS.ONBOARDING)} />;
      case SCREENS.ONBOARDING: return <OnboardingScreen onNext={() => goTo(SCREENS.LOGIN)} />;
      case SCREENS.LOGIN: return <LoginScreen onNext={() => goTo(SCREENS.FACE_RECOGNITION)} />;
      case SCREENS.FACE_RECOGNITION: return <FaceRecognitionScreen onNext={() => goTo(SCREENS.WELCOME)} />;
      case SCREENS.WELCOME: return <WelcomeScreen onNext={() => goTo(SCREENS.HOME)} />;
      case SCREENS.HOME: return <HomeScreen onNav={goTo} />;
      case SCREENS.CATEGORY: return <CategoryScreen onBack={goBack} onNav={goTo} />;
      case SCREENS.FARMER_DETAIL: return <FarmerDetailScreen onBack={goBack} onNav={goTo} />;
      case SCREENS.ROADVIEW_LIST: return <RoadviewListScreen onNav={goTo} />;
      case SCREENS.ROADVIEW_DETAIL: return <RoadviewDetailScreen onBack={goBack} />;
      case SCREENS.MARKET: return <MarketDashboardScreen />;
      case SCREENS.MARKET_PURCHASE: return <MarketScreen />;
      case SCREENS.CHAT: return <ChatScreen onBack={goBack} />;
      default: return null;
    }
  };

  return (
    <div className={`phone-stage ${isGreenScreen ? "phone-stage-green" : ""}`}>
      <div className="phone-shell">
        <div className="phone-notch">
          <div className="phone-speaker" />
          <div className="phone-camera" />
        </div>
        <div className={`phone-screen ${isGreenScreen ? "phone-screen-green" : ""}`}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {renderScreen()}
          </div>
          {hasBottomNav && (
            <BottomNav active={
              menuOpen ? "menu" :
              screen === SCREENS.HOME ? "home" :
              screen === SCREENS.MARKET || screen === SCREENS.MARKET_PURCHASE ? "market" :
              screen === SCREENS.ROADVIEW_LIST || screen === SCREENS.ROADVIEW_DETAIL ? "roadview_list" :
              screen === SCREENS.CHAT ? "chat" : "home"
            } onNav={handleBottomNav} />
          )}
          {menuOpen && <MenuDrawer onClose={() => setMenuOpen(false)} onNav={goTo} />}
        </div>
      </div>
    </div>
  );
}
