/* ============================================
   NVKTOOL - Landing Page Scripts
   ============================================ */

// ============================================
// CONTACT / LINKS
// ============================================
const NMK_CONTACT = {
  author: 'Nguyễn Việt Khoa',
  phone: '0393.879.333',
  zalo: 'https://zalo.me/0393879333',
  tiktok: 'https://www.tiktok.com/@GIAITRIVK',
  youtube: 'https://www.youtube.com/watch?v=FUtj0QrnhYE',
  repo: 'https://github.com/vietkhoa3030-byte/nmktool-release'
};

// ============================================
// COMMANDS DATA (lệnh thực tế; không ghi tool = NMKTOOL)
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
  { cmd: 'NMKSCAF3DXOA', vi: 'Xóa mô hình 3D đã xuất trong bản vẽ', en: 'Delete previously exported 3D models from the drawing', group: 'hethong', groupVi: 'Hệ thống & 3D', groupEn: 'System & 3D', color: '#94a3b8' },

  // ---- NADTOOL ----
  { cmd: 'NAD', vi: 'Bật / tắt bảng NADTOOL', en: 'Toggle the NADTOOL palette', tool: 'nad', group: 'nad-h', groupVi: 'Hệ thống', groupEn: 'System', color: '#64748b' },
  { cmd: 'VDD', vi: 'Mở bảng NADTOOL', en: 'Open the NADTOOL palette', tool: 'nad', group: 'nad-h', groupVi: 'Hệ thống', groupEn: 'System', color: '#64748b' },
  { cmd: 'VDDMB', vi: 'Quét vẽ mặt bằng các hố đào', en: 'Draw plans of the selected pits', tool: 'nad', group: 'nad-d', groupVi: 'Đào đất', groupEn: 'Excavation', color: '#b45309' },
  { cmd: 'VDDMC', vi: 'Mặt cắt hố đào qua 2 điểm', en: 'Pit section through 2 points', tool: 'nad', group: 'nad-d', groupVi: 'Đào đất', groupEn: 'Excavation', color: '#b45309' },
  { cmd: 'VDDPHOI', vi: 'Phối toàn bộ hố đào đã gán trong vùng quét', en: 'Merge all assigned pits in the picked area', tool: 'nad', group: 'nad-d', groupVi: 'Đào đất', groupEn: 'Excavation', color: '#b45309' },
  { cmd: 'VDDTS', vi: 'Xem lại thông số đã gán cho từng hố', en: 'Review the parameters assigned to each pit', tool: 'nad', group: 'nad-d', groupVi: 'Đào đất', groupEn: 'Excavation', color: '#b45309' },
  { cmd: 'VDDTUONGVAY', vi: 'Vẽ tường vây, xem trước theo chuột', en: 'Draw diaphragm walls with live preview', tool: 'nad', group: 'nad-d', groupVi: 'Đào đất', groupEn: 'Excavation', color: '#b45309' },
  { cmd: 'VDDLARSEN', vi: 'Vẽ cừ Larsen theo chuột hoặc theo tuyến có sẵn', en: 'Draw Larsen sheet piles freehand or along a line', tool: 'nad', group: 'nad-d', groupVi: 'Đào đất', groupEn: 'Excavation', color: '#b45309' },
  { cmd: 'VDDCULE', vi: 'Chèn một cây cừ lẻ vào giữa hai cây', en: 'Insert a single pile between two piles', tool: 'nad', group: 'nad-d', groupVi: 'Đào đất', groupEn: 'Excavation', color: '#b45309' },
  { cmd: 'VDDKL', vi: 'Khối lượng đào: bảng CAD hoặc Excel', en: 'Excavation quantities: CAD table or Excel', tool: 'nad', group: 'nad-d', groupVi: 'Đào đất', groupEn: 'Excavation', color: '#b45309' },
  { cmd: 'VDD3D', vi: 'Xem 3D hố đào, xuất file HTML', en: 'View the pit in 3D, export to HTML', tool: 'nad', group: 'nad-d', groupVi: 'Đào đất', groupEn: 'Excavation', color: '#b45309' },
  { cmd: 'VDDSH', vi: 'Mở tab Shoring', en: 'Open the Shoring tab', tool: 'nad', group: 'nad-s', groupVi: 'Shoring', groupEn: 'Shoring', color: '#227CF0' },
  { cmd: 'VDDSHDAM', vi: 'Dầm biên đơn (dầm đôi: VDDSHDAMDOI)', en: 'Single waler (double: VDDSHDAMDOI)', tool: 'nad', group: 'nad-s', groupVi: 'Shoring', groupEn: 'Shoring', color: '#227CF0' },
  { cmd: 'VDDSHCHONG', vi: 'Thanh chống ngang', en: 'Horizontal strut', tool: 'nad', group: 'nad-s', groupVi: 'Shoring', groupEn: 'Shoring', color: '#227CF0' },
  { cmd: 'VDDSHGOC', vi: 'Chống chéo góc', en: 'Corner brace', tool: 'nad', group: 'nad-s', groupVi: 'Shoring', groupEn: 'Shoring', color: '#227CF0' },
  { cmd: 'VDDSHCHEO', vi: 'Chống chéo qua 2 điểm', en: 'Diagonal brace through 2 points', tool: 'nad', group: 'nad-s', groupVi: 'Shoring', groupEn: 'Shoring', color: '#227CF0' },
  { cmd: 'VDDSHGIAO', vi: 'Thanh H giao, nhô thụt hai đầu', en: 'Crossing H member with end offsets', tool: 'nad', group: 'nad-s', groupVi: 'Shoring', groupEn: 'Shoring', color: '#227CF0' },
  { cmd: 'VDDSHTHANH', vi: 'Thanh H rời', en: 'Standalone H member', tool: 'nad', group: 'nad-s', groupVi: 'Shoring', groupEn: 'Shoring', color: '#227CF0' },
  { cmd: 'VDDSHDAUBO', vi: 'Đầu bò 45° rời (đầu bò ABC: VDDSHABC)', en: 'Standalone 45° end piece (ABC type: VDDSHABC)', tool: 'nad', group: 'nad-s', groupVi: 'Shoring', groupEn: 'Shoring', color: '#227CF0' },
  { cmd: 'VDDSHKICH', vi: 'Kích thủy lực, tự tách thanh chống', en: 'Hydraulic jack, splits the strut automatically', tool: 'nad', group: 'nad-s', groupVi: 'Shoring', groupEn: 'Shoring', color: '#227CF0' },
  { cmd: 'VDDSHKP', vi: 'Kingpost', en: 'Kingpost', tool: 'nad', group: 'nad-s', groupVi: 'Shoring', groupEn: 'Shoring', color: '#227CF0' },
  { cmd: 'VDDSHCHAN', vi: 'Chặn góc 500×400', en: 'Corner stop 500×400', tool: 'nad', group: 'nad-s', groupVi: 'Shoring', groupEn: 'Shoring', color: '#227CF0' },
  { cmd: 'VDDSHNHAN', vi: 'Cập nhật nhãn và hatch', en: 'Refresh labels and hatches', tool: 'nad', group: 'nad-s', groupVi: 'Shoring', groupEn: 'Shoring', color: '#227CF0' },

  // ---- VKHT TOOL ----
  { cmd: 'VKHT', vi: 'Mở bảng Tường xây', en: 'Open the Masonry palette', tool: 'vkht', group: 'vkht-h', groupVi: 'Hệ thống', groupEn: 'System', color: '#64748b' },
  { cmd: 'VBU', vi: 'Mở bảng Tiện ích', en: 'Open the Utilities palette', tool: 'vkht', group: 'vkht-h', groupVi: 'Hệ thống', groupEn: 'System', color: '#64748b' },
  { cmd: 'VBTUONG', vi: 'Vẽ tường theo chuột hoặc theo line, polyline có sẵn', en: 'Draw walls freehand or from lines and polylines', tool: 'vkht', group: 'vkht-t', groupVi: 'Tường & cửa', groupEn: 'Walls & openings', color: '#7C52E6' },
  { cmd: 'VBCHUYENTUONG', vi: 'Chuyển nét có sẵn thành tường', en: 'Convert existing lines to walls', tool: 'vkht', group: 'vkht-t', groupVi: 'Tường & cửa', groupEn: 'Walls & openings', color: '#7C52E6' },
  { cmd: 'VBTHUHOI', vi: 'Tường thu hồi', en: 'Gable wall', tool: 'vkht', group: 'vkht-t', groupVi: 'Tường & cửa', groupEn: 'Walls & openings', color: '#7C52E6' },
  { cmd: 'VBTUONGSUA', vi: 'Sửa chiều dày, chiều cao, cao độ chân, mã tường', en: 'Edit wall thickness, height, base level and code', tool: 'vkht', group: 'vkht-t', groupVi: 'Tường & cửa', groupEn: 'Walls & openings', color: '#7C52E6' },
  { cmd: 'VBTRAT', vi: 'Vẽ hoặc bỏ lớp trát hai mặt tường', en: 'Add or remove plaster on both faces', tool: 'vkht', group: 'vkht-t', groupVi: 'Tường & cửa', groupEn: 'Walls & openings', color: '#7C52E6' },
  { cmd: 'VBCUA', vi: 'Đặt cửa đi, cửa sổ, tự cắt lỗ tường', en: 'Place doors and windows, openings cut automatically', tool: 'vkht', group: 'vkht-t', groupVi: 'Tường & cửa', groupEn: 'Walls & openings', color: '#7C52E6' },
  { cmd: 'VBCUASUA', vi: 'Đổi loại, kích thước, hướng mở cửa', en: 'Change opening type, size and swing', tool: 'vkht', group: 'vkht-t', groupVi: 'Tường & cửa', groupEn: 'Walls & openings', color: '#7C52E6' },
  { cmd: 'VBBOTRU', vi: 'Bổ trụ tại điểm hoặc tự bố trí theo khoảng cách', en: 'Piers at a point or spaced automatically', tool: 'vkht', group: 'vkht-c', groupVi: 'Bổ trụ, lanh tô, giằng', groupEn: 'Piers, lintels, ties', color: '#227CF0' },
  { cmd: 'VBLANHTO', vi: 'Lanh tô trên cửa', en: 'Lintels over openings', tool: 'vkht', group: 'vkht-c', groupVi: 'Bổ trụ, lanh tô, giằng', groupEn: 'Piers, lintels, ties', color: '#227CF0' },
  { cmd: 'VBGIANG', vi: 'Giằng tường', en: 'Wall tie beams', tool: 'vkht', group: 'vkht-c', groupVi: 'Bổ trụ, lanh tô, giằng', groupEn: 'Piers, lintels, ties', color: '#227CF0' },
  { cmd: 'VBTKTRU', vi: 'Thiết kế thép bổ trụ, vẽ mặt đứng, mặt cắt', en: 'Pier rebar design with elevation and section', tool: 'vkht', group: 'vkht-c', groupVi: 'Bổ trụ, lanh tô, giằng', groupEn: 'Piers, lintels, ties', color: '#227CF0' },
  { cmd: 'VBTKLANHTO', vi: 'Thiết kế thép lanh tô, ô văng', en: 'Lintel and canopy rebar design', tool: 'vkht', group: 'vkht-c', groupVi: 'Bổ trụ, lanh tô, giằng', groupEn: 'Piers, lintels, ties', color: '#227CF0' },
  { cmd: 'VBTKGIANG', vi: 'Thiết kế thép giằng tường', en: 'Tie beam rebar design', tool: 'vkht', group: 'vkht-c', groupVi: 'Bổ trụ, lanh tô, giằng', groupEn: 'Piers, lintels, ties', color: '#227CF0' },
  { cmd: 'VBTAG', vi: 'Ghi nhãn tường, cửa, bổ trụ, lanh tô, giằng', en: 'Tag walls, openings, piers, lintels and tie beams', tool: 'vkht', group: 'vkht-b', groupVi: 'Bản vẽ', groupEn: 'Drawing', color: '#0e8f8a' },
  { cmd: 'VBDIMTUONG', vi: 'Ghi kích thước tường, tự động cả mặt bằng', en: 'Dimension walls, whole plan at once', tool: 'vkht', group: 'vkht-b', groupVi: 'Bản vẽ', groupEn: 'Drawing', color: '#0e8f8a' },
  { cmd: 'VBDIMCT', vi: 'Ghi kích thước riêng bổ trụ, giằng, chân cơ', en: 'Dimension piers, tie beams and wall bases', tool: 'vkht', group: 'vkht-b', groupVi: 'Bản vẽ', groupEn: 'Drawing', color: '#0e8f8a' },
  { cmd: 'VBMATCAT', vi: 'Mặt cắt đứng qua tường', en: 'Vertical wall section', tool: 'vkht', group: 'vkht-b', groupVi: 'Bản vẽ', groupEn: 'Drawing', color: '#0e8f8a' },
  { cmd: 'VBMATDUNG', vi: 'Mặt đứng tường', en: 'Wall elevation', tool: 'vkht', group: 'vkht-b', groupVi: 'Bản vẽ', groupEn: 'Drawing', color: '#0e8f8a' },
  { cmd: 'VB3D', vi: 'Dựng khối 3D từ mặt bằng', en: 'Build 3D solids from the plan', tool: 'vkht', group: 'vkht-k', groupVi: 'Khối lượng & 3D', groupEn: 'Quantities & 3D', color: '#b45309' },
  { cmd: 'VBGHEPTANG', vi: 'Ghép nhiều tầng thành một mô hình 3D', en: 'Stack floors into one 3D model', tool: 'vkht', group: 'vkht-k', groupVi: 'Khối lượng & 3D', groupEn: 'Quantities & 3D', color: '#b45309' },
  { cmd: 'VBTHONGKE', vi: 'Thống kê cửa, bổ trụ, lanh tô, giằng', en: 'Schedule of openings, piers, lintels and tie beams', tool: 'vkht', group: 'vkht-k', groupVi: 'Khối lượng & 3D', groupEn: 'Quantities & 3D', color: '#b45309' },
  { cmd: 'VBKLTUONG', vi: 'Khối lượng xây trát, Excel có công thức', en: 'Masonry and plaster quantities, Excel with formulas', tool: 'vkht', group: 'vkht-k', groupVi: 'Khối lượng & 3D', groupEn: 'Quantities & 3D', color: '#b45309' },
  { cmd: 'VBKIEMTRA', vi: 'Rà lại dữ liệu tường, cửa, bổ trụ cả bản vẽ', en: 'Check wall, opening and pier data in the drawing', tool: 'vkht', group: 'vkht-h', groupVi: 'Hệ thống', groupEn: 'System', color: '#64748b' }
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

  // Re-render commands table, modal description & visit counter formatting
  renderCommands(currentFilter);
  syncPlanDescription();
  renderVisitStats();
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
// COMMAND TABLE
// ============================================
let currentFilter = 'nmk';

function renderCommands(filter = 'nmk') {
  currentFilter = filter;
  const tbody = document.getElementById('commandsBody');
  if (!tbody) return;

  const filtered = commandsData.filter(c => (c.tool || 'nmk') === filter);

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

// Chọn bộ công cụ trong bảng lệnh
function showCommands(tool) {
  document.querySelectorAll('.cmd-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === tool));
  renderCommands(tool);
  document.querySelector('.commands-table-wrapper').scrollTop = 0;
}

document.getElementById('commandTabs')?.addEventListener('click', (e) => {
  const tab = e.target.closest('.cmd-tab');
  if (tab) showCommands(tab.dataset.filter);
});

document.querySelectorAll('[data-show-tool]').forEach(link => {
  link.addEventListener('click', () => showCommands(link.dataset.showTool));
});

const calmMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Chọn bộ công cụ ở đầu trang. Tự đổi lần lượt cho tới khi người xem bấm hoặc xoay hình
function initToolSwitch() {
  const chips = [...document.querySelectorAll('.tool-chip')];
  const box = document.getElementById('toolChips');
  const card = box?.closest('.hero-card');
  if (!card) return;

  const pick = chip => {
    chips.forEach(c => {
      c.classList.toggle('active', c === chip);
      c.setAttribute('aria-selected', String(c === chip));
      c.tabIndex = c === chip ? 0 : -1;
    });
    document.querySelectorAll('.tool-panel').forEach(p => p.classList.toggle('active', p.dataset.tool === chip.dataset.tool));
    document.dispatchEvent(new CustomEvent('nvk:tool', { detail: chip.dataset.tool }));
  };
  const stop = () => box.classList.remove('auto');

  chips.forEach((chip, i) => {
    chip.addEventListener('click', () => { stop(); pick(chip); });
    chip.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      stop();
      const next = chips[(i + step + chips.length) % chips.length];
      pick(next);
      next.focus();
    });
  });

  document.addEventListener('nvk:used', stop);
  if (calmMotion) return;
  // Vạch chạy trên nút là đồng hồ: hết vạch thì sang tool kế tiếp
  box.classList.add('auto');
  box.addEventListener('animationend', e => {
    if (e.animationName !== 'chip-run') return;
    const at = chips.findIndex(c => c.classList.contains('active'));
    pick(chips[(at + 1) % chips.length]);
  });
  const hold = { mouse: false, focus: false, away: false };
  const sync = () => box.classList.toggle('hold', hold.mouse || hold.focus || hold.away);
  card.addEventListener('pointerenter', e => { hold.mouse = e.pointerType === 'mouse'; sync(); });
  card.addEventListener('pointerleave', () => { hold.mouse = false; sync(); });
  card.addEventListener('focusin', e => { hold.focus = e.target.matches(':focus-visible'); sync(); });
  card.addEventListener('focusout', () => { hold.focus = false; sync(); });
  new IntersectionObserver(es => { hold.away = !es[es.length - 1].isIntersecting; sync(); }, { threshold: 0.3 }).observe(card);
}

// ============================================
// CLIP THAO TÁC: chỉ tải và chạy khi hiện trên màn hình
// ============================================
function initClips() {
  const auto = !calmMotion && !navigator.connection?.saveData;
  const play = v => { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); };
  document.querySelectorAll('.clip').forEach(clip => {
    const video = clip.querySelector('video');
    let chosen = false;
    const mark = () => clip.classList.toggle('paused', video.paused);
    video.addEventListener('play', mark);
    video.addEventListener('pause', mark);
    mark();
    clip.querySelector('.clip-play').addEventListener('click', () => {
      chosen = !video.paused;
      if (video.paused) play(video); else video.pause();
    });
    new IntersectionObserver(es => {
      const on = es[es.length - 1].isIntersecting;
      if (!on) video.pause();
      else if (auto && !chosen) play(video);
    }, { threshold: 0.35 }).observe(video);
  });
}

// ============================================
// SỐ CHẠY: giá và số lệnh, chạy một lần khi cuộn tới
// ============================================
function initCounters() {
  document.querySelectorAll('.cmd-tab').forEach(tab => {
    const n = commandsData.filter(c => (c.tool || 'nmk') === tab.dataset.filter).length;
    const b = document.createElement('span');
    b.className = 'tab-count';
    b.textContent = n;
    tab.appendChild(b);
  });
  if (calmMotion) return;

  const run = el => {
    const text = el.textContent;
    const end = Number(text.replace(/\D/g, ''));
    const from = 10 ** (String(end).length - 1);
    const tail = text.replace(/^[\d.]+/, '');
    const t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / 1100);
      if (k === 1) { el.textContent = text; return; }
      const v = from + (end - from) * (1 - (1 - k) ** 3);
      const round = end >= 1000 ? Math.round(v / 1000) * 1000 : Math.round(v);
      el.textContent = String(round).replace(/\B(?=(\d{3})+$)/g, '.') + tail;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    run(e.target);
  }), { threshold: 0.7 });
  document.querySelectorAll('.product-price strong, .combo-price strong, .tab-count').forEach(el => io.observe(el));
}

// ============================================
// THẺ NGHIÊNG THEO CHUỘT
// ============================================
function initTilt() {
  if (calmMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('.product-card, .combo-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', `${((x - 0.5) * 5).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${((0.5 - y) * 4).toFixed(2)}deg`);
      card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    });
    card.addEventListener('pointerleave', () => ['--rx', '--ry'].forEach(k => card.style.removeProperty(k)));
  });
}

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
    vi: 'NMKTOOL 400.000đ / năm hoặc 900.000đ vĩnh viễn\nNADTOOL 400.000đ vĩnh viễn\nVKHT TOOL 400.000đ vĩnh viễn\nCombo 3 bộ vĩnh viễn 1.400.000đ',
    en: 'NMKTOOL 400.000đ / year or 900.000đ lifetime\nNADTOOL 400.000đ lifetime\nVKHT TOOL 400.000đ lifetime\nAll 3 toolkits, lifetime 1.400.000đ'
  },
  combo: { vi: 'Combo 3 bộ vĩnh viễn · 1.400.000đ\nNMKTOOL + NADTOOL + VKHT TOOL', en: 'All 3 toolkits, lifetime · 1.400.000đ\nNMKTOOL + NADTOOL + VKHT TOOL' },
  nmk: { cmd: 'NMK', vi: 'NMKTOOL · 400.000đ / 1 năm hoặc 900.000đ vĩnh viễn', en: 'NMKTOOL · 400.000đ / year or 900.000đ lifetime' },
  nad: { cmd: 'NAD', vi: 'NADTOOL · Vĩnh viễn · 400.000đ', en: 'NADTOOL · Lifetime · 400.000đ' },
  vkht: { cmd: 'VKHT', vi: 'VKHT TOOL · Vĩnh viễn · 400.000đ', en: 'VKHT TOOL · Lifetime · 400.000đ' }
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
// SITE VISIT COUNTER (Vercount API)
// ============================================
let visitStats = null;

function formatVisitNumber(n) {
  const num = Number(n);
  if (!Number.isFinite(num) || num < 0) return '—';
  return num.toLocaleString(currentLang === 'vi' ? 'vi-VN' : 'en-US');
}

function renderVisitStats() {
  if (!visitStats) return;
  const box = document.getElementById('visitCounter');
  const viewsEl = document.getElementById('visitViews');
  const usersEl = document.getElementById('visitUsers');
  if (!box || !viewsEl || !usersEl) return;

  viewsEl.textContent = formatVisitNumber(visitStats.pv);
  usersEl.textContent = formatVisitNumber(visitStats.uv);
  box.hidden = false;
}

async function initVisitCounter() {
  const box = document.getElementById('visitCounter');
  if (!box) return;

  const CACHE_KEY = 'nvk_visit_stats_v1';
  const UV_KEY = 'nvk_visit_uv_v1';
  const CANONICAL_URL = 'https://nvktool.io.vn/';

  // Show cached stats immediately while refreshing
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (cached && Number.isFinite(cached.pv) && cached.pv > 0) {
      visitStats = cached;
      renderVisitStats();
    }
  } catch (_) {}

  // Skip incrementing production counter when previewing locally
  const isLocal = !/^https?:$/.test(location.protocol)
    || /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i.test(location.hostname);
  if (isLocal) {
    if (!visitStats) {
      visitStats = { pv: 0, uv: 0 };
      renderVisitStats();
    }
    return;
  }

  let isNewUv = true;
  try {
    const hasStorage = localStorage.getItem(UV_KEY) === '1';
    const hasCookie = document.cookie.split('; ').some(c => c.startsWith(`${UV_KEY}=1`));
    isNewUv = !(hasStorage || hasCookie);
  } catch (_) {}

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);

  try {
    const res = await fetch('https://events.vercount.one/api/v2/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: CANONICAL_URL, isNewUv }),
      signal: controller.signal
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const json = await res.json();
    const data = json && json.data ? json.data : json;
    const pv = Number(data && (data.site_pv ?? data.page_pv));
    const rawUv = Number(data && data.site_uv);

    if (Number.isFinite(pv) && pv > 0) {
      const uv = Number.isFinite(rawUv) && rawUv > 0 ? rawUv : 1;
      visitStats = { pv, uv };
      renderVisitStats();

      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(visitStats));
        if (isNewUv) {
          localStorage.setItem(UV_KEY, '1');
          document.cookie = `${UV_KEY}=1; path=/; max-age=31536000; samesite=lax`;
        }
      } catch (_) {}
    }
  } catch (_) {
    clearTimeout(timer);
  }
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  renderCommands();
  initScrollReveal();
  initToolSwitch();
  initClips();
  initCounters();
  initTilt();
  initVisitCounter();
});
