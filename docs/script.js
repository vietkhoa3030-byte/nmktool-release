/* ============================================
   NMKTOOL - Landing Page Scripts
   ============================================ */

// ============================================
// CONTACT / LINKS
// ============================================
const NMK_CONTACT = {
  author: 'Nguyễn Việt Khoa',
  phone: '0393.879.333',
  zalo: 'https://zalo.me/0393879333',
  tiktok: 'https://www.tiktok.com/@GIAITRIVK',
  youtube: 'https://www.youtube.com/watch?v=AN4DVih572s',
  repo: 'https://github.com/vietkhoa3030-byte/nmktool-release',
  latestApi: 'https://api.github.com/repos/vietkhoa3030-byte/nmktool-release/releases/latest'
};

// ============================================
// COMMANDS DATA (lệnh thực tế của NMKTOOL)
// ============================================
const commandsData = [
  // ---- KATA+ (Vẽ MBKC) ----
  { cmd: 'NMKKATA', vi: 'Mở tab KATA+ — vẽ mặt bằng kết cấu (lệnh tắt: KTP)', en: 'Open KATA+ tab — structural plan drawing (alias: KTP)', group: 'kata', groupVi: 'KATA+', groupEn: 'KATA+', color: '#68D6FA' },
  { cmd: 'SANKP', vi: 'Vẽ ô sàn bằng cách pick lần lượt các đỉnh', en: 'Draw slab cells by picking vertices one by one', group: 'kata', groupVi: 'KATA+', groupEn: 'KATA+', color: '#68D6FA' },
  { cmd: 'SANKC', vi: 'Chuyển polyline kín thành ô sàn (layer D<chiều dày>)', en: 'Convert closed polylines into slab cells (layer D<thickness>)', group: 'kata', groupVi: 'KATA+', groupEn: 'KATA+', color: '#68D6FA' },
  { cmd: 'SANKN', vi: 'Vẽ ô sàn hình chữ nhật xoay góc bất kỳ theo 3 điểm', en: 'Draw rotated rectangular slab cells from 3 points', group: 'kata', groupVi: 'KATA+', groupEn: 'KATA+', color: '#68D6FA' },
  { cmd: 'SANKNT', vi: 'Vẽ nhanh ô sàn chữ nhật theo 2 góc (lệnh tắt: KK)', en: 'Quick rectangular slab from 2 corners (alias: KK)', group: 'kata', groupVi: 'KATA+', groupEn: 'KATA+', color: '#68D6FA' },
  { cmd: 'SANKTK', vi: 'Thống kê số ô sàn, diện tích, thể tích theo chiều dày', en: 'Count slabs, area and volume grouped by thickness', group: 'kata', groupVi: 'KATA+', groupEn: 'KATA+', color: '#68D6FA' },
  { cmd: 'DAMK', vi: 'Vẽ dầm KATA — pick 2 điểm, có khung xem trước hướng dầm', en: 'Draw KATA beams — pick 2 points with live direction preview', group: 'kata', groupVi: 'KATA+', groupEn: 'KATA+', color: '#68D6FA' },
  { cmd: 'DAMKM', vi: 'Vẽ dầm KATA từ 2 mép dầm song song trên bản vẽ', en: 'Draw KATA beams from 2 parallel existing beam edges', group: 'kata', groupVi: 'KATA+', groupEn: 'KATA+', color: '#68D6FA' },
  { cmd: 'DAMKT', vi: 'Chuyển đường tim dầm thành dầm KATA', en: 'Convert beam centerlines into KATA beams', group: 'kata', groupVi: 'KATA+', groupEn: 'KATA+', color: '#68D6FA' },
  { cmd: 'DAMKC', vi: 'Vẽ dầm KATA nối giữa các cột / vách', en: 'Draw KATA beams spanning between columns / walls', group: 'kata', groupVi: 'KATA+', groupEn: 'KATA+', color: '#68D6FA' },
  { cmd: 'DAMKS', vi: 'Sửa dầm: tên, B×H, cao độ, loại dầm và nút khuất', en: 'Edit beams: name, size, elevation, type and hidden nodes', group: 'kata', groupVi: 'KATA+', groupEn: 'KATA+', color: '#68D6FA' },
  { cmd: 'SANKH', vi: 'Gán chiều dày cho hatch / tầng ô sàn (SANKHG)', en: 'Assign thickness to hatch patterns / slab levels (SANKHG)', group: 'kata', groupVi: 'KATA+', groupEn: 'KATA+', color: '#68D6FA' },

  // ---- RINGLOCK ----
  { cmd: 'NMKR', vi: 'Mở tab Ringlock — giáo sàn/dầm/khối, xà gồ, ván khuôn, zone, 3D', en: 'Open Ringlock tab — slab/beam/block scaffolding, purlins, formwork, zones, 3D', group: 'ringlock', groupVi: 'Ringlock', groupEn: 'Ringlock', color: '#3b82f6' },
  { cmd: 'NMKR_VRS', vi: 'Rải giáo sàn Ringlock (bước 1200;900;600, trừ lỗ mở)', en: 'Lay out Ringlock slab scaffolding (spacing 1200;900;600, openings subtracted)', group: 'ringlock', groupVi: 'Ringlock', groupEn: 'Ringlock', color: '#3b82f6' },
  { cmd: 'NMKRSUA', vi: 'Sửa ô sàn đã rải — thêm/xóa chống đơn, vẽ giằng trực tiếp', en: 'Edit a laid-out slab — add/remove props, draw bracing directly', group: 'ringlock', groupVi: 'Ringlock', groupEn: 'Ringlock', color: '#3b82f6' },
  { cmd: 'NMKR_VRK', vi: 'Rải giáo khối 4×4 / 3×3', en: 'Lay out 4×4 / 3×3 block scaffolding', group: 'ringlock', groupVi: 'Ringlock', groupEn: 'Ringlock', color: '#3b82f6' },
  { cmd: 'NMKR_VRD', vi: 'Rải giáo dầm KATA', en: 'Lay out KATA beam scaffolding', group: 'ringlock', groupVi: 'Ringlock', groupEn: 'Ringlock', color: '#3b82f6' },
  { cmd: 'NMKR_VTG', vi: 'Vẽ thanh giằng cho hệ giáo Ringlock', en: 'Draw bracing members for Ringlock scaffolding', group: 'ringlock', groupVi: 'Ringlock', groupEn: 'Ringlock', color: '#3b82f6' },
  { cmd: 'NMKXGKEO', vi: 'Kéo gian xà gồ trên bản vẽ — tự cập nhật kích thước, ghi chú, khối lượng', en: 'Stretch purlins on the drawing — sizes, notes and quantities auto-update', group: 'ringlock', groupVi: 'Ringlock', groupEn: 'Ringlock', color: '#3b82f6' },
  { cmd: 'NMKVANSAN', vi: 'Rải ván khuôn sàn 1220×2440 — tự trừ lỗ mở, tối ưu miếng cắt', en: 'Lay out 1220×2440 slab formwork — openings subtracted, cuts optimised', group: 'ringlock', groupVi: 'Ringlock', groupEn: 'Ringlock', color: '#3b82f6' },
  { cmd: 'NMKVANDAM', vi: 'Rải ván khuôn dầm — tự trừ giao dầm và phần trên cột', en: 'Lay out beam formwork — beam intersections and column zones subtracted', group: 'ringlock', groupVi: 'Ringlock', groupEn: 'Ringlock', color: '#3b82f6' },
  { cmd: 'NMKVANKL', vi: 'Thống kê khối lượng ván khuôn sàn/dầm (tách ván đáy – ván thành)', en: 'Quantity take-off for slab/beam formwork (soffit vs. side boards)', group: 'ringlock', groupVi: 'Ringlock', groupEn: 'Ringlock', color: '#3b82f6' },

  // ---- GIÁO NÊM ----
  { cmd: 'NMKW', vi: 'Mở tab Giáo nêm — tối ưu riêng cho hệ giáo nêm (Vietform)', en: 'Open Wedge Scaffolding tab — tuned for wedge scaffolding (Vietform)', group: 'giaonem', groupVi: 'Giáo nêm', groupEn: 'Wedge', color: '#C876FF' },
  { cmd: 'NMKW_VWS', vi: 'Vẽ ván khuôn sàn giáo nêm (hỗ trợ lỗ mở)', en: 'Draw wedge scaffolding slab formwork (openings supported)', group: 'giaonem', groupVi: 'Giáo nêm', groupEn: 'Wedge', color: '#C876FF' },
  { cmd: 'NMKW_VGD', vi: 'Vẽ ván khuôn dầm giáo nêm', en: 'Draw wedge scaffolding beam formwork', group: 'giaonem', groupVi: 'Giáo nêm', groupEn: 'Wedge', color: '#C876FF' },
  { cmd: 'NMKW_VWD', vi: 'Vẽ chống dầm đơn / chống tăng cường dọc đáy dầm', en: 'Draw single props / reinforcement props along beam soffits', group: 'giaonem', groupVi: 'Giáo nêm', groupEn: 'Wedge', color: '#C876FF' },
  { cmd: 'NMKW_VCC2', vi: 'Vẽ hố consol (console) cho dầm biên / biên sàn', en: 'Draw cantilever (console) brackets for edge beams / slab edges', group: 'giaonem', groupVi: 'Giáo nêm', groupEn: 'Wedge', color: '#C876FF' },
  { cmd: 'NMKW_VXG', vi: 'Vẽ xà gồ cho hệ giáo nêm', en: 'Draw purlins for wedge scaffolding', group: 'giaonem', groupVi: 'Giáo nêm', groupEn: 'Wedge', color: '#C876FF' },
  { cmd: 'NMKW_ELEV_COMBO', vi: 'Vẽ mặt cắt dầm + sàn giáo nêm', en: 'Draw combined beam + slab section for wedge scaffolding', group: 'giaonem', groupVi: 'Giáo nêm', groupEn: 'Wedge', color: '#C876FF' },
  { cmd: 'NMKW_SAVE_ZONE', vi: 'Lưu Zone giáo nêm (kèm thông số bước giáo, chống)', en: 'Save a wedge scaffolding zone (with spacing and prop settings)', group: 'giaonem', groupVi: 'Giáo nêm', groupEn: 'Wedge', color: '#C876FF' },
  { cmd: 'NMKW_READ_ZONE', vi: 'Đọc lại thông tin Zone đã lưu', en: 'Read back saved zone information', group: 'giaonem', groupVi: 'Giáo nêm', groupEn: 'Wedge', color: '#C876FF' },
  { cmd: 'NMKW_BOM_ZONE', vi: 'Thống kê khối lượng (BOM) tổng hợp theo Zone', en: 'Aggregate bill of materials by zone', group: 'giaonem', groupVi: 'Giáo nêm', groupEn: 'Wedge', color: '#C876FF' },

  // ---- GIÁO H & BAO CHE ----
  { cmd: 'NMKGIAOH', vi: 'Mở tab Giáo H & Bao che (lệnh tắt: GHPALETTE)', en: 'Open H-Frame & Protection tab (alias: GHPALETTE)', group: 'giaoh', groupVi: 'Giáo H & Bao che', groupEn: 'H-Frame & Protection', color: '#14b8a6' },
  { cmd: 'GH', vi: 'Rải giáo khung H chống sàn (tự trừ dải dầm)', en: 'Lay out H-frame slab scaffolding (beam strips subtracted)', group: 'giaoh', groupVi: 'Giáo H & Bao che', groupEn: 'H-Frame & Protection', color: '#14b8a6' },
  { cmd: 'GHKATA', vi: 'Rải giáo khung H chống dầm KATA (GHDAM)', en: 'Lay out H-frame scaffolding under KATA beams (GHDAM)', group: 'giaoh', groupVi: 'Giáo H & Bao che', groupEn: 'H-Frame & Protection', color: '#14b8a6' },
  { cmd: 'GHTK', vi: 'Thống kê khối lượng giáo H', en: 'H-frame scaffolding quantity take-off', group: 'giaoh', groupVi: 'Giáo H & Bao che', groupEn: 'H-Frame & Protection', color: '#14b8a6' },
  { cmd: 'GH3D', vi: 'Xem 3D giáo H đầy đủ: khung, giằng, kích, xà gồ, ván, ty ren', en: 'Full H-frame 3D: frames, bracing, jacks, purlins, boards, tie rods', group: 'giaoh', groupVi: 'Giáo H & Bao che', groupEn: 'H-Frame & Protection', color: '#14b8a6' },
  { cmd: 'BAOCHE', vi: 'Bảng thông số bao che: cao tầng, dầm I, neo, lưới hứng rơi', en: 'Protection settings: floor height, I-beams, anchors, safety nets', group: 'giaoh', groupVi: 'Giáo H & Bao che', groupEn: 'H-Frame & Protection', color: '#14b8a6' },
  { cmd: 'GHBC', vi: 'Vẽ mặt bằng giáo bao che', en: 'Draw protection scaffolding plan', group: 'giaoh', groupVi: 'Giáo H & Bao che', groupEn: 'H-Frame & Protection', color: '#14b8a6' },
  { cmd: 'BAOCHEKL', vi: 'Chèn bảng khối lượng bao che vào CAD (BAOCHEKLX: xuất Excel)', en: 'Insert protection BOM into CAD (BAOCHEKLX: export Excel)', group: 'giaoh', groupVi: 'Giáo H & Bao che', groupEn: 'H-Frame & Protection', color: '#14b8a6' },
  { cmd: 'BAOCHEGOC', vi: 'Cụm góc bao che: 2 dầm C + 2 dầm B + bản mã + ống góc', en: 'Protection corner assembly: 2 C-beams + 2 B-beams + plates + corner tube', group: 'giaoh', groupVi: 'Giáo H & Bao che', groupEn: 'H-Frame & Protection', color: '#14b8a6' },

  // ---- CỐP PHA DẦM / CỘT VÁCH / MÓNG ----
  { cmd: 'NMKCP', vi: 'Mở tab Cốp pha dầm — thiết kế mặt cắt 1:25, xem 3D (NMKCPD: vẽ nhanh)', en: 'Open Beam Formwork tab — 1:25 section design, 3D view (NMKCPD: quick draw)', group: 'coppha', groupVi: 'Cốp pha', groupEn: 'Formwork', color: '#f59e0b' },
  { cmd: 'NMKCV', vi: 'Mở tab Cột / Vách — mặt bằng, mặt đứng, ty, gông, chống xiên, 3D', en: 'Open Column / Wall tab — plan, elevation, ties, walers, rakers, 3D', group: 'coppha', groupVi: 'Cốp pha', groupEn: 'Formwork', color: '#f59e0b' },
  { cmd: 'NMKMG', vi: 'Mở tab Cốp pha móng (NMKMONG) — đài móng, cọc, giằng móng', en: 'Open Pile-Cap Formwork tab (NMKMONG) — caps, piles, tie beams', group: 'coppha', groupVi: 'Cốp pha', groupEn: 'Formwork', color: '#f59e0b' },
  { cmd: 'NMKMONGMB', vi: 'Vẽ mặt bằng đài móng: ván, sườn, gông, ty, chống xung quanh', en: 'Draw pile-cap plan: boards, ribs, walers, ties, props around the cap', group: 'coppha', groupVi: 'Cốp pha', groupEn: 'Formwork', color: '#f59e0b' },
  { cmd: 'NMKMONGMC', vi: 'Vẽ mặt cắt đài móng (tự đánh tên MẶT CẮT A-A, B-B…)', en: 'Draw pile-cap sections (auto-labelled A-A, B-B…)', group: 'coppha', groupVi: 'Cốp pha', groupEn: 'Formwork', color: '#f59e0b' },
  { cmd: 'NMKMONGGIANG', vi: 'Vẽ giằng móng (pick 2 đầu tim giằng)', en: 'Draw tie beam formwork (pick the 2 centerline ends)', group: 'coppha', groupVi: 'Cốp pha', groupEn: 'Formwork', color: '#f59e0b' },
  { cmd: 'NMKMONG3DWEB', vi: 'Xem 3D Web đài / giằng móng kèm khối lượng', en: 'Open 3D Web view of caps / tie beams with bill of materials', group: 'coppha', groupVi: 'Cốp pha', groupEn: 'Formwork', color: '#f59e0b' },

  // ---- CỐP PHA NHÔM ----
  { cmd: 'NMKAL', vi: 'Mở tab Nhôm cột / vách — thiết kế trực quan, tấm nhôm, la, bracket', en: 'Open Aluminium Column / Wall tab — visual design, panels, walers, brackets', group: 'nhom', groupVi: 'Nhôm', groupEn: 'Aluminium', color: '#ec4899' },
  { cmd: 'NMKSD', vi: 'Mở tab Nhôm sàn / dầm — tấm sàn, SC/SI, dãy dầm, thành dầm, kicker', en: 'Open Aluminium Slab / Beam tab — panels, SC/SI, beam runs, sides, kickers', group: 'nhom', groupVi: 'Nhôm', groupEn: 'Aluminium', color: '#ec4899' },
  { cmd: 'NMKSD41', vi: 'Vẽ tấm sàn tự động — pick 3 điểm (góc, cạnh suy ra EB/MB)', en: 'Auto slab panels — pick 3 points (corner, edge, deduce EB/MB)', group: 'nhom', groupVi: 'Nhôm', groupEn: 'Aluminium', color: '#ec4899' },
  { cmd: 'NMKSDUSAN', vi: 'Chọn ô sàn kín → vẽ SC + góc SI + xếp tấm sàn', en: 'Pick a closed slab → draw SC + SI corner + lay out slab panels', group: 'nhom', groupVi: 'Nhôm', groupEn: 'Aluminium', color: '#ec4899' },
  { cmd: 'NMKSD43', vi: 'Vẽ dãy dầm — pick 3 điểm: bề rộng dầm, cuối dầm (SE, DE + PH)', en: 'Beam run — pick 3 points: beam width, beam end (SE, DE + PH)', group: 'nhom', groupVi: 'Nhôm', groupEn: 'Aluminium', color: '#ec4899' },
  { cmd: 'NMKSDUDAM', vi: 'Chọn dầm KATA → tự lấy trục & bề rộng → vẽ dãy dầm', en: 'Select KATA beams → auto axis and width → draw beam runs', group: 'nhom', groupVi: 'Nhôm', groupEn: 'Aluminium', color: '#ec4899' },
  { cmd: 'NMKSDTD', vi: 'Vẽ thành dầm 1 tuyến (pick tuyến) — NMKSDTD2: 2 thành đồng thời', en: 'Draw beam sides along a picked line — NMKSDTD2: both sides at once', group: 'nhom', groupVi: 'Nhôm', groupEn: 'Aluminium', color: '#ec4899' },
  { cmd: 'NMKSDTK', vi: 'Bảng thống kê nhôm (NMK_SD_BANG) — NMKSDAUTO: tự nhảy khi sửa tấm', en: 'Aluminium take-off table (NMK_SD_BANG) — NMKSDAUTO: auto-update on edits', group: 'nhom', groupVi: 'Nhôm', groupEn: 'Aluminium', color: '#ec4899' },

  // ---- PHỤ TRỢ ----
  { cmd: 'NMKPT', vi: 'Mở tab Phụ trợ (NMKPK) — 8 nhóm tiện ích chi tiết cấu tạo', en: 'Open Utilities tab (NMKPK) — 8 groups of detailing utilities', group: 'phutro', groupVi: 'Phụ trợ', groupEn: 'Utilities', color: '#10b981' },
  { cmd: 'NMKTY1', vi: 'Vẽ ty ren 1 đầu (NMKTY2: ty ren 2 đầu)', en: 'Draw single-ended tie rod (NMKTY2: double-ended tie rod)', group: 'phutro', groupVi: 'Phụ trợ', groupEn: 'Utilities', color: '#10b981' },
  { cmd: 'NMKTYV', vi: 'Vẽ ty kẹp thép V60×60×5 (chọn mặt trong V)', en: 'Draw V60×60×5 V-clamp tie (pick the inner face of the V)', group: 'phutro', groupVi: 'Phụ trợ', groupEn: 'Utilities', color: '#10b981' },
  { cmd: 'NMKTUYP', vi: 'Vẽ ống tuýp đứng 2 đầu từ thư viện KHOAISO', en: 'Draw vertical steel tube with both ends from the KHOAISO library', group: 'phutro', groupVi: 'Phụ trợ', groupEn: 'Utilities', color: '#10b981' },
  { cmd: 'NMKCUMXOAY', vi: 'Vẽ cùm khóa tuýp / cùm xoay (bấm mấp tuýp, click chốt)', en: 'Draw tube coupler / swivel coupler (snap to tube, click to place)', group: 'phutro', groupVi: 'Phụ trợ', groupEn: 'Utilities', color: '#10b981' },
  { cmd: 'NMKVANXG', vi: 'Vẽ ván (18/15/12 mm) + xà gồ 50×50 rời nhau', en: 'Draw boards (18/15/12 mm) + separate 50×50 purlins', group: 'phutro', groupVi: 'Phụ trợ', groupEn: 'Utilities', color: '#10b981' },
  { cmd: 'NMKXG50', vi: 'Vẽ thanh xà gồ 50×50 trên mặt cắt (NMKXG100: 50×100)', en: 'Draw a 50×50 purlin in section (NMKXG100: 50×100)', group: 'phutro', groupVi: 'Phụ trợ', groupEn: 'Utilities', color: '#10b981' },

  // ---- HỆ THỐNG & 3D ----
  { cmd: 'NMK', vi: 'Mở Palette NMKTOOL (lệnh tắt: NMKTOOL) — 11 tab chức năng', en: 'Open the NMKTOOL Palette (alias: NMKTOOL) — 11 feature tabs', group: 'hethong', groupVi: 'Hệ thống & 3D', groupEn: 'System & 3D', color: '#94a3b8' },
  { cmd: 'NMKLIC', vi: 'Mở tab Bản quyền — Mã máy HID, nhập key kích hoạt, kiểm tra cập nhật', en: 'Open License tab — Machine ID (HID), activation key, check for updates', group: 'hethong', groupVi: 'Hệ thống & 3D', groupEn: 'System & 3D', color: '#94a3b8' },
  { cmd: 'NMKWEB3DBOM', vi: 'Đồng bộ khối lượng 2D – 3D, chèn bảng BOM hoặc xuất Excel', en: 'Sync 2D – 3D quantities, insert BOM table or export to Excel', group: 'hethong', groupVi: 'Hệ thống & 3D', groupEn: 'System & 3D', color: '#94a3b8' },
  { cmd: 'NMKSCAF3DEXPORT', vi: 'Xuất mô hình 3D giàn giáo ra file DWG', en: 'Export the 3D scaffolding model into the DWG', group: 'hethong', groupVi: 'Hệ thống & 3D', groupEn: 'System & 3D', color: '#94a3b8' },
  { cmd: 'NMKSCAF3DISO', vi: 'Chuyển góc nhìn mô hình 3D về ISO', en: 'Switch the 3D model view to ISO', group: 'hethong', groupVi: 'Hệ thống & 3D', groupEn: 'System & 3D', color: '#94a3b8' },
  { cmd: 'NMKSCAF3DBOM', vi: 'Chèn bảng khối lượng của mô hình 3D vào CAD', en: 'Insert the 3D model bill of materials into CAD', group: 'hethong', groupVi: 'Hệ thống & 3D', groupEn: 'System & 3D', color: '#94a3b8' },
  { cmd: 'NMKSCAF3DXOA', vi: 'Xóa mô hình 3D đã xuất trong bản vẽ', en: 'Delete previously exported 3D models from the drawing', group: 'hethong', groupVi: 'Hệ thống & 3D', groupEn: 'System & 3D', color: '#94a3b8' }
];

// ============================================
// LANGUAGE SYSTEM
// ============================================
let currentLang = 'vi';

function switchLang(lang) {
  currentLang = lang;

  // Update buttons
  document.getElementById('langVi').classList.toggle('active', lang === 'vi');
  document.getElementById('langEn').classList.toggle('active', lang === 'en');

  // Update all translatable elements
  document.querySelectorAll('[data-vi][data-en]').forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text !== null) {
      el.textContent = text;
    }
  });

  // Update html lang
  document.documentElement.lang = lang;

  // Re-render commands table & modal description
  renderCommands(currentFilter);
  syncPlanDescription();
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
const siteHeader = document.getElementById('siteHeader');

window.addEventListener('scroll', () => {
  if (!siteHeader) return;
  if (window.scrollY > 50) {
    siteHeader.classList.add('scrolled');
  } else {
    siteHeader.classList.remove('scrolled');
  }
});

// ============================================
// MOBILE MENU
// ============================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ============================================
// PARTICLES ANIMATION (NMK cyan / violet)
// ============================================
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  const PARTICLE_COLORS = ['104, 214, 250', '200, 118, 255', '91, 140, 255'];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
      ctx.fill();
    }
  }

  // Create particles
  const particleCount = Math.min(80, Math.floor(canvas.width * canvas.height / 15000));
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          const opacity = (1 - distance / 150) * 0.15;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(104, 214, 250, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    connectParticles();
    requestAnimationFrame(animate);
  }

  animate();
}

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'));
    const suffix = counter.hasAttribute('data-suffix') ? counter.getAttribute('data-suffix') : '+';
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);

      counter.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

// ============================================
// COMMAND TABLE
// ============================================
let currentFilter = 'all';

function renderCommands(filter = 'all') {
  currentFilter = filter;
  const tbody = document.getElementById('commandsBody');
  if (!tbody) return;

  const filtered = filter === 'all'
    ? commandsData
    : commandsData.filter(c => c.group === filter);

  tbody.innerHTML = filtered.map(cmd => `
    <tr data-group="${cmd.group}">
      <td><span class="cmd-name">${cmd.cmd}</span></td>
      <td>${currentLang === 'vi' ? cmd.vi : cmd.en}</td>
      <td>
        <span class="cmd-group-badge" style="background: ${cmd.color}1f; color: ${cmd.color};">
          ${currentLang === 'vi' ? cmd.groupVi : cmd.groupEn}
        </span>
      </td>
    </tr>
  `).join('');
}

// Tab click handler
document.getElementById('commandTabs')?.addEventListener('click', (e) => {
  if (e.target.classList.contains('cmd-tab')) {
    document.querySelectorAll('.cmd-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    renderCommands(e.target.getAttribute('data-filter'));
  }
});

// ============================================
// FAQ ACCORDION
// ============================================
document.getElementById('faqList')?.addEventListener('click', (e) => {
  const question = e.target.closest('.faq-question');
  if (!question) return;

  const item = question.closest('.faq-item');

  // Close others
  document.querySelectorAll('.faq-item.active').forEach(other => {
    if (other !== item) other.classList.remove('active');
  });

  item.classList.toggle('active');
});

// ============================================
// SCROLL REVEAL
// ============================================
function initScrollReveal() {
  const selector = '.reveal, .reveal-left, .reveal-right, .stagger-children';
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll(selector).forEach(el => {
    observer.observe(el);
  });

  // Fallback khi nhảy anchor tức thời: hiện các khối đã đi qua
  let revealTick = false;
  window.addEventListener('scroll', () => {
    if (revealTick) return;
    revealTick = true;
    requestAnimationFrame(() => {
      revealTick = false;
      const limit = window.innerHeight - 40;
      document.querySelectorAll(selector + ':not(.visible)').forEach(el => {
        if (el.getBoundingClientRect().top < limit) el.classList.add('visible');
      });
    });
  }, { passive: true });
}

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const href = this.getAttribute('href');
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      const offset = 104;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

// ============================================
// ACTIVE NAV HIGHLIGHT
// ============================================
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollY >= top && scrollY < top + height) {
      document.querySelectorAll('.nav-links a').forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--brand-cyan)';
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

// ============================================
// CONTACT / ACTIVATION MODAL
// ============================================
let currentPlan = 'all';

// Giá và lệnh mở bảng của từng bộ công cụ, hiện trong cửa sổ báo giá
const PLANS = {
  all: {
    vi: 'NMKTOOL 400.000đ / năm hoặc 900.000đ vĩnh viễn\nNADTOOL 400.000đ vĩnh viễn\nVKHT TOOL 400.000đ vĩnh viễn',
    en: 'NMKTOOL 400,000đ / year or 900,000đ lifetime\nNADTOOL 400,000đ lifetime\nVKHT TOOL 400,000đ lifetime'
  },
  'nmk-year': { cmd: 'NMK', vi: 'NMKTOOL · 1 năm · 400.000đ', en: 'NMKTOOL · 1 year · 400,000đ' },
  'nmk-life': { cmd: 'NMK', vi: 'NMKTOOL · Vĩnh viễn · 900.000đ', en: 'NMKTOOL · Lifetime · 900,000đ' },
  nad: { cmd: 'NAD', vi: 'NADTOOL · Vĩnh viễn · 400.000đ', en: 'NADTOOL · Lifetime · 400,000đ' },
  vkht: { cmd: 'VKHT', vi: 'VKHT TOOL · Vĩnh viễn · 400.000đ', en: 'VKHT TOOL · Lifetime · 400,000đ' }
};

function setBilingual(el, vi, en) {
  if (!el) return;
  el.setAttribute('data-vi', vi);
  el.setAttribute('data-en', en);
  el.textContent = currentLang === 'vi' ? vi : en;
}

function syncPlanDescription() {
  const plan = PLANS[currentPlan] || PLANS.all;
  setBilingual(document.getElementById('regPlanDesc'), plan.vi, plan.en);
  setBilingual(
    document.getElementById('regStepOpen'),
    `Cài xong mở CAD, gõ ${plan.cmd || 'NMK, NAD hoặc VKHT'} rồi vào tab Bản quyền, sao chép Mã máy và gửi qua Zalo.`,
    `After installing, open CAD, type ${plan.cmd || 'NMK, NAD or VKHT'}, go to the License tab, copy your Machine ID and send it on Zalo.`
  );
}

function openRegModal(plan) {
  currentPlan = plan || 'all';
  syncPlanDescription();

  const overlay = document.getElementById('regModalOverlay');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeRegModal(event) {
  if (event && event.target !== event.currentTarget) return;
  const overlay = document.getElementById('regModalOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeRegModal();
});

// ============================================
// GITHUB LATEST RELEASE (version badge only)
// Trang web KHÔNG đăng link tải bộ cài — mọi liên hệ qua Zalo.
// ============================================
async function loadLatestRelease() {
  try {
    const res = await fetch(NMK_CONTACT.latestApi, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!res.ok) return;

    const data = await res.json();
    const tag = String(data.tag_name || '').trim().replace(/^v/i, '');
    if (!tag) return;

    // Update hero version badge
    const badge = document.getElementById('versionBadge');
    if (badge) {
      const viText = `Phiên bản ${tag} — Mới nhất`;
      const enText = `Version ${tag} — Latest`;
      badge.setAttribute('data-vi', viText);
      badge.setAttribute('data-en', enText);
      badge.textContent = currentLang === 'vi' ? viText : enText;
    }
  } catch (err) {
    // Offline hoặc bị giới hạn API: giữ nguyên phiên bản tĩnh trên trang
  }
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  renderCommands('all');
  initScrollReveal();
  animateCounters();
  loadLatestRelease();
});
