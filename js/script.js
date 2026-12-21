/* =========================================================
   Green Campus Map - 동작 스크립트 (Leaflet + OpenStreetMap)
   =========================================================
   API 키 없이 바로 동작합니다.
   표시할 데이터는 js/data.js의 FACILITIES만 수정하면 됩니다.
========================================================= */

let map; // Leaflet 지도 인스턴스
const layers = {}; // type별 마커 묶음 (범례 체크박스로 켜고 끄기)

function initMap() {
  const bounds = L.latLngBounds(
    [CAMPUS_BOUNDS.sw.lat, CAMPUS_BOUNDS.sw.lng],
    [CAMPUS_BOUNDS.ne.lat, CAMPUS_BOUNDS.ne.lng]
  );

  map = L.map("leafletMap", {
    center: [CAMPUS_CENTER.lat, CAMPUS_CENTER.lng],
    zoom: CAMPUS_ZOOM,
    maxBounds: bounds,
    maxBoundsViscosity: 0.6,
    minZoom: 15,
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  }).addTo(map);

  Object.keys(FACILITY_TYPES).forEach((t) => {
    layers[t] = L.layerGroup().addTo(map);
  });

  renderFacilities();
  renderLegend();

  // 처음 열 때 모든 시설물이 한 화면에 꽉 차게 보이도록 맞춤
  map.fitBounds(L.latLngBounds(FACILITIES.map((f) => [f.lat, f.lng])), { padding: [30, 30] });
  setupCoordFinder();
}

// ---------- 마커 ----------

function iconHtml(type, size) {
  const t = FACILITY_TYPES[type];
  if (t.icon) {
    return `<img src="${t.icon}" style="width:${size}px;height:${size}px;display:block;" />`;
  }
  return `<span class="map-badge" style="--c:${t.color};width:${size}px;height:${size}px;font-size:${Math.round(size * 0.55)}px">${t.symbol}</span>`;
}

function makeIcon(type) {
  const s = 30;
  return L.divIcon({
    html: iconHtml(type, s),
    className: "leaflet-custom-pin",
    iconSize: [s, s],
    iconAnchor: [s / 2, s / 2],
  });
}

function renderFacilities() {
  FACILITIES.forEach((f) => {
    const t = FACILITY_TYPES[f.type];
    if (!t) return;
    const marker = L.marker([f.lat, f.lng], { icon: makeIcon(f.type) });
    marker.bindTooltip(`${f.number} ${f.name} · ${t.label}`, { direction: "top", offset: [0, -16] });
    marker.on("click", () => openFacilityModal(f));
    marker.addTo(layers[f.type]);
  });
}

// ---------- 범례 (체크박스로 종류별 표시/숨김) ----------

function renderLegend() {
  const list = document.getElementById("legendList");
  Object.entries(FACILITY_TYPES).forEach(([type, t]) => {
    const count = FACILITIES.filter((f) => f.type === type).length;
    const li = document.createElement("li");
    li.innerHTML = `
      <label class="legend-toggle">
        <input type="checkbox" checked data-type="${type}" />
        ${iconHtml(type, 22)}
        <div>
          <p class="legend-title">${t.label} <span class="legend-count">${count}</span></p>
          <p class="legend-desc">${t.desc}</p>
        </div>
      </label>`;
    list.appendChild(li);
  });

  list.addEventListener("change", (e) => {
    const type = e.target.dataset.type;
    if (!type) return;
    if (e.target.checked) layers[type].addTo(map);
    else map.removeLayer(layers[type]);
  });
}

// ---------- 시설물 팝업 ----------

const facilityModal = document.getElementById("facilityModal");

function openFacilityModal(f) {
  const t = FACILITY_TYPES[f.type];
  document.getElementById("modalNumber").textContent = f.number;
  document.getElementById("modalName").textContent = f.name;
  document.getElementById("modalType").innerHTML = `${iconHtml(f.type, 20)}<span>${t.label}</span>`;
  const note = document.getElementById("modalNote");
  note.textContent = f.note ? `비고: ${f.note}` : "";
  note.classList.toggle("hidden", !f.note);
  facilityModal.classList.remove("hidden");
}

function closeFacilityModal() {
  facilityModal.classList.add("hidden");
}

document.getElementById("modalClose").addEventListener("click", closeFacilityModal);

// 바깥 어두운 영역을 눌러도 닫힘
facilityModal.addEventListener("click", (e) => {
  if (e.target === facilityModal) closeFacilityModal();
});

// ESC 키로도 닫힘
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeFacilityModal();
});

// ---------- 좌표 찾기 모드 ----------

function setupCoordFinder() {
  const coordModeBtn = document.getElementById("coordModeBtn");
  const coordReadout = document.getElementById("coordReadout");
  let coordModeOn = false;

  coordModeBtn.addEventListener("click", () => {
    coordModeOn = !coordModeOn;
    coordModeBtn.classList.toggle("active", coordModeOn);
    coordReadout.textContent = coordModeOn
      ? "지도를 클릭하면 좌표(lat, lng)가 여기에 표시돼요. data.js에 그대로 복사해 넣으세요."
      : "";
  });

  map.on("click", (e) => {
    if (!coordModeOn) return;
    const text = `lat: ${e.latlng.lat.toFixed(6)}, lng: ${e.latlng.lng.toFixed(6)}`;
    coordReadout.textContent = text;
    console.log(text);
  });
}

// ---------- 시작 ----------
initMap();
