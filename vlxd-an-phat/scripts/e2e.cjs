/**
 * Kiểm thử E2E (Playwright) – chạy khi máy chủ đang chạy:
 *   BASE=http://localhost:3000 ADMIN_PASSWORD=... node scripts/e2e.cjs
 */
const { chromium, devices } = require("playwright");
const fs = require("fs");
const path = require("path");
const BASE = process.env.BASE || "http://localhost:3000";
const PW = process.env.ADMIN_PASSWORD || "";
const SHOTS = path.join(__dirname, "..", "docs", "screenshots");
const results = [];
const ok = (name, pass, info = "") => { results.push({ name, pass, info }); console.log(`${pass ? "PASS" : "FAIL"}  ${name}${info ? "  – " + info : ""}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch();
  const consoleErrors = [];
  const watch = (page) => {
    page.on("console", (m) => m.type() === "error" && !/status of 4(04|22|29)/.test(m.text()) && consoleErrors.push(`${page.url()} :: ${m.text()}`));
    page.on("pageerror", (e) => consoleErrors.push(`${page.url()} :: ${e.message}`));
  };

  // ---------- Desktop ----------
  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await desk.newPage(); watch(page);
  page.on("response", async (r) => { if (r.url().includes("/api/") && r.status() >= 400) console.log("   [api]", r.status(), (await r.text()).slice(0, 200)); });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  ok("Trang chủ tải được", (await page.title()).includes("AN PHÁT"));
  ok("Hero hiển thị thông điệp", await page.getByRole("heading", { level: 1 }).innerText().then((t) => t.includes("VỮNG BỀN")));
  ok("Có 8 danh mục", (await page.locator("#danh-muc a[href*='danh-muc=']").count()) === 8);
  await page.screenshot({ path: `${SHOTS}/desktop-home.png`, fullPage: true });

  // CTA
  await page.getByRole("link", { name: "KHÁM PHÁ SẢN PHẨM" }).click();
  await page.waitForURL("**/san-pham");
  ok("CTA Khám phá sản phẩm → /san-pham", page.url().endsWith("/san-pham"));
  await page.goto(BASE + "/");
  await page.getByRole("link", { name: /NHẬN BÁO GIÁ NGAY/ }).click();
  await page.waitForURL("**/bao-gia");
  ok("CTA Nhận báo giá → /bao-gia", page.url().endsWith("/bao-gia"));

  // Tìm kiếm không dấu
  await page.goto(BASE + "/");
  await page.fill("#search-desktop", "thep d10");
  await page.press("#search-desktop", "Enter");
  await page.waitForURL("**/san-pham?q=*");
  const first = await page.locator("article h3").first().innerText();
  ok("Tìm kiếm không dấu 'thep d10'", /D10/.test(first), first);
  await page.goto(BASE + "/san-pham?q=khongtontai123");
  ok("Tìm kiếm không có kết quả hiển thị trạng thái rỗng", await page.getByText("Chưa tìm thấy sản phẩm phù hợp").isVisible());

  // Lọc danh mục + sắp xếp
  await page.goto(BASE + "/san-pham?danh-muc=xi-mang&sx=name-desc");
  const names = await page.locator("article h3").allInnerTexts();
  ok("Lọc danh mục xi măng", names.length === 3 && names.every((n) => /xi măng|vữa/i.test(n)), names.join(" | "));
  ok("Sắp xếp Z→A", names.join() === [...names].sort((a, b) => b.localeCompare(a, "vi")).join());
  await page.screenshot({ path: `${SHOTS}/desktop-products.png`, fullPage: false });

  // Chi tiết sản phẩm → báo giá & giỏ
  await page.goto(BASE + "/san-pham/st-d10-cb300");
  ok("Trang chi tiết có giá 'Liên hệ báo giá'", await page.getByText("Liên hệ báo giá").first().isVisible());
  await page.getByRole("button", { name: "Yêu cầu báo giá", exact: true }).click();
  await page.getByRole("button", { name: "Thêm vào giỏ", exact: true }).click();
  await page.screenshot({ path: `${SHOTS}/desktop-product-detail.png` });
  await page.goto(BASE + "/san-pham/xm-pcb40-50");
  await page.getByRole("button", { name: "Yêu cầu báo giá", exact: true }).click();
  await page.getByRole("button", { name: "Thêm vào giỏ", exact: true }).click();
  await sleep(300);
  const badges = await page.locator("header a[href='/gio-hang'] span").innerText().catch(() => "");
  ok("Huy hiệu giỏ hàng cập nhật", badges.trim() === "2", badges);

  // ---------- Báo giá ----------
  await page.goto(BASE + "/bao-gia", { waitUntil: "networkidle" });
  ok("Danh sách báo giá có 2 dòng từ trang SP", (await page.locator("#items-section li").count()) === 2);
  // thêm vật tư tự do
  await page.getByRole("button", { name: "Vật tư khác" }).click();
  await page.locator("#items-section li").last().locator("input").first().fill("Lưới thép hàn Ø4 a200");
  // gửi khi chưa điền → báo lỗi
  await sleep(3200);
  await page.getByRole("button", { name: "Gửi yêu cầu báo giá" }).click();
  await page.waitForSelector("text=Vui lòng nhập họ tên");
  ok("Form báo giá báo lỗi khi thiếu dữ liệu (server)", await page.getByText("Số điện thoại không hợp lệ").isVisible());
  ok("Không hiển thị thành công khi lỗi", !(await page.getByTestId("request-code").count()));
  await page.screenshot({ path: `${SHOTS}/desktop-quote-errors.png`, fullPage: true });
  await page.selectOption("#d-province", "Hà Nội");
  await page.fill("#d-address", "Số 12 ngõ 34 Láng Hạ, Đống Đa");
  await page.fill("#c-name", "Nguyễn Văn Kiểm Thử");
  await page.fill("#c-phone", "0912 345 678");
  await page.selectOption("#c-type", "nha-thau");
  await page.fill("#q-note", "Giao 2 đợt, xe 5 tấn");
  const csv = path.join(require("os").tmpdir(), "khoi-luong.csv");
  fs.writeFileSync(csv, "vat tu,so luong\nthep D10,100\n");
  await page.setInputFiles("#q-file", csv);
  await page.getByRole("button", { name: "Gửi yêu cầu báo giá" }).click();
  await page.getByTestId("request-code").waitFor({ timeout: 10000 });
  const qcode = (await page.getByTestId("request-code").innerText()).trim();
  ok("Gửi báo giá thành công & có mã", /^BG-\d{6}-[A-Z0-9]{4}$/.test(qcode), qcode);
  await page.screenshot({ path: `${SHOTS}/desktop-quote-success.png` });
  const qfile = path.join(process.env.DATA_DIR || path.join(__dirname, "..", "data"), "quotes.json");
  const saved = fs.existsSync(qfile) && JSON.parse(fs.readFileSync(qfile, "utf8")).find((r) => r.code === qcode);
  ok("Báo giá đã lưu thật vào kho dữ liệu", !!saved && saved.items.length === 3 && !!saved.attachment, saved ? `${saved.items.length} dòng, tệp ${saved.attachment?.originalName}` : "không thấy");
  ok("SĐT được chuẩn hóa", saved && saved.contact.phone === "0912345678");

  // Tra cứu
  await page.getByRole("link", { name: "Tra cứu trạng thái" }).click();
  await page.fill("#l-phone", "0912345678");
  await page.getByRole("button", { name: "Tra cứu" }).click();
  await page.getByText("Đã tiếp nhận – chờ xử lý").first().waitFor();
  ok("Tra cứu đúng mã + SĐT", true);
  await page.fill("#l-phone", "0987000000");
  await page.getByRole("button", { name: "Tra cứu" }).click();
  await page.getByText("Không tìm thấy yêu cầu").waitFor();
  ok("Tra cứu sai SĐT bị từ chối", true);

  // ---------- Đặt hàng ----------
  await page.goto(BASE + "/gio-hang", { waitUntil: "networkidle" });
  await page.getByText("Tạm tính").first().waitFor();
  ok("Giỏ có 2 sản phẩm", (await page.locator("main ul > li").count()) === 2);
  ok("Cảnh báo sản phẩm chưa có giá", await page.getByText(/chưa có giá/).isVisible());
  await page.screenshot({ path: `${SHOTS}/desktop-cart.png` });
  await page.getByRole("link", { name: /Thông tin giao hàng/ }).click();
  await page.waitForURL("**/dat-hang");
  await page.getByRole("button", { name: /Tiếp tục – Xác nhận/ }).click();
  ok("Đặt hàng: kiểm tra dữ liệu phía client", await page.getByText("Vui lòng nhập họ tên").isVisible());
  await page.fill("#c-name", "Trần Thị Đặt Hàng");
  await page.fill("#c-phone", "+84 987 654 321");
  await page.selectOption("#c-type", "ca-nhan");
  await page.selectOption("#d-province", "TP. Hồ Chí Minh");
  await page.fill("#d-address", "88 Nguyễn Huệ, Sài Gòn");
  await page.getByRole("button", { name: /Tiếp tục – Xác nhận/ }).click();
  await page.getByText("Kiểm tra thông tin").waitFor();
  await page.getByRole("button", { name: /Gửi yêu cầu/ }).click();
  ok("Bắt buộc tích xác nhận điều khoản", await page.getByText("Vui lòng xác nhận điều khoản").isVisible());
  await page.check("#agree");
  await sleep(3200); // chống bot: form phải mở ≥ 3 giây
  await page.screenshot({ path: `${SHOTS}/desktop-checkout-review.png` });
  await page.getByRole("button", { name: /Gửi yêu cầu/ }).click();
  await page.getByTestId("request-code").waitFor({ timeout: 10000 });
  const ocode = (await page.getByTestId("request-code").innerText()).trim();
  ok("Đặt hàng thành công & có mã", /^DH-/.test(ocode), ocode);
  ok("Đơn có hàng chưa giá → chờ báo giá", await page.getByText(/chờ báo giá/).first().isVisible());
  const ofile = path.join(path.dirname(qfile), "orders.json");
  const osaved = JSON.parse(fs.readFileSync(ofile, "utf8")).find((r) => r.code === ocode);
  ok("Đơn đã lưu, trạng thái cho-bao-gia", osaved && osaved.status === "cho-bao-gia");
  await page.goto(BASE + "/gio-hang");
  ok("Giỏ được làm trống sau khi đặt", await page.getByText("Giỏ hàng đang trống").waitFor({ timeout: 5000 }).then(() => true, () => false));

  // ---------- Quản trị ----------
  if (PW) {
    await page.goto(BASE + "/quan-tri");
    await page.fill("#pw", "sai-mat-khau");
    await page.getByRole("button", { name: "Đăng nhập" }).click();
    await page.getByText("Mật khẩu không đúng.").waitFor();
    ok("Quản trị: từ chối sai mật khẩu", true);
    await page.fill("#pw", PW);
    await page.getByRole("button", { name: "Đăng nhập" }).click();
    await page.getByText("Quản trị yêu cầu").waitFor();
    ok("Quản trị: thấy yêu cầu vừa tạo", await page.getByText(qcode).isVisible() && await page.getByText(ocode).isVisible());
    await page.getByText(qcode).click();
    await page.selectOption(`#st-${qcode}`, "dang-xu-ly");
    await page.locator(`form:has(#st-${qcode}) button`).click();
    await sleep(800);
    const after = JSON.parse(fs.readFileSync(qfile, "utf8")).find((r) => r.code === qcode);
    ok("Quản trị: cập nhật trạng thái", after.status === "dang-xu-ly");
    await page.screenshot({ path: `${SHOTS}/desktop-admin.png` });
  }
  await desk.close();

  // ---------- Mobile & tablet ----------
  const pages = ["/", "/san-pham", "/san-pham/gol-por-60x60", "/bao-gia", "/gio-hang", "/dat-hang", "/tra-cuu", "/gioi-thieu", "/du-an", "/lien-he", "/chinh-sach"];
  for (const [label, ctxOpts] of [["mobile", devices["iPhone 13"]], ["tablet", devices["iPad (gen 7)"]]]) {
    const ctx = await browser.newContext(ctxOpts);
    const p = await ctx.newPage(); watch(p);
    let overflow = [];
    if (label === "mobile") { await p.goto(BASE + "/san-pham/st-d10-cb300"); await p.getByRole("button", { name: "Yêu cầu báo giá", exact: true }).click(); await p.getByRole("button", { name: "Thêm vào giỏ", exact: true }).click(); }
    for (const u of pages) {
      await p.goto(BASE + u, { waitUntil: "networkidle" });
      const o = await p.evaluate(() => {
        // phần tử vượt mép phải màn hình (bỏ qua phần nằm trong vùng cuộn ngang có chủ đích)
        const W = window.innerWidth; let worst = document.documentElement.scrollWidth - W;
        for (const el of document.querySelectorAll("main *")) {
          let a = el.parentElement, scroller = false;
          while (a) { const ov = getComputedStyle(a).overflowX; if (ov === "auto" || ov === "scroll" || ov === "hidden") { scroller = true; break; } a = a.parentElement; }
          if (scroller) continue;
          const r = el.getBoundingClientRect();
          if (r.width && r.right - W > worst) worst = Math.round(r.right - W);
        }
        return worst;
      });
      if (o > 1) overflow.push(`${u}(+${o}px)`);
    }
    ok(`${label}: không tràn ngang ở ${pages.length} trang`, overflow.length === 0, overflow.join(", "));
    await p.goto(BASE + "/", { waitUntil: "networkidle" });
    await p.screenshot({ path: `${SHOTS}/${label}-home.png`, fullPage: true });
    if (label === "mobile") {
      // menu mobile
      await p.getByRole("button", { name: "Mở menu" }).click();
      ok("mobile: mở menu", await p.getByRole("dialog", { name: "Menu" }).isVisible());
      await p.screenshot({ path: `${SHOTS}/mobile-menu.png` });
      await p.getByRole("dialog").getByRole("link", { name: "Sắt thép" }).click();
      await p.waitForURL("**danh-muc=sat-thep");
      ok("mobile: menu → danh mục", true);
      ok("mobile: thanh hành động đáy hiển thị", await p.getByRole("link", { name: "Nhận báo giá" }).last().isVisible());
      // tap targets
      const small = await p.evaluate(() => [...document.querySelectorAll("main button, main a")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 40 && getComputedStyle(e).display !== "inline"; }).map((e) => (e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 30)));
      ok("mobile: nút/link khối có chiều cao ≥ 40px", small.length === 0, small.slice(0, 5).join(" | "));
      await p.screenshot({ path: `${SHOTS}/mobile-products.png`, fullPage: false });
      await p.goto(BASE + "/san-pham/st-d10-cb300");
      await p.getByRole("button", { name: "Yêu cầu báo giá", exact: true }).click();
      await p.goto(BASE + "/bao-gia", { waitUntil: "networkidle" });
      await p.screenshot({ path: `${SHOTS}/mobile-quote.png`, fullPage: true });
    }
    await ctx.close();
  }

  ok("Không có lỗi console/JS", consoleErrors.length === 0, consoleErrors.slice(0, 5).join("\n"));
  await browser.close();
  const failed = results.filter((r) => !r.pass).length;
  fs.writeFileSync(path.join(__dirname, "..", "docs", "e2e-result.json"), JSON.stringify({ at: new Date().toISOString(), base: BASE, passed: results.length - failed, failed, results }, null, 2));
  console.log(`\n${results.length - failed}/${results.length} PASS`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
