import Link from "next/link";
import { ArrowLeft, ShieldCheck, FileText, AlertTriangle } from "lucide-react";

export default function TermsAndSafetyPage() {
  return (
    <main className="min-h-screen w-full bg-background py-12 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-muted hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>กลับหน้าแรก</span>
        </Link>

        <div className="space-y-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-primary/10 border border-primary/30 rounded-full px-6 py-3 mb-6">
              <ShieldCheck className="w-6 h-6 text-primary" />
              <span className="text-primary font-semibold">
                เงื่อนไขการใช้งาน และ ความปลอดภัย
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-foreground mb-4">
              Axon Mini Backend v1
            </h1>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Open Source Project - เงื่อนไขการใช้งาน, ลิขสิทธิ์ และ ความปลอดภัย
            </p>
          </div>

          {/* Section 1: Terms of Use */}
          <section className="bg-surface/80 border border-border rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">เงื่อนไขการใช้งาน</h2>
            </div>
            <div className="space-y-4 text-muted">
              <p>
                <strong>1. การยอมรับเงื่อนไข</strong>
                <br />
                การเข้าถึงและใช้งาน Axon Mini Backend v1 ถือว่าคุณยอมรับและเห็นด้วยกับเงื่อนไขการใช้งานทั้งหมดในหน้านี้
              </p>
              <p>
                <strong>2. การใช้งาน</strong>
                <br />
                คุณสามารถใช้งานโปรเจกต์นี้เพื่อการศึกษา, พัฒนาเว็บไซต์ และการปรับแต่งตามความต้องการได้ฟรี
              </p>
              <p>
                <strong>3. การปรับแต่ง</strong>
                <br />
                คุณสามารถ fork, clone และแก้ไขโค้ดได้ตามความต้องการ แต่ขอให้คงลิขสิทธิ์และแหล่งที่มาด้วย
              </p>
            </div>
          </section>

          {/* Section 2: License */}
          <section className="bg-surface/80 border border-border rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-6 h-6 text-secondary" />
              <h2 className="text-2xl font-bold text-foreground">ลิขสิทธิ์ (License)</h2>
            </div>
            <div className="space-y-4 text-muted">
              <p>
                <strong>Open Source</strong>
                <br />
                Axon Mini Backend v1 เป็นโปรเจกต์ Open Source คุณสามารถใช้งาน แก้ไข และแจกจ่ายได้ตามเงื่อนไขของ License ที่ระบุใน repository
              </p>
              <div className="bg-background border border-border rounded-lg p-4 font-mono text-sm">
                © {new Date().getFullYear()} Microtronic Thailand. All Rights Reserved.
              </div>
            </div>
          </section>

          {/* Section 3: Safety */}
          <section className="bg-surface/80 border border-border rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="w-6 h-6 text-green-500" />
              <h2 className="text-2xl font-bold text-foreground">ข้อกำหนดเรื่องความปลอดภัย</h2>
            </div>
            <div className="space-y-4 text-muted">
              <p>
                <strong>1. ความปลอดภัยของข้อมูล</strong>
                <br />
                คุณรับผิดชอบในการจัดการค่าคอนฟิก (เช่น API keys, database credentials) ให้ปลอดภัยห้ามแชร์ข้อมูลสำคัญให้คนอื่น
              </p>
              <p>
                <strong>2. การใช้งานในสภาพแวดล้อม Production</strong>
                <br />
                ขอแนะนำให้ตรวจสอบและทดสอบ security config ให้ดีก่อนนำไปใช้งานจริง
              </p>
            </div>
          </section>

          {/* Section 4: Disclaimer */}
          <section className="bg-surface/80 border border-border rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-bold text-foreground">การปฏิเสทความรับผิดชอบ</h2>
            </div>
            <div className="space-y-4 text-muted">
              <p>
                Axon Mini Backend v1 จัดทำขึ้นเพื่อการศึกษาและพัฒนา
                ทีมงานไม่รับผิดชอบต่อความเสียหายใดๆ ที่อาจเกิดขึ้นจากการใช้งานโปรเจกต์นี้
              </p>
            </div>
          </section>

          {/* Back Button */}
          <div className="pt-8 text-center">
            <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-background font-semibold hover:bg-primary/90 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              กลับหน้าแรก
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
