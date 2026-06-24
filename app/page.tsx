export default function Home() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand">
          <div className="brand-mark">BTEC</div>
          <div>
            <p className="brand-title">รับซ่อมอุปกรณ์ไอทีออนไลน์</p>
            <p className="brand-subtitle">บริการซ่อมคอม มือถือ และเครือข่าย พร้อมรับ-ส่งถึงบ้าน</p>
          </div>
        </div>

        <a className="button button-primary" href="#contact">
          แจ้งซ่อมตอนนี้
        </a>
      </header>

      <main className="page-content">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">รับประกันความไว</span>
            <h1>ส่งงานซ่อมอุปกรณ์ไอทีด้วยระบบออนไลน์ ง่ายเร็ว ไว้ใจได้</h1>
            <p className="hero-text">
              แจ้งซ่อมได้ทันทีผ่านเว็บหรือมือถือ ทีมช่างผู้เชี่ยวชาญตรวจสอบ คำนวณราคา และจัดส่งถึงที่ พร้อมบริการพิเศษสำหรับลูกค้าองค์กรและบ้านพักอาศัย
            </p>
            <div className="hero-actions">
              <a className="button button-secondary" href="#services">
                ดูบริการของเรา
              </a>
              <a className="button button-primary" href="#contact">
                เริ่มแจ้งซ่อม
              </a>
            </div>
          </div>

          <aside className="hero-card">
            <div className="hero-card-header">
              <p>บริการครบวงจร</p>
              <strong>แจ้งซ่อมง่าย ได้ราคาชัดเจน</strong>
            </div>
            <ul className="service-list">
              <li>ซ่อมคอมพิวเตอร์ PC และโน้ตบุ๊ก</li>
              <li>ซ่อมมือถือ iOS / Android</li>
              <li>ตรวจสอบระบบเครือข่ายและ Wi-Fi</li>
              <li>ดูแล Server และอุปกรณ์สำนักงาน</li>
            </ul>
          </aside>
        </section>

        <section className="feature-grid" id="services">
          <article className="feature-card">
            <h2>ติดตามงานออนไลน์</h2>
            <p>ดูสถานะงานซ่อมแบบเรียลไทม์ผ่านระบบ พร้อมแจ้งเตือนเมื่อมีการอัปเดต</p>
          </article>
          <article className="feature-card">
            <h2>บริการรับ-ส่ง</h2>
            <p>จัดส่งพนักงานไปรับอุปกรณ์และส่งคืนให้ถึงบ้านหรือที่ทำงาน</p>
          </article>
          <article className="feature-card">
            <h2>ช่างมืออาชีพ</h2>
            <p>ทีมช่างผ่านการรับรอง พร้อมซ่อมทั้งฮาร์ดแวร์และซอฟต์แวร์</p>
          </article>
          <article className="feature-card">
            <h2>ตรวจเช็คฟรี</h2>
            <p>ประเมินปัญหาเบื้องต้นและคำนวณค่าใช้จ่ายก่อนเริ่มงาน</p>
          </article>
        </section>

        <section className="workflow">
          <div className="section-heading">
            <p className="eyebrow">วิธีการใช้งาน</p>
            <h2>4 ขั้นตอนในการรับบริการซ่อม</h2>
          </div>
          <div className="workflow-steps">
            <div className="step-card">
              <span>1</span>
              <h3>แจ้งปัญหา</h3>
              <p>เลือกอุปกรณ์และอธิบายปัญหาในแบบฟอร์มออนไลน์</p>
            </div>
            <div className="step-card">
              <span>2</span>
              <h3>ประเมินราคาฟรี</h3>
              <p>ช่างติดต่อกลับเพื่อแจ้งราคาและเวลาทำงาน</p>
            </div>
            <div className="step-card">
              <span>3</span>
              <h3>เริ่มซ่อม</h3>
              <p>ทีมงานดำเนินการซ่อมตามข้อตกลง พร้อมรายงานสถานะ</p>
            </div>
            <div className="step-card">
              <span>4</span>
              <h3>รับเครื่องคืน</h3>
              <p>ส่งคืนอุปกรณ์ถึงหน้าบ้าน พร้อมรับประกันหลังการซ่อม</p>
            </div>
          </div>
        </section>

        <section className="profile-card">
          <div className="profile-meta">
            <p className="eyebrow">ผู้พัฒนาเว็บ</p>
            <h2>น.ส. กมลภัทร บุปผาชาติ</h2>
            <p className="profile-role">ระดับ ปวส.1 | นักพัฒนาที่ซ่อมได้ทุกอย่าง</p>
          </div>
          <div className="profile-details">
            <p>มีความเชี่ยวชาญด้านการทำอาหาร พร้อมประสบการณ์พัฒนาเว็บโดยใช้ Next.js และ JavaScript ในการสร้างระบบบริการรับซ่อมออนไลน์</p>
            <div className="profile-tags">
              <span>Next.js</span>
              <span>JavaScript</span>
              <span>Technology</span>
              <span>Programming</span>
              <span>ทำอาหาร</span>
              <span>ซ่อมได้ทุกอย่าง</span>
            </div>
          </div>
        </section>

        <section className="cta-panel" id="contact">
          <div className="cta-copy">
            <p>พร้อมให้บริการซ่อมออนไลน์แล้ววันนี้</p>
            <h2>ติดต่อทีมช่างง่าย ๆ ผ่านมือถือหรือเว็บ</h2>
          </div>
          <div className="cta-actions">
            <a className="button button-primary" href="mailto:support@btec-service.example">
              ส่งคำขอซ่อม
            </a>
            <a className="button button-outline" href="tel:020000000">
              โทร 02-000-0000
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>Line: @btec-support • ครอบคลุมงานซ่อมคอมพิวเตอร์ โน้ตบุ๊ก มือถือ และระบบเครือข่าย</p>
      </footer>
    </div>
  );
}
