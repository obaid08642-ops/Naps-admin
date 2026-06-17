import { useState, useEffect } from "react";

// ============================================================
// DESIGN TOKENS — نبض بلس
// ============================================================
const T = {
  bg:"#07080d", surface:"#0c0d14", surface2:"#10121c",
  border:"#1a1c2e", borderBright:"#252840",
  text:"#e8eaf6", textMuted:"#5c6080", textDim:"#2e3050",
  accent:"#00b8e6", green:"#00e676", red:"#ff1744",
  orange:"#ff6d00", purple:"#7c4dff", gold:"#ffd600",
  pink:"#f50057", teal:"#00bfa5", cyan:"#00e5ff",
};

const ROLES = {
  SUPER_ADMIN:{ label:"Super Admin", color:T.red,    icon:"👑" },
  OPERATIONS: { label:"Operations",  color:T.orange, icon:"⚙️" },
  FINANCE:    { label:"Finance",     color:T.green,  icon:"💰" },
  SUPPORT:    { label:"Support",     color:T.purple, icon:"🎧" },
  CONTENT:    { label:"Content",     color:T.gold,   icon:"✏️" },
};

// ============================================================
// NAV — 58 صفحة
// ============================================================
const NAV = [
  { id:"dashboard",          icon:"⚡", label:"Control Center",          group:"MAIN" },
  { id:"live",               icon:"🔴", label:"Live Operations",          group:"MAIN", badge:12 },
  { id:"broadcast",          icon:"📡", label:"Broadcast Monitor",        group:"MAIN", badge:2 },
  { id:"map-heatmap",        icon:"🗺️", label:"Map & Heatmap",           group:"MAIN" },
  { id:"emergency-live",     icon:"🚨", label:"Emergency Control",        group:"MAIN", badge:2 },
  { id:"kill-switches",      icon:"🔌", label:"Kill Switches",            group:"MAIN" },
  { id:"analytics",          icon:"📈", label:"Analytics & Reports",      group:"MAIN" },
  { id:"custom-reports",     icon:"📋", label:"Custom Reports",           group:"MAIN" },
  { id:"alert-rules",        icon:"🔔", label:"Alert Rules Engine",       group:"MAIN" },
  { id:"providers",          icon:"🏥", label:"Providers",                group:"PROVIDERS" },
  { id:"provider-approval",  icon:"✅", label:"Provider Approval",        group:"PROVIDERS", badge:4 },
  { id:"doctors",            icon:"👨‍⚕️",label:"Doctors",                 group:"PROVIDERS" },
  { id:"sub-accounts",       icon:"🏢", label:"Sub-Accounts",             group:"PROVIDERS" },
  { id:"contracts",          icon:"📄", label:"Contracts",                group:"PROVIDERS" },
  { id:"provider-docs",      icon:"🗂️", label:"Documents & KYC",         group:"PROVIDERS" },
  { id:"sla-monitor",        icon:"📊", label:"SLA Monitor",              group:"PROVIDERS" },
  { id:"shifts",             icon:"🗓️", label:"Shifts & Schedules",      group:"PROVIDERS" },
  { id:"scorecard",          icon:"🏆", label:"Provider Scorecard",       group:"PROVIDERS" },
  { id:"compliance",         icon:"⚠️", label:"License Compliance",       group:"PROVIDERS" },
  { id:"transport",          icon:"🚗", label:"Transport & Couriers",     group:"PROVIDERS" },
  { id:"patients",           icon:"👥", label:"Patients",                 group:"USERS" },
  { id:"family-cards",       icon:"👨‍👩‍👧",label:"Family Cards",          group:"USERS" },
  { id:"wallet-tx",          icon:"💳", label:"Wallet & Transactions",    group:"USERS" },
  { id:"blacklist",          icon:"🚫", label:"Blacklist",                group:"USERS" },
  { id:"fraud",              icon:"🕵️", label:"Fraud Detection",         group:"USERS" },
  { id:"admins",             icon:"🔐", label:"Admins & Roles",           group:"USERS" },
  { id:"orders",             icon:"📦", label:"Orders",                   group:"OPERATIONS" },
  { id:"broadcast-orders",   icon:"📡", label:"Broadcast Orders",         group:"OPERATIONS" },
  { id:"appointments",       icon:"📅", label:"Appointments",             group:"OPERATIONS" },
  { id:"waitlist",           icon:"⏳", label:"Waitlist",                 group:"OPERATIONS" },
  { id:"referrals",          icon:"🔄", label:"Referrals",                group:"OPERATIONS" },
  { id:"emergency-orders",   icon:"🚨", label:"Emergency Orders",         group:"OPERATIONS" },
  { id:"chat",               icon:"💬", label:"Chat Control",             group:"OPERATIONS" },
  { id:"pharmacy-orders",    icon:"💊", label:"Pharmacy Orders",          group:"OPERATIONS" },
  { id:"b2b-supply",         icon:"🏭", label:"B2B Supply Requests",      group:"OPERATIONS" },
  { id:"lab-results",        icon:"🔬", label:"Lab Results Monitor",      group:"OPERATIONS" },
  { id:"complaints",         icon:"⚖️", label:"Complaints & Disputes",    group:"OPERATIONS" },
  { id:"task-manager",       icon:"✔️", label:"Task Manager",            group:"OPERATIONS" },
  { id:"specialties",        icon:"🩺", label:"Specialties & Degrees",    group:"MASTER DATA" },
  { id:"services",           icon:"⚕️", label:"Services Catalog",         group:"MASTER DATA" },
  { id:"medicines",          icon:"💉", label:"Medicines DB",             group:"MASTER DATA" },
  { id:"market-shortage",    icon:"⚠️", label:"Market Shortage",          group:"MASTER DATA" },
  { id:"labtests",           icon:"🧪", label:"Lab Tests DB",             group:"MASTER DATA" },
  { id:"imaging",            icon:"📡", label:"Imaging Services",         group:"MASTER DATA" },
  { id:"nursing-services",   icon:"💉", label:"Nursing Services",         group:"MASTER DATA" },
  { id:"bulk-upload",        icon:"📤", label:"Bulk Upload",              group:"MASTER DATA" },
  { id:"insurance",          icon:"🛡️", label:"Insurance",               group:"FINANCIAL" },
  { id:"insurance-claims",   icon:"📋", label:"Insurance Claims",         group:"FINANCIAL" },
  { id:"financial",          icon:"💰", label:"Financial Control",        group:"FINANCIAL" },
  { id:"commissions",        icon:"📊", label:"Commissions",              group:"FINANCIAL" },
  { id:"refunds",            icon:"↩️", label:"Refunds",                 group:"FINANCIAL" },
  { id:"coupons",            icon:"🎟️", label:"Coupons & Offers",        group:"FINANCIAL" },
  { id:"loyalty-points",     icon:"✨", label:"Loyalty Points (نبضات)",   group:"FINANCIAL" },
  { id:"delivery-rules",     icon:"🚚", label:"Free Delivery Rules",      group:"FINANCIAL" },
  { id:"promotions",         icon:"🎁", label:"Promotions & Discounts",   group:"FINANCIAL" },
  { id:"notifications-mgr",  icon:"📱", label:"Notifications Manager",    group:"CONTENT" },
  { id:"auto-notifications",  icon:"🤖", label:"Auto-Notifications",       group:"CONTENT" },
  { id:"cms",                icon:"✏️", label:"CMS & Content",            group:"CONTENT" },
  { id:"banners",            icon:"🖼️", label:"Banners & Ads",           group:"CONTENT" },
  { id:"reviews",            icon:"⭐", label:"Reviews & Ratings",        group:"CONTENT" },
  { id:"theme-builder",      icon:"🎨", label:"Theme Builder",            group:"SYSTEM" },
  { id:"system-config",      icon:"⚙️", label:"System Config",            group:"SYSTEM" },
  { id:"broadcast-config",   icon:"📡", label:"Broadcast Config",         group:"SYSTEM" },
  { id:"permissions",        icon:"🔑", label:"Permissions",              group:"SYSTEM" },
  { id:"audit-logs",         icon:"📋", label:"Audit Logs",               group:"SYSTEM" },
  { id:"workflow",           icon:"🤖", label:"Workflow Automation",      group:"SYSTEM" },
  { id:"ai-config",          icon:"🧠", label:"AI & API Config",          group:"SYSTEM" },
];

// ============================================================
// MOCK DATA — نبض بلس الحقيقي
// ============================================================
const MOCK = {
  providers:[
    { id:"P001", name:"مستشفى الرحمة التخصصي", type:"Hospital", status:"active", rating:4.8, orders:1240, revenue:184200, area:"الرياض - حي الياسمين", services:["Emergency","Clinic","Lab","Imaging"], available:true, commission:12, sla:98, contract_end:"2026-01-01", iban:"SA12345678901234567890", cr:"1234567890", scfhs:null, sub_accounts:8, insurance:["بوبا","ميدغلف","التعاونية"], has_courier:false },
    { id:"P002", name:"د. سارة العمري", type:"Doctor", status:"pending", rating:4.6, orders:0, revenue:0, area:"جدة - حي الحمراء", services:["Clinic","Online","Home"], available:false, commission:10, sla:0, contract_end:null, iban:"SA98765432109876543210", cr:null, scfhs:"SCFHS-2024-1234", sub_accounts:0, insurance:["بوبا"], has_courier:false },
    { id:"P003", name:"مختبر الدقة الطبي", type:"Lab", status:"active", rating:4.7, orders:920, revenue:67800, area:"الدمام - حي الشاطئ", services:["Lab","Home Lab"], available:true, commission:8, sla:96, contract_end:"2026-03-01", iban:"SA11122233344455566677", cr:"9876543210", scfhs:null, sub_accounts:3, insurance:["التعاونية","ملاذ"], has_courier:false },
    { id:"P004", name:"صيدلية النهدي - فرع الياسمين", type:"Pharmacy", status:"active", rating:4.5, orders:2100, revenue:98400, area:"الرياض - حي الياسمين", services:["Pharmacy","Delivery"], available:true, commission:5, sla:92, contract_end:"2026-06-01", iban:"SA55566677788899900011", cr:"1122334455", scfhs:null, sub_accounts:0, insurance:[], has_courier:true },
    { id:"P005", name:"مركز النبض للتمريض المنزلي", type:"Nursing", status:"active", rating:4.9, orders:340, revenue:42000, area:"الرياض", services:["Nursing","Home Care"], available:true, commission:15, sla:99, contract_end:"2026-09-01", iban:"SA33344455566677788899", cr:"5566778899", scfhs:"SCFHS-NUR-5678", sub_accounts:12, insurance:["بوبا","ميدغلف"], has_courier:false },
    { id:"P006", name:"مركز الأشعة التشخيصي", type:"Imaging", status:"suspended", rating:3.8, orders:180, revenue:28000, area:"جدة - حي النزهة", services:["Imaging"], available:false, commission:10, sla:71, contract_end:"2025-08-01", iban:"SA77788899900011122233", cr:"6677889900", scfhs:null, sub_accounts:0, insurance:["التعاونية"], has_courier:false },
  ],
  patients:[
    { id:"U001", name:"أحمد محمد الزهراني", phone:"+966501234567", status:"active", orders:24, wallet:450, joined:"2024-01-15", insurance:"بوبا", policy:"BP-123456", city:"الرياض", flags:[], family_linked:2 },
    { id:"U002", name:"سارة عبدالله العتيبي", phone:"+966509876543", status:"active", orders:8, wallet:120, joined:"2024-03-22", insurance:"ميدنت", policy:"MD-789012", city:"جدة", flags:[], family_linked:0 },
    { id:"U003", name:"محمد سعد القحطاني", phone:"+966512345678", status:"blocked", orders:3, wallet:0, joined:"2024-05-10", insurance:null, policy:null, city:"الدمام", flags:["suspicious","multiple_accounts"], family_linked:0 },
    { id:"U004", name:"فاطمة علي الدوسري", phone:"+966523456789", status:"active", orders:41, wallet:890, joined:"2023-11-08", insurance:"تكافل", policy:"TK-345678", city:"الرياض", flags:[], family_linked:1 },
    { id:"U005", name:"خالد عمر المطيري", phone:"+966534567890", status:"active", orders:12, wallet:230, joined:"2024-02-20", insurance:"بوبا", policy:"BP-901234", city:"مكة", flags:["fraud_suspected"], family_linked:0 },
  ],
  orders:[
    { id:"ORD-8821", patient:"أحمد الزهراني", provider:"مختبر الدقة", type:"Lab", subtype:"سحب منزلي", status:"in_progress", amount:320, time:"10:24", assigned:"فني سامي", priority:"normal", broadcast_radius:4 },
    { id:"ORD-8820", patient:"سارة العتيبي", provider:null, type:"Doctor", subtype:"كشف منزلي", status:"broadcasting", amount:180, time:"10:18", assigned:null, priority:"urgent", broadcast_radius:4 },
    { id:"ORD-8819", patient:"فاطمة الدوسري", provider:"صيدلية النهدي", type:"Pharmacy", subtype:"توصيل أدوية", status:"pending_payment", amount:95, time:"10:05", assigned:"مندوب خالد", priority:"normal", broadcast_radius:4 },
    { id:"ORD-8818", patient:"خالد المطيري", provider:"مركز النبض", type:"Nursing", subtype:"غيار جرح", status:"completed", amount:450, time:"09:45", assigned:"ممرضة نورا", priority:"normal", broadcast_radius:4 },
    { id:"ORD-8817", patient:"أحمد الزهراني", provider:null, type:"Pharmacy", subtype:"روشتة OCR", status:"pending_approval", amount:0, time:"09:30", assigned:null, priority:"normal", broadcast_radius:6, ocr_items:[{name:"بنادول",qty:2,found:true,rx:false},{name:"أموكسيسيلين 500mg",qty:1,found:true,rx:true},{name:"كريم إيفاكلار",qty:1,found:false,rx:false}] },
  ],
  pending_approvals:[
    { id:"PA001", name:"مركز الطب التخصصي المتكامل", type:"Hospital", submitted:"2025-05-26", docs:{cr:"✅",scfhs:null,iban:"✅",license:"✅",photos:"✅"}, services:["Emergency","Clinic","Lab","Imaging"], score:87, commission_proposed:12, iban_verified:true, city:"الرياض", contact:"+966501111111" },
    { id:"PA002", name:"د. عبدالله محمد الغامدي", type:"Doctor", submitted:"2025-05-27", docs:{cr:null,scfhs:"✅",iban:"✅",license:"✅",photos:"✅"}, services:["Clinic","Online"], score:92, commission_proposed:10, iban_verified:true, specialty:"باطنية", degree:"استشاري", city:"جدة", contact:"+966502222222" },
    { id:"PA003", name:"صيدلية الحياة - فرع الروضة", type:"Pharmacy", submitted:"2025-05-27", docs:{cr:"✅",scfhs:null,iban:"⚠️",license:"✅",photos:"✅"}, services:["Pharmacy","Delivery"], score:74, commission_proposed:5, iban_verified:false, city:"الرياض", contact:"+966503333333" },
    { id:"PA004", name:"مركز رؤية للأشعة التشخيصية", type:"Imaging", submitted:"2025-05-28", docs:{cr:"✅",scfhs:"✅",iban:"✅",license:"✅",photos:"⚠️"}, services:["Imaging"], score:81, commission_proposed:10, iban_verified:true, city:"الدمام", contact:"+966504444444" },
  ],
  medicines:[
    { id:"M001", name_ar:"باراسيتامول", generic:"Paracetamol", brand:"بنادول", category:"مسكن", rx:false, price_ref:15, alternatives:["M002"], status:"active", active_ingredient:"Paracetamol 500mg", shortage:false },
    { id:"M002", name_ar:"أدول", generic:"Paracetamol", brand:"أدول", category:"مسكن", rx:false, price_ref:18, alternatives:["M001"], status:"active", active_ingredient:"Paracetamol 500mg", shortage:false },
    { id:"M003", name_ar:"أموكسيسيلين", generic:"Amoxicillin", brand:"أموكسيل", category:"مضاد حيوي", rx:true, price_ref:45, alternatives:["M004"], status:"active", active_ingredient:"Amoxicillin 500mg", shortage:false },
    { id:"M004", name_ar:"أوجمنتين", generic:"Amoxicillin/Clavulanate", brand:"أوجمنتين", category:"مضاد حيوي", rx:true, price_ref:85, alternatives:["M003"], status:"active", active_ingredient:"Amoxicillin 875mg", shortage:false },
    { id:"M005", name_ar:"فنتولين", generic:"Salbutamol", brand:"فنتولين", category:"تنفسية", rx:true, price_ref:38, alternatives:[], status:"active", active_ingredient:"Salbutamol 100mcg", shortage:true, shortage_reporter:"صيدلية النهدي" },
  ],
  lab_tests:[
    { id:"L001", name:"CBC - صورة دم كاملة", category:"دم", fasting:false, fasting_hours:0, price_ref:80, turnaround:"2 ساعة", home_available:true, preparation:"لا يتطلب تحضيراً", normal_range:[{param:"WBC",min:4,max:11,unit:"×10³/μL"},{param:"HGB",min:12,max:17,unit:"g/dL"},{param:"PLT",min:150,max:400,unit:"×10³/μL"}] },
    { id:"L002", name:"HbA1c - سكر تراكمي", category:"سكري", fasting:false, fasting_hours:0, price_ref:120, turnaround:"4 ساعات", home_available:true, preparation:"لا يشترط الصيام", normal_range:[{param:"HbA1c",min:0,max:5.7,unit:"%"}] },
    { id:"L003", name:"Lipid Profile - دهون الدم", category:"قلب", fasting:true, fasting_hours:12, price_ref:150, turnaround:"3 ساعات", home_available:true, preparation:"صيام كامل 12 ساعة عن الأكل والشرب عدا الماء", normal_range:[{param:"Total Cholesterol",min:0,max:200,unit:"mg/dL"},{param:"LDL",min:0,max:100,unit:"mg/dL"}] },
    { id:"L004", name:"Vitamin D - فيتامين د", category:"فيتامينات", fasting:false, fasting_hours:0, price_ref:180, turnaround:"6 ساعات", home_available:true, preparation:"يفضل الصيام لساعتين", normal_range:[{param:"Vitamin D",min:30,max:100,unit:"ng/mL"}] },
    { id:"L005", name:"TSH - الغدة الدرقية", category:"هرمونات", fasting:false, fasting_hours:0, price_ref:140, turnaround:"4 ساعات", home_available:false, preparation:"أبلغ طبيبك عن أدوية الغدة", normal_range:[{param:"TSH",min:0.4,max:4.0,unit:"mIU/L"}] },
  ],
  specialties:[
    { id:"SP001", name_ar:"طب الأسرة والمجتمع", name_en:"Family Medicine", icon:"🏠", scfhs_code:"FM", degree_required:"أخصائي", providers:124, active:true },
    { id:"SP002", name_ar:"طب باطني", name_en:"Internal Medicine", icon:"🫀", scfhs_code:"IM", degree_required:"استشاري", providers:89, active:true },
    { id:"SP003", name_ar:"طب أطفال", name_en:"Pediatrics", icon:"👶", scfhs_code:"PED", degree_required:"أخصائي", providers:67, active:true },
    { id:"SP004", name_ar:"جلدية وتجميل", name_en:"Dermatology", icon:"🧴", scfhs_code:"DERM", degree_required:"أخصائي", providers:45, active:true },
    { id:"SP005", name_ar:"نساء وولادة", name_en:"OB/GYN", icon:"🤱", scfhs_code:"OBG", degree_required:"استشاري", providers:38, active:true },
    { id:"SP006", name_ar:"عظام وكسور", name_en:"Orthopedics", icon:"🦴", scfhs_code:"ORTH", degree_required:"أخصائي", providers:31, active:false },
  ],
  broadcast_live:[
    { id:"BC001", order_id:"ORD-8820", type:"Doctor", patient:"سارة العتيبي", area:"جدة - حي الحمراء", radius:4, started:"10:15", elapsed:"8 دقائق", providers_notified:12, accepted:0, status:"expanding", next_expand:"10:18" },
    { id:"BC002", order_id:"ORD-8817", type:"Pharmacy", patient:"أحمد الزهراني", area:"الرياض - الياسمين", radius:4, started:"09:30", elapsed:"5 دقائق", providers_notified:8, accepted:0, status:"active", next_expand:"09:33" },
  ],
  emergency_live:[
    { id:"EM001", patient:"محمد العمري", location:"الرياض - حي الصحافة", type:"قلبية", started:"10:20", hospitals_notified:5, accepted_by:"مستشفى الرحمة التخصصي", eta:"7 دقائق", status:"dispatched", ambulance_id:"AMB-004" },
    { id:"EM002", patient:"نورا الشهراني", location:"جدة - حي الحمراء", type:"إصابة", started:"10:28", hospitals_notified:3, accepted_by:null, eta:null, status:"searching", ambulance_id:null },
  ],
  b2b_requests:[
    { id:"B2B001", pharmacy:"صيدلية النهدي - الياسمين", items:[{name:"بنادول اكسترا 500mg",qty:50,unit:"كرتون"},{name:"فنتولين بخاخ",qty:30,unit:"علبة"}], total_items:2, status:"pending", submitted:"2025-05-28T08:00:00", input_method:"voice", notes:"طلب صوتي — تم تحليله بالـ AI" },
    { id:"B2B002", pharmacy:"صيدلية الحياة", items:[{name:"أموكسيسيلين 500mg",qty:100,unit:"علبة"},{name:"أوميبرازول 20mg",qty:60,unit:"علبة"},{name:"ميتفورمين 1000mg",qty:40,unit:"علبة"}], total_items:3, status:"confirmed", submitted:"2025-05-27T14:00:00", input_method:"ocr", notes:"OCR قرأ 3 أصناف من شيت النواقص" },
  ],
  market_shortage:[
    { id:"SH001", medicine_name:"فنتولين بخاخ 100mcg", reporter:"صيدلية النهدي", reported_at:"2025-05-28T09:00:00", confirmed:false, alternatives:["سالبوتامول بخاخ","فنتودل"], warning_shown:false },
    { id:"SH002", medicine_name:"أنسولين نوفوميكس", reporter:"صيدلية الحياة", reported_at:"2025-05-27T11:00:00", confirmed:true, alternatives:["ميكستار","هيومالوج ميكس"], warning_shown:true },
  ],
  insurance_claims:[
    { id:"CLM001", patient:"أحمد الزهراني", provider:"مختبر الدقة", service:"CBC + Lipid Profile", insurance_co:"بوبا", policy:"BP-123456", category:"فئة A", total_amount:230, insurance_covers:207, patient_copay:23, copay_percent:10, status:"pending_manual" },
    { id:"CLM002", patient:"فاطمة الدوسري", provider:"مستشفى الرحمة", service:"كشف باطنية + وصفة", insurance_co:"تكافل", policy:"TK-345678", category:"VIP", total_amount:350, insurance_covers:315, patient_copay:35, copay_percent:10, status:"approved", approved_by:"موظف التأمين" },
    { id:"CLM003", patient:"سارة العتيبي", provider:"د. سامي الغامدي", service:"استشارة أونلاين", insurance_co:"ميدنت", policy:"MD-789012", category:"فئة B", total_amount:120, insurance_covers:96, patient_copay:24, copay_percent:20, status:"rejected", rejection_reason:"الاستشارات الأونلاين غير مشمولة في الفئة B" },
  ],
  sub_accounts:[
    { id:"SA001", parent_provider:"مستشفى الرحمة", parent_id:"P001", name:"د. سامي الغامدي", role:"doctor", specialty:"باطنية", degree:"استشاري", email:"sami@alrahma.com", status:"active", orders_today:8 },
    { id:"SA002", parent_provider:"مستشفى الرحمة", parent_id:"P001", name:"ريم العمري", role:"insurance_officer", specialty:null, degree:null, email:"reem.ins@alrahma.com", status:"active", orders_today:0 },
    { id:"SA003", parent_provider:"مستشفى الرحمة", parent_id:"P001", name:"أحمد النمر", role:"lab_tech", specialty:"تحاليل", degree:null, email:"ahmed.lab@alrahma.com", status:"active", orders_today:15 },
    { id:"SA004", parent_provider:"مركز النبض للتمريض", parent_id:"P005", name:"ممرضة نورا أحمد", role:"nurse", specialty:"تمريض منزلي", degree:null, email:"noura@nabdnursing.com", status:"active", orders_today:3 },
  ],
  auto_notification_rules:[
    { id:"AN001", trigger:"cart_abandoned",           delay:"30 دقيقة",           title:"نسيت شيئاً؟ 🛒",                     body:"سلتك في انتظارك — أكمل طلبك الآن",                              target:"patient",  channel:"push",       active:true,  sent_today:24 },
    { id:"AN002", trigger:"booking_incomplete",       delay:"15 دقيقة",           title:"حجز طبيبك لم يكتمل 👨‍⚕️",           body:"طبيب متاح الآن — أكمل حجزك قبل امتلاء المواعيد",               target:"patient",  channel:"push",       active:true,  sent_today:18 },
    { id:"AN003", trigger:"prescription_issued",      delay:"5 دقائق",            title:"وصفتك الطبية جاهزة 💊",              body:"تم إصدار وصفتك — اضغط لإرسالها للصيدلية مباشرة",              target:"patient",  channel:"push",       active:true,  sent_today:31 },
    { id:"AN004", trigger:"lab_results_ready",        delay:"فوري",               title:"نتائج تحاليلك جاهزة 🧪",            body:"نتائجك متاحة الآن — اضغط لعرضها",                              target:"patient",  channel:"push+sms",   active:true,  sent_today:12 },
    { id:"AN005", trigger:"appointment_reminder_24h", delay:"24 ساعة قبل",        title:"تذكير: موعدك غداً ⏰",               body:"لديك موعد طبي غداً — تأكد من تواجدك",                           target:"patient",  channel:"push+sms",   active:true,  sent_today:45 },
    { id:"AN006", trigger:"appointment_reminder_1h",  delay:"ساعة قبل",           title:"موعدك بعد ساعة 🏥",                 body:"موعدك قريب — استعد",                                           target:"patient",  channel:"push",       active:true,  sent_today:28 },
    { id:"AN007", trigger:"order_confirmed",          delay:"فوري",               title:"تم تأكيد طلبك ✅",                  body:"مزود الخدمة قبل طلبك وفي الطريق",                              target:"patient",  channel:"push",       active:true,  sent_today:67 },
    { id:"AN008", trigger:"provider_new_order",       delay:"فوري",               title:"طلب جديد ينتظرك 📦",               body:"لديك طلب جديد — اقبله الآن قبل أن يذهب لغيرك",                  target:"provider", channel:"push+sms",   active:true,  sent_today:89 },
    { id:"AN009", trigger:"review_request",           delay:"ساعتان بعد الإتمام", title:"قيّم تجربتك ⭐",                    body:"كيف كانت الخدمة؟ رأيك يهمنا",                                  target:"patient",  channel:"push",       active:true,  sent_today:34 },
    { id:"AN010", trigger:"wallet_low",               delay:"فوري",               title:"رصيد محفظتك منخفض 💳",              body:"رصيدك أقل من 50 ريال — اشحن الآن",                             target:"patient",  channel:"push",       active:false, sent_today:0  },
    { id:"AN011", trigger:"license_expiring_30d",     delay:"30 يوم قبل",         title:"ترخيصك يقترب من الانتهاء ⚠️",      body:"ترخيصك ينتهي خلال 30 يوماً — جدد الآن لاستمرار الخدمة",       target:"provider", channel:"push+email",  active:true,  sent_today:3  },
    { id:"AN012", trigger:"medicine_shortage_alert",  delay:"فوري",               title:"تحذير: دواء قد يكون ناقصاً ⚠️",    body:"هذا الدواء قد يكون ناقصاً في السوق — اضغط لعرض البدائل",      target:"patient",  channel:"push",       active:true,  sent_today:8  },
  ],
  kill_switches:[
    { id:"KS001", name:"الشات الكامل",                  key:"chat_enabled",            value:true,  description:"إيقاف يوقف جميع المحادثات في التطبيق فوراً",             danger:true  },
    { id:"KS002", name:"الكشوفات الأونلاين",            key:"online_consultations",    value:true,  description:"إيقاف حجوزات الفيديو والاستشارات عن بعد",               danger:true  },
    { id:"KS003", name:"سحب الأرباح للمزودين",          key:"provider_withdrawals",    value:true,  description:"تجميد سحب الأرباح من محافظ المزودين",                   danger:true  },
    { id:"KS004", name:"بروكاست الصيدلية",              key:"pharmacy_broadcast",      value:true,  description:"إيقاف إرسال طلبات الأدوية للصيدليات",                   danger:false },
    { id:"KS005", name:"بروكاست التمريض",               key:"nursing_broadcast",       value:true,  description:"إيقاف إرسال طلبات التمريض المنزلي",                     danger:false },
    { id:"KS006", name:"التسجيل الجديد",                key:"new_registrations",       value:true,  description:"إيقاف تسجيل مزودين ومرضى جدد",                         danger:false },
    { id:"KS007", name:"نظام الطوارئ والإسعاف",         key:"emergency_system",        value:true,  description:"إيقاف زر الاستغاثة وإرسال الإسعاف",                    danger:true  },
    { id:"KS008", name:"نشر التقييمات",                  key:"reviews_enabled",         value:true,  description:"إيقاف نشر تقييمات ومراجعات المرضى الجديدة",            danger:false },
    { id:"KS009", name:"الدفع الإلكتروني",              key:"online_payments",         value:true,  description:"إيقاف بوابات الدفع — الطلبات كاش فقط",                  danger:true  },
    { id:"KS010", name:"الإشعارات التلقائية",            key:"auto_notifications",       value:true,  description:"إيقاف جميع الإشعارات التلقائية والمجدولة",              danger:false },
  ],
  compliance:[
    { id:"C001", provider:"مستشفى الرحمة التخصصي", type:"CR",        number:"1234567890",      expiry:"2026-03-15", status:"valid",         days_remaining:290 },
    { id:"C002", provider:"مركز النبض للتمريض",     type:"SCFHS",     number:"SCFHS-NUR-5678",  expiry:"2025-07-01", status:"expiring_soon", days_remaining:32  },
    { id:"C003", provider:"مختبر الدقة الطبي",      type:"License",   number:"LAB-2024-003",    expiry:"2025-06-15", status:"expiring_soon", days_remaining:17  },
    { id:"C004", provider:"مركز الأشعة التشخيصي",   type:"CR",        number:"6677889900",      expiry:"2025-05-30", status:"expired",       days_remaining:-1  },
    { id:"C005", provider:"صيدلية النهدي",           type:"MOH",       number:"PHM-2024-789",    expiry:"2026-09-01", status:"valid",         days_remaining:460 },
  ],
  transport:[
    { id:"TR001", name:"أرامكس للشحن الطبي",         type:"courier",            covers:["الرياض","جدة","الدمام"],                  active:true,  commission:8 },
    { id:"TR002", name:"سمسا للتوصيل السريع",         type:"courier",            covers:["الرياض","جدة"],                           active:true,  commission:7 },
    { id:"TR003", name:"أوبر بيزنس (نقل المزودين)",  type:"provider_transport", covers:["الرياض","جدة","الدمام","مكة","المدينة"],  active:true,  commission:0 },
    { id:"TR004", name:"كريم بيزنس",                  type:"provider_transport", covers:["الرياض","جدة"],                           active:false, commission:0 },
  ],
  nursing_services:[
    { id:"NS001", name:"تغيير الجروح والضمادات",    category:"جروح وعمليات",   home_available:true,  price_base:150, price_unit:null,    supplies_included:false, duration_minutes:30,  active:true  },
    { id:"NS002", name:"تركيب المغذي والمحاليل IV", category:"علاج وريدي",     home_available:true,  price_base:200, price_unit:null,    supplies_included:false, duration_minutes:60,  active:true  },
    { id:"NS003", name:"سحب عينات المختبر",          category:"تحاليل منزلية", home_available:true,  price_base:80,  price_unit:null,    supplies_included:true,  duration_minutes:20,  active:true  },
    { id:"NS004", name:"قياس العلامات الحيوية",      category:"متابعة صحية",   home_available:true,  price_base:60,  price_unit:null,    supplies_included:true,  duration_minutes:20,  active:true  },
    { id:"NS005", name:"رعاية كبار السن",            category:"رعاية مستمرة",  home_available:true,  price_base:120, price_unit:"ساعة",  supplies_included:false, duration_minutes:null,active:true  },
    { id:"NS006", name:"رعاية ما بعد الولادة",       category:"رعاية الأمومة", home_available:true,  price_base:180, price_unit:null,    supplies_included:false, duration_minutes:90,  active:true  },
    { id:"NS007", name:"حقن العلاج الكيميائي",       category:"علاج متخصص",    home_available:true,  price_base:500, price_unit:null,    supplies_included:false, duration_minutes:120, active:false },
  ],
  audit_logs:[
    { id:1, admin:"أحمد الحربي (Super Admin)", action:"تعليق مزود",           entity:"مركز الأشعة التشخيصي", entity_type:"provider", before:"active",   after:"suspended",  time:"2025-05-28T10:32:00", type:"danger"  },
    { id:2, admin:"منى العتيبي (Operations)",  action:"رفع عمولة",             entity:"مختبر الدقة",          entity_type:"provider", before:"7%",        after:"8%",         time:"2025-05-28T10:15:00", type:"warning" },
    { id:3, admin:"سارة الدوسري (Finance)",   action:"رد مبلغ",               entity:"U004",                 entity_type:"patient",  before:"0 ريال",    after:"+250 ريال",  time:"2025-05-28T10:05:00", type:"info"    },
    { id:4, admin:"أحمد الحربي (Super Admin)", action:"Kill Switch: سحب",      entity:"النظام",               entity_type:"system",   before:"مفعل",      after:"موقوف",      time:"2025-05-27T18:00:00", type:"danger"  },
    { id:5, admin:"أحمد الحربي (Super Admin)", action:"موافقة مزود",           entity:"د. عبدالله الغامدي",  entity_type:"provider", before:"pending",   after:"approved",   time:"2025-05-27T15:00:00", type:"success" },
  ],
  notifications_history:[
    { id:"N001", title:"عرض خاص — تحاليل صيف 2025",  target:"all_patients",    channel:"push",     sent:28400, opened:18200, ctr:"64%", sent_at:"2025-05-25T10:00:00", status:"delivered" },
    { id:"N002", title:"تذكير: موعدك غداً",           target:"specific_users",  channel:"push+sms", sent:142,   opened:138,   ctr:"97%", sent_at:"2025-05-27T18:00:00", status:"delivered" },
    { id:"N003", title:"طلبك في الطريق 🚗",           target:"order_based",     channel:"push",     sent:89,    opened:89,    ctr:"100%",sent_at:"2025-05-28T10:15:00", status:"delivered" },
  ],
  loyalty_config:{
    enabled: true,
    currency_name_ar: "نبضة",
    currency_name_en: "Pulse",
    earn_rules: [
      { id:"ER001", service:"Doctor",   points_per_sar: 2,   active:true,  note:"كشف عيادي" },
      { id:"ER002", service:"Pharmacy", points_per_sar: 1,   active:true,  note:"الأدوية" },
      { id:"ER003", service:"Lab",      points_per_sar: 3,   active:true,  note:"التحاليل" },
      { id:"ER004", service:"Nursing",  points_per_sar: 2.5, active:true,  note:"التمريض المنزلي" },
      { id:"ER005", service:"Imaging",  points_per_sar: 2,   active:false, note:"الأشعة (موقوف مؤقتاً)" },
      { id:"ER006", service:"Emergency",points_per_sar: 0,   active:false, note:"الطوارئ — بدون نقاط" },
    ],
    redemption_rate_sar_per_point: 0.0075,
    min_points_to_redeem: 100,
    max_redemption_percent_per_order: 50,
    points_expiry_months: 12,
    first_order_bonus_points: 500,
    referral_bonus_points: 1000,
    review_bonus_points: 50,
    birthday_bonus_points: 200,
    issued_total: 2_840_000,
    redeemed_total: 1_120_400,
    active_users: 8420,
    avg_balance: 215,
  },
  points_transactions:[
    { id:"PT001", user_id:"U001", user_name:"أحمد الزهراني", type:"earn",   points:240, balance_after:540, reason:"طلب ORD-8821 (CBC + Lipid)",       source:"order",    created_at:"2025-05-28T10:24:00" },
    { id:"PT002", user_id:"U002", user_name:"فاطمة الأحمدي", type:"redeem", points:-180,balance_after:120, reason:"خصم 1.35 ر على طلب ORD-8819",       source:"redeem",   created_at:"2025-05-28T09:10:00" },
    { id:"PT003", user_id:"U003", user_name:"خالد العتيبي",  type:"earn",   points:500, balance_after:500, reason:"مكافأة أول طلب",                    source:"bonus",    created_at:"2025-05-28T08:00:00" },
    { id:"PT004", user_id:"U001", user_name:"أحمد الزهراني", type:"earn",   points:50,  balance_after:300, reason:"تقييم 5 نجوم",                       source:"review",   created_at:"2025-05-27T19:00:00" },
    { id:"PT005", user_id:"U004", user_name:"سارة المطيري",  type:"earn",   points:1000,balance_after:1240,reason:"دعوة صديق (U010)",                  source:"referral", created_at:"2025-05-27T17:30:00" },
    { id:"PT006", user_id:"U002", user_name:"فاطمة الأحمدي", type:"expire", points:-100,balance_after:20,  reason:"انتهت صلاحية نقاط 2024-05",          source:"system",   created_at:"2025-05-27T00:00:00" },
    { id:"PT007", user_id:"U005", user_name:"محمد الغامدي",  type:"manual_credit",points:300, balance_after:580, reason:"تعويض من Admin بعد شكوى #CP001", source:"admin", admin:"سارة الدوسري", created_at:"2025-05-26T14:00:00" },
  ],
  delivery_rules:{
    free_delivery_enabled: true,
    global_min_order_sar: 150,
    rules: [
      { id:"DR001", name:"أول طلب مجاناً",                target_type:"first_order",   active:true,  min_order_sar:0,   service_types:["all"],         cities:["all"],            note:"كل عميل جديد يحصل على توصيل مجاني لأول طلب" },
      { id:"DR002", name:"توصيل مجاني فوق 200 ريال",     target_type:"order_amount",  active:true,  min_order_sar:200, service_types:["Pharmacy","Lab"],cities:["all"],          note:"" },
      { id:"DR003", name:"توصيل مجاني لتحاليل الرياض",   target_type:"city_service",  active:true,  min_order_sar:100, service_types:["Lab"],         cities:["الرياض"],         note:"تجربة عرض إقليمي" },
      { id:"DR004", name:"عملاء VIP — توصيل دائم مجاني", target_type:"vip_users",     active:true,  min_order_sar:0,   service_types:["all"],         cities:["all"],            note:"للعملاء الذين تجاوزوا 5000 ريال إنفاق" },
      { id:"DR005", name:"تمريض منزلي — رمضان 2025",     target_type:"seasonal",      active:false, min_order_sar:300, service_types:["Nursing"],     cities:["all"],            valid_from:"2025-03-01", valid_to:"2025-03-31", note:"" },
    ],
    base_delivery_fee_sar: 25,
    rush_delivery_fee_sar: 50,
  },
  promotions:[
    { id:"PR001", name:"خصم 15% على تحاليل الصيف",        type:"percent", value:15, scope_type:"service", scope:["Lab"],           min_order_sar:200, max_discount_sar:75,  applies_to_users:"all",        valid_from:"2025-06-01", valid_to:"2025-08-31", active:true,  banner_id:"BN001", uses:1240, savings_total_sar:18600, stackable_with_coupons:false, auto_apply:true },
    { id:"PR002", name:"رمضان كريم — تمريض",              type:"percent", value:20, scope_type:"service", scope:["Nursing"],       min_order_sar:150, max_discount_sar:100, applies_to_users:"all",        valid_from:"2025-03-01", valid_to:"2025-03-31", active:false, banner_id:null,    uses:840,  savings_total_sar:21000, stackable_with_coupons:true,  auto_apply:true },
    { id:"PR003", name:"خصم 10 ريال للعملاء الجدد",       type:"fixed",   value:10, scope_type:"all",     scope:["all"],            min_order_sar:50,  max_discount_sar:10,  applies_to_users:"first_order", valid_from:"2025-01-01", valid_to:"2025-12-31", active:true,  banner_id:null,    uses:3420, savings_total_sar:34200, stackable_with_coupons:false, auto_apply:true },
    { id:"PR004", name:"عرض الجمعة البيضاء",              type:"percent", value:30, scope_type:"all",     scope:["all"],            min_order_sar:300, max_discount_sar:150, applies_to_users:"all",        valid_from:"2025-11-28", valid_to:"2025-11-30", active:false, banner_id:null,    uses:0,    savings_total_sar:0,     stackable_with_coupons:false, auto_apply:true },
    { id:"PR005", name:"يوم المرأة العالمي — خصومات أمومة",type:"percent",value:25, scope_type:"category",scope:["Maternity","OBGYN"], min_order_sar:200, max_discount_sar:100,applies_to_users:"female",    valid_from:"2025-03-08", valid_to:"2025-03-08", active:false, banner_id:null,    uses:120,  savings_total_sar:2400,  stackable_with_coupons:true,  auto_apply:true },
  ],
};

// ============================================================
// UI PRIMITIVES
// ============================================================
const Badge = ({ children, color = T.accent }) => (
  <span style={{ background:`${color}22`, color, border:`1px solid ${color}44`, borderRadius:6, padding:"2px 10px", fontSize:11, fontWeight:700, fontFamily:"monospace", whiteSpace:"nowrap" }}>{children}</span>
);

const StatusBadge = ({ status }) => {
  const m = {
    active:{label:"نشط",color:T.green}, pending:{label:"انتظار",color:T.orange},
    suspended:{label:"موقوف",color:T.red}, blocked:{label:"محظور",color:T.red},
    in_progress:{label:"جاري",color:T.accent}, completed:{label:"مكتمل",color:T.green},
    pending_payment:{label:"انتظار دفع",color:T.gold}, pending_approval:{label:"موافقة",color:T.purple},
    broadcasting:{label:"📡 برودكاست",color:T.teal}, confirmed:{label:"مؤكد",color:T.green},
    cancelled:{label:"ملغي",color:T.red}, approved:{label:"موافق",color:T.green},
    rejected:{label:"مرفوض",color:T.red}, open:{label:"مفتوح",color:T.red},
    resolved:{label:"محلول",color:T.green}, expiring_soon:{label:"ينتهي قريباً",color:T.orange},
    expired:{label:"منتهي ❌",color:T.red}, valid:{label:"ساري ✅",color:T.green},
    dispatched:{label:"أُرسل الإسعاف ✅",color:T.green}, searching:{label:"يبحث...",color:T.orange},
    expanding:{label:"توسيع النطاق",color:T.gold}, delivered:{label:"تم الإرسال",color:T.green},
    pending_manual:{label:"انتظار يدوي",color:T.orange}, done:{label:"منجز",color:T.green},
    inactive:{label:"غير نشط",color:T.textMuted}, success:{label:"ناجح",color:T.green},
    failed:{label:"فاشل",color:T.red},
  };
  const s = m[status] || { label:status, color:T.textMuted };
  return <Badge color={s.color}>{s.label}</Badge>;
};

const Toggle = ({ value, onChange, disabled }) => (
  <div onClick={() => !disabled && onChange(!value)}
    style={{ width:48, height:26, borderRadius:13, background:value?T.green:"#1e1f2e", cursor:disabled?"not-allowed":"pointer", transition:"all .3s", position:"relative", flexShrink:0, border:`1px solid ${value?`${T.green}66`:"#2e2f45"}`, opacity:disabled?.5:1 }}>
    <div style={{ width:20, height:20, borderRadius:"50%", background:"#fff", position:"absolute", top:2, left:value?25:2, transition:"all .3s", boxShadow:"0 2px 4px #0008" }} />
  </div>
);

const Btn = ({ children, onClick, variant="primary", small, icon, style:s={}, disabled }) => {
  const v = {
    primary:{ background:`${T.accent}1a`, color:T.accent,  border:`1px solid ${T.accent}44`  },
    success:{ background:`${T.green}1a`,  color:T.green,   border:`1px solid ${T.green}44`   },
    danger: { background:`${T.red}1a`,    color:T.red,     border:`1px solid ${T.red}44`     },
    warning:{ background:`${T.orange}1a`, color:T.orange,  border:`1px solid ${T.orange}44`  },
    ghost:  { background:"transparent",   color:T.textMuted,border:`1px solid ${T.border}`   },
    purple: { background:`${T.purple}1a`, color:T.purple,  border:`1px solid ${T.purple}44`  },
    gold:   { background:`${T.gold}1a`,   color:T.gold,    border:`1px solid ${T.gold}44`    },
    teal:   { background:`${T.teal}1a`,   color:T.teal,    border:`1px solid ${T.teal}44`    },
    pink:   { background:`${T.pink}1a`,   color:T.pink,    border:`1px solid ${T.pink}44`    },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...(v[variant]||v.primary), borderRadius:8, padding:small?"4px 12px":"8px 18px", fontSize:small?11:13, fontWeight:700, cursor:disabled?"not-allowed":"pointer", fontFamily:"'Cairo',sans-serif", transition:"all .2s", display:"flex", alignItems:"center", gap:6, whiteSpace:"nowrap", opacity:disabled?.5:1, ...s }}>
      {icon&&<span>{icon}</span>}{children}
    </button>
  );
};

const Input = ({ placeholder, value, onChange, type="text", full, small }) => (
  <input type={type} placeholder={placeholder} value={value||""} onChange={e=>onChange(e.target.value)}
    style={{ background:T.surface2, border:`1px solid ${T.border}`, color:T.text, borderRadius:8, padding:small?"6px 12px":"10px 14px", fontSize:13, fontFamily:"'Cairo',sans-serif", outline:"none", width:full?"100%":"auto", boxSizing:"border-box", transition:"border .2s" }}
    onFocus={e=>e.target.style.borderColor=T.accent}
    onBlur={e=>e.target.style.borderColor=T.border}
  />
);

const Textarea = ({ placeholder, value, onChange, rows=3 }) => (
  <textarea placeholder={placeholder} value={value||""} onChange={e=>onChange(e.target.value)} rows={rows}
    style={{ background:T.surface2, border:`1px solid ${T.border}`, color:T.text, borderRadius:8, padding:"10px 14px", fontSize:13, fontFamily:"'Cairo',sans-serif", outline:"none", width:"100%", resize:"vertical", boxSizing:"border-box" }} />
);

const Sel = ({ options, value, onChange, small }) => (
  <select value={value} onChange={e=>onChange(e.target.value)}
    style={{ background:T.surface2, border:`1px solid ${T.border}`, color:T.text, borderRadius:8, padding:small?"6px 12px":"10px 14px", fontSize:13, fontFamily:"'Cairo',sans-serif", outline:"none", cursor:"pointer" }}>
    {options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
  </select>
);

const FormRow = ({ label, children, hint, required }) => (
  <div style={{ marginBottom:16 }}>
    <label style={{ display:"block", color:T.textMuted, fontSize:11, fontWeight:700, marginBottom:6, letterSpacing:.5 }}>
      {label}{required&&<span style={{color:T.red,marginRight:3}}>*</span>}
    </label>
    {children}
    {hint&&<div style={{ color:T.textDim, fontSize:11, marginTop:4 }}>{hint}</div>}
  </div>
);

const Card = ({ children, style:s={}, accent, noPad }) => (
  <div style={{ background:T.surface, border:`1px solid ${accent?`${accent}33`:T.border}`, borderRadius:14, padding:noPad?0:20, ...(accent?{boxShadow:`0 0 32px ${accent}0e`}:{}), ...s }}>{children}</div>
);

const Modal = ({ open, onClose, title, children, width=580 }) => {
  if (!open) return null;
  return (
    <div onClick={e=>e.target===e.currentTarget&&onClose()} style={{ position:"fixed", inset:0, background:"#000c", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(4px)" }}>
      <div style={{ background:T.surface, border:`1px solid ${T.border}`, borderRadius:18, width, maxWidth:"95vw", maxHeight:"90vh", overflowY:"auto", padding:30 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
          <h3 style={{ color:T.text, margin:0, fontSize:17, fontWeight:900 }}>{title}</h3>
          <button onClick={onClose} style={{ background:"none", border:"none", color:T.textMuted, cursor:"pointer", fontSize:24, lineHeight:1 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
};

const Drawer = ({ open, onClose, title, children, width=500 }) => (
  <div style={{ position:"fixed", inset:0, zIndex:900, pointerEvents:open?"all":"none" }}>
    <div onClick={onClose} style={{ position:"absolute", inset:0, background:open?"#000a":"transparent", transition:"background .3s", backdropFilter:open?"blur(4px)":undefined }} />
    <div style={{ position:"absolute", right:0, top:0, bottom:0, width, background:T.surface, borderLeft:`1px solid ${T.border}`, transform:open?"translateX(0)":"translateX(100%)", transition:"transform .38s cubic-bezier(.4,0,.2,1)", overflowY:"auto", padding:26 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:26 }}>
        <h3 style={{ color:T.text, margin:0, fontSize:16, fontWeight:900 }}>{title}</h3>
        <button onClick={onClose} style={{ background:"none", border:"none", color:T.textMuted, cursor:"pointer", fontSize:24 }}>✕</button>
      </div>
      {children}
    </div>
  </div>
);

const ConfirmModal = ({ open, onClose, onConfirm, title, message, danger }) => (
  <Modal open={open} onClose={onClose} title={title} width={440}>
    <p style={{ color:T.textMuted, fontSize:14, lineHeight:1.9, marginBottom:26 }}>{message}</p>
    <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
      <Btn variant="ghost" onClick={onClose}>إلغاء</Btn>
      <Btn variant={danger?"danger":"success"} onClick={()=>{onConfirm();onClose();}}>تأكيد</Btn>
    </div>
  </Modal>
);

const Divider = () => <div style={{ height:1, background:T.border, margin:"18px 0" }} />;

const SectionHeader = ({ title, subtitle, actions=[] }) => (
  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:26, flexWrap:"wrap", gap:12 }}>
    <div>
      <h2 style={{ color:T.text, margin:0, fontSize:22, fontWeight:900 }}>{title}</h2>
      {subtitle&&<p style={{ color:T.textMuted, margin:"4px 0 0", fontSize:13 }}>{subtitle}</p>}
    </div>
    <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>{actions}</div>
  </div>
);

const Table = ({ cols, data, onRowAction, selectable, selected=[], onSelect, emptyMsg="لا توجد بيانات" }) => (
  <div style={{ overflowX:"auto" }}>
    <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13, fontFamily:"'Cairo',sans-serif" }}>
      <thead>
        <tr style={{ borderBottom:`1px solid ${T.border}` }}>
          {selectable&&<th style={{ padding:"12px 16px", width:40, textAlign:"right" }}>
            <input type="checkbox" onChange={e=>onSelect(e.target.checked?data.map(d=>d.id):[])} />
          </th>}
          {cols.map(c=><th key={c.key} style={{ padding:"11px 16px", textAlign:"right", color:T.textMuted, fontWeight:600, whiteSpace:"nowrap", fontSize:12, letterSpacing:.4 }}>{c.label}</th>)}
          {onRowAction&&<th style={{ padding:"11px 16px", color:T.textMuted, fontSize:12 }}>إجراءات</th>}
        </tr>
      </thead>
      <tbody>
        {data.length===0&&<tr><td colSpan={cols.length+2} style={{ textAlign:"center", padding:50, color:T.textMuted, fontSize:14 }}>{emptyMsg}</td></tr>}
        {data.map((row,i)=>(
          <tr key={row.id||i} onMouseEnter={e=>e.currentTarget.style.background="#ffffff03"} onMouseLeave={e=>e.currentTarget.style.background="transparent"} style={{ borderBottom:`1px solid ${T.border}`, transition:"background .15s" }}>
            {selectable&&<td style={{ padding:"11px 16px" }}><input type="checkbox" checked={selected.includes(row.id)} onChange={e=>{ if(e.target.checked) onSelect([...selected,row.id]); else onSelect(selected.filter(id=>id!==row.id)); }} /></td>}
            {cols.map(c=><td key={c.key} style={{ padding:"11px 16px", color:T.text, whiteSpace:"nowrap" }}>{c.render?c.render(row):row[c.key]}</td>)}
            {onRowAction&&<td style={{ padding:"11px 16px" }}><div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>{onRowAction(row)}</div></td>}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const StatCard = ({ label, value, change, color, icon, onClick }) => (
  <Card accent={color} style={{ padding:20, cursor:onClick?"pointer":"default" }} onClick={onClick}>
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
      <div>
        <div style={{ color:T.textMuted, fontSize:12, marginBottom:8 }}>{label}</div>
        <div style={{ color, fontSize:22, fontWeight:900, fontFamily:"monospace", letterSpacing:-1 }}>{value}</div>
        {change&&<div style={{ color:change==="urgent"||change==="!"||change==="new"?T.red:T.green, fontSize:11, marginTop:6, fontWeight:700 }}>{change}</div>}
      </div>
      <span style={{ fontSize:30, opacity:.85 }}>{icon}</span>
    </div>
  </Card>
);

// ============================================================
// ── DASHBOARD ──────────────────────────────────────────────
// ============================================================
const Dashboard = ({ setPage }) => {
  const [tick, setTick] = useState(0);
  useEffect(()=>{ const t=setInterval(()=>setTick(x=>x+1),1000); return()=>clearInterval(t); },[]);
  const now = new Date();
  return (
    <div>
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:.5}} @keyframes pulse{0%{box-shadow:0 0 0 0 ${T.red}66}70%{box-shadow:0 0 0 14px transparent}100%{box-shadow:0 0 0 0 transparent}}`}</style>

      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28, flexWrap:"wrap", gap:12 }}>
        <div>
          <h1 style={{ color:T.text, margin:0, fontSize:26, fontWeight:900 }}>
            <span style={{ color:T.accent }}>نبض</span> بلس
            <span style={{ color:T.red, marginRight:8 }}>❤️</span>
            مركز التحكم
            <span style={{ fontSize:12, color:T.textMuted, marginRight:12, fontWeight:400 }}>v3.0</span>
          </h1>
          <p style={{ color:T.textMuted, margin:"6px 0 0", fontSize:12 }}>
            {now.toLocaleDateString("ar-SA",{weekday:"long",year:"numeric",month:"long",day:"numeric"})} — {now.toLocaleTimeString("ar-SA")}
          </p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <Btn variant="danger" onClick={()=>setPage("emergency-live")} icon="🚨">طوارئ (2)</Btn>
          <Btn variant="teal" onClick={()=>setPage("broadcast")} icon="📡">برودكاست (2)</Btn>
          <Btn variant="warning" onClick={()=>setPage("kill-switches")} icon="🔌">Kill Switches</Btn>
          <Btn variant="primary" onClick={()=>setPage("live")} icon="🔴">مباشر</Btn>
        </div>
      </div>

      {/* Alerts Bar */}
      <div style={{ background:`${T.red}11`, border:`1px solid ${T.red}33`, borderRadius:12, padding:"12px 20px", marginBottom:20, display:"flex", gap:16, flexWrap:"wrap", alignItems:"center" }}>
        <span style={{ color:T.red, fontWeight:900, fontSize:13, animation:"blink 1.5s infinite" }}>🚨 تنبيهات عاجلة تستوجب تدخلاً فورياً:</span>
        <Btn small variant="danger" onClick={()=>setPage("emergency-live")}>2 طوارئ نشطة — واحدة لم تُقبل!</Btn>
        <Btn small variant="warning" onClick={()=>setPage("compliance")}>3 تراخيص تنتهي قريباً</Btn>
        <Btn small variant="warning" onClick={()=>setPage("market-shortage")}>2 بلاغات نقص أدوية</Btn>
        <Btn small variant="gold" onClick={()=>setPage("fraud")}>3 تنبيهات احتيال</Btn>
      </div>

      {/* KPI Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(165px,1fr))", gap:14, marginBottom:24 }}>
        <StatCard label="طلبات اليوم" value="1,284" change="+18%" color={T.accent} icon="📦" onClick={()=>setPage("orders")} />
        <StatCard label="إيرادات اليوم (ر)" value="48,920" change="+24%" color={T.green} icon="💰" onClick={()=>setPage("financial")} />
        <StatCard label="مزودون نشطون" value="342" change="+3" color={T.orange} icon="🏥" onClick={()=>setPage("providers")} />
        <StatCard label="مرضى اليوم" value="2,180" change="+12%" color={T.purple} icon="👥" onClick={()=>setPage("patients")} />
        <StatCard label="موافقات معلقة" value="4" change="urgent" color={T.red} icon="⏳" onClick={()=>setPage("provider-approval")} />
        <StatCard label="برودكاست نشط" value="2" change="!" color={T.teal} icon="📡" onClick={()=>setPage("broadcast")} />
        <StatCard label="إشعارات تلقائية اليوم" value="358" change="+8%" color={T.gold} icon="🤖" onClick={()=>setPage("auto-notifications")} />
        <StatCard label="مطالبات تأمين معلقة" value="1" change="urgent" color={T.orange} icon="🛡️" onClick={()=>setPage("insurance-claims")} />
      </div>

      {/* Main 3-col Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 340px", gap:18 }}>
        {/* Orders */}
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <h3 style={{ color:T.text, margin:0, fontSize:15, fontWeight:700 }}>📦 آخر الطلبات</h3>
            <Btn small variant="ghost" onClick={()=>setPage("orders")}>عرض الكل</Btn>
          </div>
          {MOCK.orders.map(o=>(
            <div key={o.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:`1px solid ${T.border}` }}>
              <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                {o.priority==="urgent"&&<span style={{ color:T.red, fontSize:14 }}>🚨</span>}
                <div>
                  <div style={{ color:T.text, fontSize:12, fontWeight:600 }}>{o.id} — {o.patient}</div>
                  <div style={{ color:T.textMuted, fontSize:11 }}>{o.type} · {o.subtype} · {o.time}</div>
                </div>
              </div>
              <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                <StatusBadge status={o.status} />
                <span style={{ color:T.green, fontFamily:"monospace", fontSize:11 }}>{o.amount>0?`${o.amount} ر`:"—"}</span>
              </div>
            </div>
          ))}
        </Card>

        {/* Broadcast Live */}
        <Card accent={T.teal}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <h3 style={{ color:T.teal, margin:0, fontSize:15, fontWeight:700 }}>📡 برودكاست مباشر</h3>
            <Btn small variant="teal" onClick={()=>setPage("broadcast")}>إدارة</Btn>
          </div>
          {MOCK.broadcast_live.map(b=>(
            <div key={b.id} style={{ background:T.surface2, borderRadius:10, padding:14, marginBottom:12, border:`1px solid ${T.teal}22` }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                <span style={{ color:T.text, fontSize:13, fontWeight:700 }}>{b.order_id}</span>
                <StatusBadge status={b.status} />
              </div>
              <div style={{ color:T.textMuted, fontSize:12, marginBottom:10 }}>{b.patient} · {b.area}</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:10 }}>
                {[["النطاق",`${b.radius} كم`,T.teal],["مُبلَّغون",b.providers_notified,T.orange],["انقضى",b.elapsed,T.red]].map(([k,v,c])=>(
                  <div key={k} style={{ textAlign:"center" }}>
                    <div style={{ color:c, fontSize:18, fontWeight:900, fontFamily:"monospace" }}>{v}</div>
                    <div style={{ color:T.textMuted, fontSize:10 }}>{k}</div>
                  </div>
                ))}
              </div>
              {/* Radius Visual */}
              <div style={{ display:"flex", gap:4, alignItems:"center", marginBottom:8 }}>
                {[4,6,8].map((r,i)=>(
                  <div key={r} style={{ display:"flex", alignItems:"center", gap:4 }}>
                    <div style={{ width:28,height:28,borderRadius:"50%",border:`2px solid ${b.radius>=r?T.teal:T.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:b.radius>=r?T.teal:T.textMuted,fontWeight:700,background:b.radius>=r?`${T.teal}11`:"transparent" }}>{r}</div>
                    {i<2&&<div style={{ width:16,height:2,background:b.radius>r?T.teal:T.border }}/>}
                  </div>
                ))}
                <span style={{ color:T.textMuted, fontSize:10, marginRight:4 }}>كم</span>
              </div>
              {b.next_expand&&<div style={{ color:T.gold, fontSize:11, marginBottom:10 }}>⏰ توسيع تلقائي: {b.next_expand}</div>}
              <div style={{ display:"flex", gap:6 }}>
                <Btn small variant="primary">📍 إسناد يدوي</Btn>
                <Btn small variant="warning">⬆️ توسيع الآن</Btn>
                <Btn small variant="danger">❌ إلغاء</Btn>
              </div>
            </div>
          ))}
        </Card>

        {/* Right Column */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {/* Emergency */}
          <Card accent={T.red}>
            <h3 style={{ color:T.red, margin:"0 0 12px", fontSize:14, fontWeight:700 }}>🚨 طوارئ نشطة</h3>
            {MOCK.emergency_live.map(em=>(
              <div key={em.id} style={{ padding:"8px 0", borderBottom:`1px solid ${T.border}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                  <span style={{ color:T.text, fontSize:12, fontWeight:700 }}>{em.patient}</span>
                  <StatusBadge status={em.status} />
                </div>
                <div style={{ color:T.textMuted, fontSize:11, marginBottom:4 }}>📍 {em.location} · {em.type}</div>
                {em.accepted_by
                  ? <div style={{ color:T.green, fontSize:11 }}>✅ {em.accepted_by} · ETA: {em.eta}</div>
                  : <div style={{ color:T.red, fontSize:11, animation:"blink 1s infinite", fontWeight:700 }}>⚠️ لم تقبل أي مستشفى! تدخل فوري</div>
                }
              </div>
            ))}
            <Btn small variant="danger" style={{ marginTop:10, width:"100%", justifyContent:"center" }} onClick={()=>setPage("emergency-live")}>إدارة الطوارئ</Btn>
          </Card>

          {/* Pending Approvals */}
          <Card accent={T.orange}>
            <h3 style={{ color:T.orange, margin:"0 0 12px", fontSize:14, fontWeight:700 }}>⏳ موافقات ({MOCK.pending_approvals.length})</h3>
            {MOCK.pending_approvals.map(p=>(
              <div key={p.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:`1px solid ${T.border}` }}>
                <div>
                  <div style={{ color:T.text, fontSize:12, fontWeight:600 }}>{p.name}</div>
                  <div style={{ color:T.textMuted, fontSize:11 }}>{p.type} · نقاط: {p.score}</div>
                  {!p.iban_verified&&<div style={{ color:T.red, fontSize:10, fontWeight:700 }}>⚠️ IBAN غير مؤكد</div>}
                </div>
                <Btn small variant="warning" onClick={()=>setPage("provider-approval")}>مراجعة</Btn>
              </div>
            ))}
          </Card>

          {/* Compliance */}
          <Card accent={T.gold}>
            <h3 style={{ color:T.gold, margin:"0 0 12px", fontSize:14, fontWeight:700 }}>⚠️ تراخيص تنتهي</h3>
            {MOCK.compliance.filter(c=>c.status!=="valid").slice(0,3).map(c=>(
              <div key={c.id} style={{ padding:"6px 0", borderBottom:`1px solid ${T.border}` }}>
                <div style={{ color:T.text, fontSize:12, fontWeight:600 }}>{c.provider}</div>
                <div style={{ display:"flex", justifyContent:"space-between", marginTop:2 }}>
                  <span style={{ color:T.textMuted, fontSize:11 }}>{c.type} · {c.expiry}</span>
                  <span style={{ color:c.days_remaining<0?T.red:T.orange, fontFamily:"monospace", fontSize:11, fontWeight:700 }}>
                    {c.days_remaining<0?`متأخر ${Math.abs(c.days_remaining)}د`:`${c.days_remaining} يوم`}
                  </span>
                </div>
              </div>
            ))}
            <Btn small variant="gold" style={{ marginTop:10, width:"100%", justifyContent:"center" }} onClick={()=>setPage("compliance")}>إدارة الكل</Btn>
          </Card>
        </div>
      </div>
    </div>
  );
};

// ── BROADCAST MONITOR ───────────────────────────────────────
const BroadcastMonitor = () => {
  const [expandConfirm, setExpandConfirm] = useState(null);
  const [manualModal, setManualModal] = useState(null);
  return (
    <div>
      <SectionHeader title="📡 مراقبة البرودكاست المباشر" subtitle="تتبع وتدخل في عمليات البرودكاست لحظة بلحظة" actions={[
        <Btn key="r" variant="primary" icon="🔄">تحديث</Btn>,
        <Btn key="c" variant="ghost" onClick={()=>{}} icon="⚙️">إعدادات البرودكاست</Btn>,
      ]} />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:24 }}>
        <StatCard label="برودكاست نشط الآن" value="2" color={T.teal} icon="📡" />
        <StatCard label="متوسط وقت القبول" value="4.2 د" color={T.green} icon="⚡" />
        <StatCard label="توسعت نطاقها اليوم" value="18" color={T.orange} icon="⬆️" />
        <StatCard label="لم تجد مزوداً اليوم" value="3" color={T.red} icon="❌" />
      </div>
      {MOCK.broadcast_live.map(b=>(
        <Card key={b.id} accent={T.teal} style={{ marginBottom:16 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr auto", gap:16, alignItems:"start" }}>
            <div>
              <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:12 }}>
                <span style={{ color:T.teal, fontFamily:"monospace", fontWeight:900, fontSize:16 }}>{b.order_id}</span>
                <StatusBadge status={b.status} />
                <Badge color={T.purple}>{b.type}</Badge>
                <span style={{ color:T.textMuted, fontSize:12 }}>{b.patient} · {b.area}</span>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:12, marginBottom:14 }}>
                {[["النطاق",`${b.radius} كم`,T.teal],["بدأ",b.started,T.textMuted],["انقضى",b.elapsed,T.orange],["مُبلَّغون",b.providers_notified,T.purple],["قبلوا",b.accepted||0,T.green],["التوسيع القادم",b.next_expand||"—",T.gold]].map(([k,v,c])=>(
                  <div key={k}><div style={{ color:T.textMuted, fontSize:10, marginBottom:2 }}>{k}</div><div style={{ color:c, fontSize:14, fontWeight:700 }}>{v}</div></div>
                ))}
              </div>
              {/* Radius Progress */}
              <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                {[4,6,8].map((r,i)=>(
                  <div key={r} style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <div style={{ width:36,height:36,borderRadius:"50%",border:`2px solid ${b.radius>=r?T.teal:T.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:b.radius>=r?T.teal:T.textMuted,fontWeight:900,background:b.radius>=r?`${T.teal}1a`:T.surface2 }}>{r}</div>
                    {i<2&&<div style={{ width:24,height:2,background:b.radius>r?T.teal:T.border }}/>}
                  </div>
                ))}
                <span style={{ color:T.textMuted, fontSize:11, marginRight:6 }}>كيلومتر</span>
                {b.status==="expanding"&&<Badge color={T.gold}>جاري التوسيع الآن...</Badge>}
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8, minWidth:160 }}>
              <Btn variant="primary" onClick={()=>setManualModal(b)} icon="📍">إسناد يدوي</Btn>
              <Btn variant="warning" onClick={()=>setExpandConfirm(b)} icon="⬆️">توسيع فوري</Btn>
              <Btn variant="danger" icon="❌">إلغاء الطلب</Btn>
              <Btn variant="ghost" icon="📊">السجل</Btn>
            </div>
          </div>
        </Card>
      ))}
      {/* Manual Assign Modal */}
      <Modal open={!!manualModal} onClose={()=>setManualModal(null)} title={`إسناد يدوي: ${manualModal?.order_id}`} width={480}>
        <FormRow label="اختر المزود" required>
          <Sel options={[{value:"",label:"اختر مزوداً"}, ...MOCK.providers.filter(p=>p.available&&p.status==="active").map(p=>({value:p.id,label:`${p.name} (${p.area})`}))]} value="" onChange={()=>{}} />
        </FormRow>
        <FormRow label="سبب الإسناد اليدوي" required><Textarea placeholder="لماذا تتدخل يدوياً؟" value="" onChange={()=>{}} rows={2} /></FormRow>
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:16 }}>
          <Btn variant="ghost" onClick={()=>setManualModal(null)}>إلغاء</Btn>
          <Btn variant="success" icon="📍">تأكيد الإسناد</Btn>
        </div>
      </Modal>
      <ConfirmModal open={!!expandConfirm} onClose={()=>setExpandConfirm(null)} onConfirm={()=>{}} title="توسيع النطاق يدوياً"
        message={`توسيع نطاق ${expandConfirm?.order_id} من ${expandConfirm?.radius} كم إلى ${(expandConfirm?.radius||0)+2} كم فوراً؟`} />
    </div>
  );
};

// ── EMERGENCY LIVE ──────────────────────────────────────────
const EmergencyLive = () => {
  const [manualModal, setManualModal] = useState(false);
  return (
    <div>
      <style>{`@keyframes emergencyPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}`}</style>
      <SectionHeader title="🚨 التحكم في الطوارئ المباشرة" subtitle="مراقبة وتدخل فوري في حالات الطوارئ" actions={[
        <Btn key="m" variant="danger" onClick={()=>setManualModal(true)} icon="🚨">إرسال إسعاف يدوي</Btn>,
        <Btn key="r" variant="primary" icon="🔄">تحديث الآن</Btn>,
      ]} />
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, marginBottom:20 }}>
        {MOCK.emergency_live.map(em=>(
          <Card key={em.id} accent={em.status==="searching"?T.red:T.green} style={{ position:"relative" }}>
            {em.status==="searching"&&(
              <div style={{ position:"absolute", top:16, left:16, width:14, height:14, borderRadius:"50%", background:T.red, animation:"pulse 1.5s infinite" }} />
            )}
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
              <div>
                <div style={{ color:T.text, fontWeight:900, fontSize:17 }}>{em.patient}</div>
                <div style={{ color:T.textMuted, fontSize:13, marginTop:2 }}>📍 {em.location}</div>
                <Badge color={em.type==="قلبية"?T.red:T.orange} style={{ marginTop:6 }}>{em.type}</Badge>
              </div>
              <StatusBadge status={em.status} />
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:14 }}>
              {[["بدأت",em.started,T.textMuted],["مستشفيات مُبلَّغة",em.hospitals_notified,T.purple],["ETA",em.eta||"—",T.green]].map(([k,v,c])=>(
                <div key={k} style={{ textAlign:"center" }}>
                  <div style={{ color:c, fontSize:20, fontWeight:900, fontFamily:"monospace" }}>{v}</div>
                  <div style={{ color:T.textMuted, fontSize:10, marginTop:2 }}>{k}</div>
                </div>
              ))}
            </div>
            <div style={{ padding:12, borderRadius:8, background:em.status==="dispatched"?`${T.green}11`:`${T.red}11`, border:`1px solid ${em.status==="dispatched"?T.green:T.red}33`, marginBottom:14 }}>
              {em.status==="dispatched"
                ? <div style={{ color:T.green, fontSize:13, fontWeight:700 }}>✅ {em.accepted_by} — الإسعاف في الطريق</div>
                : <div style={{ color:T.red, fontSize:13, fontWeight:700, animation:"blink 1s infinite" }}>⚠️ لم تقبل أي مستشفى! تدخل يدوي مطلوب الآن</div>
              }
            </div>
            <div style={{ display:"flex", gap:8 }}>
              {em.status==="searching"&&<Btn variant="danger" style={{flex:1,justifyContent:"center"}} icon="🏥">إسناد يدوي فوري</Btn>}
              <Btn variant="primary" icon="📍">تتبع الخريطة</Btn>
              <Btn variant="ghost" icon="📋">تفاصيل</Btn>
            </div>
          </Card>
        ))}
      </div>
      {/* Override Panel */}
      <Card accent={T.orange}>
        <h3 style={{ color:T.orange, margin:"0 0 18px", fontSize:15 }}>⚡ تجاوز التوجيه التلقائي — إسناد يدوي مباشر</h3>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <FormRow label="موقع المريض"><Input placeholder="العنوان أو الإحداثيات" value="" onChange={()=>{}} full /></FormRow>
          <FormRow label="نوع الطوارئ">
            <Sel options={[{value:"",label:"اختر"},{value:"cardiac",label:"🫀 قلبية"},{value:"trauma",label:"🩹 إصابة/حادث"},{value:"stroke",label:"🧠 جلطة دماغية"},{value:"breathing",label:"🫁 صعوبة تنفس"},{value:"other",label:"أخرى"}]} value="" onChange={()=>{}} />
          </FormRow>
          <FormRow label="المستشفى المختار">
            <Sel options={[{value:"",label:"اختر مستشفى"},...MOCK.providers.filter(p=>p.type==="Hospital").map(p=>({value:p.id,label:p.name}))]} value="" onChange={()=>{}} />
          </FormRow>
          <FormRow label="سبب التجاوز"><Input placeholder="سبب الإسناد اليدوي..." value="" onChange={()=>{}} full /></FormRow>
        </div>
        <Btn variant="danger" icon="🚨">تفعيل الطوارئ وإرسال الإسعاف الآن</Btn>
      </Card>
      <Modal open={manualModal} onClose={()=>setManualModal(false)} title="إرسال إسعاف يدوي جديد" width={500}>
        <FormRow label="موقع المريض" required><Input placeholder="العنوان التفصيلي" value="" onChange={()=>{}} full /></FormRow>
        <FormRow label="نوع الحالة" required><Sel options={[{value:"",label:"اختر"},{value:"cardiac",label:"🫀 قلبية"},{value:"trauma",label:"🩹 إصابة"},{value:"stroke",label:"🧠 جلطة"},{value:"breathing",label:"🫁 تنفس"},{value:"other",label:"أخرى"}]} value="" onChange={()=>{}} /></FormRow>
        <FormRow label="المستشفى" required><Sel options={[{value:"",label:"اختر مستشفى"},...MOCK.providers.filter(p=>p.type==="Hospital").map(p=>({value:p.id,label:p.name}))]} value="" onChange={()=>{}} /></FormRow>
        <FormRow label="رقم الإسعاف"><Input placeholder="AMB-XXX (اختياري)" value="" onChange={()=>{}} /></FormRow>
        <Divider />
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
          <Btn variant="ghost" onClick={()=>setManualModal(false)}>إلغاء</Btn>
          <Btn variant="danger" icon="🚨">إرسال الإسعاف الآن</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ── KILL SWITCHES ───────────────────────────────────────────
const KillSwitches = () => {
  const [switches, setSwitches] = useState(MOCK.kill_switches);
  const [confirm, setConfirm] = useState(null);
  const toggle = (sw) => {
    if (sw.danger) { setConfirm(sw); return; }
    setSwitches(prev=>prev.map(s=>s.id===sw.id?{...s,value:!s.value}:s));
  };
  return (
    <div>
      <SectionHeader title="🔌 Kill Switches — التحكم الشامل الفوري" subtitle="إيقاف وتشغيل أي ميزة في النظام في ثوانٍ" />
      <div style={{ background:`${T.red}11`, border:`1px solid ${T.red}33`, borderRadius:12, padding:16, marginBottom:24 }}>
        <div style={{ color:T.red, fontWeight:700, fontSize:14, marginBottom:6 }}>⚠️ تحذير: هذه التغييرات تُطبَّق فوراً على جميع المستخدمين</div>
        <div style={{ color:T.textMuted, fontSize:13, lineHeight:1.8 }}>المفاتيح باللون الأحمر تحتاج تأكيداً إضافياً. كل تغيير يُسجَّل في سجل الإجراءات (Audit Log) مع اسم الأدمن والوقت.</div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        {switches.map(sw=>(
          <Card key={sw.id} accent={sw.value?(sw.danger?T.orange:T.green):T.red}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:6 }}>
                  <span style={{ color:T.text, fontWeight:700, fontSize:14 }}>{sw.name}</span>
                  {sw.danger&&<Badge color={T.red}>⚠️ خطر عالٍ</Badge>}
                </div>
                <div style={{ color:T.textMuted, fontSize:12, lineHeight:1.7, marginBottom:8 }}>{sw.description}</div>
                <div style={{ fontSize:12 }}>
                  الحالة الحالية: <span style={{ color:sw.value?T.green:T.red, fontWeight:700 }}>{sw.value?"مفعّل ✅":"موقوف 🔴"}</span>
                </div>
              </div>
              <div style={{ marginRight:16, marginTop:4 }}>
                <Toggle value={sw.value} onChange={()=>toggle(sw)} />
              </div>
            </div>
          </Card>
        ))}
      </div>
      <ConfirmModal open={!!confirm} onClose={()=>setConfirm(null)} danger
        title={`تأكيد ${confirm?.value?"إيقاف":"تفعيل"}: ${confirm?.name}`}
        message={`أنت على وشك ${confirm?.value?"إيقاف":"تفعيل"} "${confirm?.name}". هذا الإجراء يؤثر فوراً على جميع المستخدمين. هل أنت متأكد تماماً؟`}
        onConfirm={()=>setSwitches(prev=>prev.map(s=>s.id===confirm?.id?{...s,value:!s.value}:s))}
      />
    </div>
  );
};

// ── PROVIDER APPROVAL (Full KYC Workflow) ───────────────────
const ProviderApproval = () => {
  const [sel, setSel] = useState(null);
  const [rejectModal, setRejectModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [reason, setReason] = useState("");
  const [commissionVal, setCommissionVal] = useState("");

  const docBadge = (val) => ({
    "✅": <Badge color={T.green}>✅ مؤكد</Badge>,
    "⚠️": <Badge color={T.orange}>⚠️ ناقص</Badge>,
    null: <Badge color={T.red}>❌ مفقود</Badge>,
  }[val]);

  return (
    <div>
      <SectionHeader title="✅ نظام موافقة المزودين (KYC كامل)" subtitle={`${MOCK.pending_approvals.length} طلبات تنتظر المراجعة`} actions={[
        <Btn key="ba" variant="success">✅ موافقة جماعية</Btn>,
        <Btn key="br" variant="danger">❌ رفض جماعي</Btn>,
      ]} />
      <div style={{ display:"grid", gridTemplateColumns:sel?"1fr 1fr":"1fr", gap:20 }}>
        {/* List */}
        <Card>
          {MOCK.pending_approvals.map(p=>(
            <div key={p.id} onClick={()=>setSel(p)} style={{ padding:16, borderRadius:12, border:`1px solid ${sel?.id===p.id?`${T.accent}44`:T.border}`, background:sel?.id===p.id?`${T.accent}06`:"transparent", cursor:"pointer", marginBottom:12, transition:"all .2s" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                <div>
                  <div style={{ color:T.text, fontWeight:800, fontSize:14, marginBottom:4 }}>{p.name}</div>
                  <div style={{ color:T.textMuted, fontSize:12 }}>{p.type} · {p.city} · تقدّم: {p.submitted}</div>
                  {p.specialty&&<div style={{ color:T.accent, fontSize:12 }}>{p.specialty} — {p.degree}</div>}
                </div>
                <div style={{ textAlign:"center" }}>
                  <div style={{ color:p.score>=80?T.green:p.score>=60?T.orange:T.red, fontSize:24, fontWeight:900, fontFamily:"monospace" }}>{p.score}</div>
                  <div style={{ color:T.textMuted, fontSize:10 }}>نقاط</div>
                </div>
              </div>
              {/* Doc Status */}
              <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:8 }}>
                {Object.entries(p.docs).map(([k,v])=>(
                  <div key={k} style={{ display:"flex", gap:4, alignItems:"center" }}>
                    <span style={{ color:T.textMuted, fontSize:10 }}>{k}:</span>
                    {docBadge(v)}
                  </div>
                ))}
              </div>
              {!p.iban_verified&&<div style={{ color:T.red, fontSize:11, fontWeight:700, marginBottom:6 }}>⚠️ IBAN غير مؤكد — لا تُوافق قبل التحقق!</div>}
              <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                {p.services.map(s=><Badge key={s} color={T.purple}>{s}</Badge>)}
              </div>
            </div>
          ))}
        </Card>
        {/* Detail Panel */}
        {sel&&(
          <Card accent={T.accent}>
            <h3 style={{ color:T.accent, marginBottom:18, fontSize:16, fontWeight:800 }}>مراجعة تفصيلية: {sel.name}</h3>
            <div style={{ background:T.surface2, borderRadius:10, padding:14, marginBottom:16 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                {[["النوع",sel.type],["المدينة",sel.city],["التواصل",sel.contact],["العمولة المقترحة",`${sel.commission_proposed}%`],["التخصص",sel.specialty||"—"],["الدرجة العلمية",sel.degree||"—"]].map(([k,v])=>(
                  <div key={k}><div style={{ color:T.textMuted, fontSize:11, marginBottom:2 }}>{k}</div><div style={{ color:T.text, fontSize:13, fontWeight:600 }}>{v}</div></div>
                ))}
              </div>
            </div>
            {/* Doc Review */}
            <h4 style={{ color:T.textMuted, fontSize:12, marginBottom:10, fontWeight:700 }}>مراجعة الوثائق الرسمية:</h4>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:16 }}>
              {Object.entries(sel.docs).map(([key,val])=>(
                <div key={key} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 12px", background:T.surface2, borderRadius:8 }}>
                  <span style={{ color:T.text, fontSize:12 }}>{key}</span>
                  <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                    {docBadge(val)}
                    <Btn small variant="ghost">📄 عرض</Btn>
                  </div>
                </div>
              ))}
            </div>
            {/* Selective Service Approval */}
            <h4 style={{ color:T.textMuted, fontSize:12, marginBottom:10, fontWeight:700 }}>موافقة انتقائية على الخدمات:</h4>
            {sel.services.map(s=>(
              <div key={s} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:`1px solid ${T.border}` }}>
                <span style={{ color:T.text, fontSize:13 }}>{s}</span>
                <div style={{ display:"flex", gap:6 }}>
                  <Btn small variant="success">✅ موافقة</Btn>
                  <Btn small variant="danger">❌ رفض</Btn>
                </div>
              </div>
            ))}
            {/* Commission Override */}
            <div style={{ marginTop:16, padding:14, background:T.surface2, borderRadius:10 }}>
              <div style={{ color:T.textMuted, fontSize:12, marginBottom:8 }}>تعديل نسبة العمولة (الافتراضية: {sel.commission_proposed}%)</div>
              <div style={{ display:"flex", gap:8 }}>
                <Input type="number" value={commissionVal||sel.commission_proposed} onChange={setCommissionVal} />
                <Btn variant="primary">تطبيق</Btn>
              </div>
            </div>
            {!sel.iban_verified&&(
              <div style={{ marginTop:12, padding:12, background:`${T.red}11`, border:`1px solid ${T.red}33`, borderRadius:10 }}>
                <div style={{ color:T.red, fontWeight:700 }}>⚠️ تحذير: IBAN غير مؤكد</div>
                <div style={{ color:T.textMuted, fontSize:12, marginTop:4 }}>يجب التحقق من IBAN وتطابقه مع السجل التجاري أو ترخيص SCFHS قبل الموافقة</div>
              </div>
            )}
            <Divider />
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              <Btn variant="success" style={{flex:1,justifyContent:"center"}} disabled={!sel.iban_verified}>✅ موافقة كاملة وتفعيل</Btn>
              <Btn variant="warning" onClick={()=>setEditModal(true)}>📝 طلب تعديلات</Btn>
              <Btn variant="danger" onClick={()=>setRejectModal(true)}>❌ رفض</Btn>
            </div>
            {!sel.iban_verified&&<div style={{ color:T.red, fontSize:11, marginTop:8, textAlign:"center" }}>⚠️ الموافقة معطّلة حتى يتم التحقق من IBAN</div>}
          </Card>
        )}
      </div>
      {/* Reject Modal */}
      <Modal open={rejectModal} onClose={()=>setRejectModal(false)} title="سبب رفض المزود" width={460}>
        <FormRow label="سبب الرفض (سيُرسل للمزود)" required><Textarea value={reason} onChange={setReason} placeholder="اكتب سبب الرفض بوضوح..." rows={4} /></FormRow>
        <FormRow label="هل يُسمح بإعادة التقديم؟">
          <Sel options={[{value:"yes",label:"نعم — بعد تصحيح المستندات"},{value:"no",label:"لا — رفض نهائي ودائم"}]} value="yes" onChange={()=>{}} />
        </FormRow>
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:16 }}>
          <Btn variant="ghost" onClick={()=>setRejectModal(false)}>إلغاء</Btn>
          <Btn variant="danger" onClick={()=>setRejectModal(false)} icon="❌">إرسال الرفض</Btn>
        </div>
      </Modal>
      {/* Request Edit Modal */}
      <Modal open={editModal} onClose={()=>setEditModal(false)} title="طلب تعديلات من المزود" width={460}>
        <div style={{ color:T.textMuted, fontSize:13, marginBottom:14 }}>حدد ما يجب على المزود تعديله أو إضافته:</div>
        {["السجل التجاري CR","IBAN البنكي وتطابقه","ترخيص هيئة التخصصات SCFHS","صور المنشأة","نطاق الخدمات وأسعارها","معلومات التأمين","معلومات وسيلة النقل"].map(item=>(
          <label key={item} style={{ display:"flex", gap:8, alignItems:"center", marginBottom:10, cursor:"pointer" }}>
            <input type="checkbox" />
            <span style={{ color:T.text, fontSize:13 }}>{item}</span>
          </label>
        ))}
        <FormRow label="ملاحظات إضافية"><Textarea placeholder="تفاصيل إضافية..." value="" onChange={()=>{}} rows={3} /></FormRow>
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:16 }}>
          <Btn variant="ghost" onClick={()=>setEditModal(false)}>إلغاء</Btn>
          <Btn variant="warning" onClick={()=>setEditModal(false)} icon="📝">إرسال طلب التعديل</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ── SUB-ACCOUNTS ────────────────────────────────────────────
const SubAccounts = () => {
  const [modal, setModal] = useState(false);
  const [filter, setFilter] = useState("all");
  const roleLabels = { doctor:"طبيب", insurance_officer:"موظف تأمين", lab_tech:"فني مختبر", nurse:"ممرض/ممرضة", receptionist:"موظف استقبال" };
  const roleColors = { doctor:T.accent, insurance_officer:T.gold, lab_tech:T.teal, nurse:T.pink, receptionist:T.purple };
  const filtered = filter==="all" ? MOCK.sub_accounts : MOCK.sub_accounts.filter(s=>s.parent_id===filter);
  return (
    <div>
      <SectionHeader title="🏢 الحسابات الفرعية (Sub-Accounts)" subtitle={`${MOCK.sub_accounts.length} حساب فرعي نشط`} actions={[
        <Btn key="a" variant="success" onClick={()=>setModal(true)} icon="＋">إنشاء حساب فرعي</Btn>,
        <Btn key="e" variant="ghost" icon="📤">تصدير</Btn>,
      ]} />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:20 }}>
        <StatCard label="إجمالي الحسابات" value={MOCK.sub_accounts.length} color={T.accent} icon="🏢" />
        <StatCard label="أطباء" value={MOCK.sub_accounts.filter(s=>s.role==="doctor").length} color={T.purple} icon="👨‍⚕️" />
        <StatCard label="موظفو تأمين" value={MOCK.sub_accounts.filter(s=>s.role==="insurance_officer").length} color={T.gold} icon="🛡️" />
        <StatCard label="فنيو مختبر" value={MOCK.sub_accounts.filter(s=>s.role==="lab_tech").length} color={T.teal} icon="🧪" />
      </div>
      <Card style={{ marginBottom:14 }}>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {[{id:"all",label:"الكل"},...MOCK.providers.filter(p=>p.sub_accounts>0).map(p=>({id:p.id,label:p.name}))].map(f=>(
            <button key={f.id} onClick={()=>setFilter(f.id)} style={{ padding:"6px 16px", borderRadius:8, fontSize:12, fontFamily:"'Cairo',sans-serif", cursor:"pointer", background:filter===f.id?`${T.accent}22`:"transparent", color:filter===f.id?T.accent:T.textMuted, border:`1px solid ${filter===f.id?`${T.accent}44`:T.border}` }}>{f.label}</button>
          ))}
        </div>
      </Card>
      <Card>
        <Table cols={[
          {key:"id",label:"ID",render:r=><span style={{color:T.textMuted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"parent",label:"المنشأة الأم",render:r=><span style={{color:T.accent,fontSize:12}}>{r.parent_provider}</span>},
          {key:"name",label:"الاسم",render:r=><span style={{color:T.text,fontWeight:700}}>{r.name}</span>},
          {key:"role",label:"الدور",render:r=><Badge color={roleColors[r.role]}>{roleLabels[r.role]}</Badge>},
          {key:"specialty",label:"التخصص/القسم",render:r=><span style={{color:T.textMuted}}>{r.specialty||"—"}</span>},
          {key:"email",label:"البريد",render:r=><span style={{color:T.textMuted,fontSize:12}}>{r.email}</span>},
          {key:"orders_today",label:"طلبات اليوم",render:r=><Badge color={T.green}>{r.orders_today}</Badge>},
          {key:"status",label:"الحالة",render:r=><StatusBadge status={r.status}/>},
        ]} data={filtered} onRowAction={r=><>
          <Btn small variant="primary">تعديل</Btn>
          <Btn small variant="ghost">إعادة كلمة المرور</Btn>
          <Btn small variant="danger">تعليق</Btn>
        </>} />
      </Card>
      <Modal open={modal} onClose={()=>setModal(false)} title="إنشاء حساب فرعي جديد" width={560}>
        <FormRow label="المنشأة الأم" required>
          <Sel options={MOCK.providers.map(p=>({value:p.id,label:p.name}))} value="" onChange={()=>{}} />
        </FormRow>
        <FormRow label="دور الحساب الفرعي" required>
          <Sel options={[{value:"",label:"اختر الدور"},{value:"doctor",label:"👨‍⚕️ طبيب"},{value:"insurance_officer",label:"🛡️ موظف تأمين"},{value:"lab_tech",label:"🧪 فني مختبر"},{value:"nurse",label:"💉 ممرض/ممرضة"},{value:"receptionist",label:"📞 موظف استقبال"}]} value="" onChange={()=>{}} />
        </FormRow>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <FormRow label="الاسم الكامل" required><Input placeholder="الاسم الكامل" value="" onChange={()=>{}} full /></FormRow>
          <FormRow label="البريد الإلكتروني" required><Input type="email" placeholder="email@example.com" value="" onChange={()=>{}} full /></FormRow>
          <FormRow label="التخصص / القسم"><Input placeholder="باطنية / تحاليل / تمريض..." value="" onChange={()=>{}} full /></FormRow>
          <FormRow label="رقم SCFHS (إن وجد)"><Input placeholder="SCFHS-XXXX-XXXX" value="" onChange={()=>{}} full /></FormRow>
        </div>
        <div style={{ background:`${T.accent}11`, border:`1px solid ${T.accent}33`, borderRadius:10, padding:12, marginBottom:16 }}>
          <div style={{ color:T.accent, fontSize:13, fontWeight:700, marginBottom:4 }}>📧 آلية الإنشاء التلقائي</div>
          <div style={{ color:T.textMuted, fontSize:12, lineHeight:1.7 }}>سيُنشئ النظام Sub-ID فريد + كلمة مرور عشوائية، ويُرسلهما فوراً للبريد المحدد. يستطيع الطبيب تسجيل الدخول بهما في تطبيق نبض بلس (إصدار المزود).</div>
        </div>
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>إلغاء</Btn>
          <Btn variant="success" icon="🏢">إنشاء وإرسال البيانات</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ── AUTO-NOTIFICATIONS ENGINE ────────────────────────────────
const AutoNotifications = () => {
  const [rules, setRules] = useState(MOCK.auto_notification_rules);
  const [modal, setModal] = useState(false);
  const [editRule, setEditRule] = useState(null);
  const targetColors = { patient:T.accent, provider:T.purple };

  return (
    <div>
      <SectionHeader title="🤖 محرك الإشعارات التلقائية" subtitle="إدارة كاملة للإشعارات المُشروطة والمُجدولة" actions={[
        <Btn key="a" variant="success" onClick={()=>{ setEditRule(null); setModal(true); }} icon="＋">قاعدة جديدة</Btn>,
        <Btn key="e" variant="ghost" icon="📊">تقرير الأداء</Btn>,
      ]} />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:24 }}>
        <StatCard label="قواعد نشطة" value={rules.filter(r=>r.active).length} color={T.green} icon="✅" />
        <StatCard label="مُرسل اليوم" value={rules.reduce((a,r)=>a+r.sent_today,0)} color={T.accent} icon="📤" />
        <StatCard label="قواعد موقوفة" value={rules.filter(r=>!r.active).length} color={T.red} icon="⏸️" />
        <StatCard label="معدل التحويل" value="34%" color={T.gold} icon="🎯" />
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        {rules.map(rule=>(
          <Card key={rule.id} accent={rule.active?T.green:T.border}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
              <div style={{ flex:1 }}>
                <div style={{ color:T.text, fontWeight:700, fontSize:14, marginBottom:6 }}>{rule.title}</div>
                <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:8 }}>
                  <Badge color={targetColors[rule.target]}>{rule.target==="patient"?"👤 للمريض":"🏥 للمزود"}</Badge>
                  <Badge color={T.textMuted}>{rule.channel.toUpperCase()}</Badge>
                  <Badge color={T.purple}>{rule.trigger}</Badge>
                </div>
              </div>
              <Toggle value={rule.active} onChange={v=>setRules(prev=>prev.map(r=>r.id===rule.id?{...r,active:v}:r))} />
            </div>
            <div style={{ background:T.surface2, borderRadius:8, padding:10, marginBottom:10 }}>
              <div style={{ color:T.textMuted, fontSize:11, marginBottom:4 }}>نص الرسالة:</div>
              <div style={{ color:T.text, fontSize:12, lineHeight:1.6 }}>{rule.body}</div>
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ color:T.textMuted, fontSize:12 }}>
                ⏱️ {rule.delay} · 📤 مُرسل اليوم: <span style={{ color:T.green, fontFamily:"monospace", fontWeight:700 }}>{rule.sent_today}</span>
              </div>
              <div style={{ display:"flex", gap:6 }}>
                <Btn small variant="primary" onClick={()=>{ setEditRule(rule); setModal(true); }}>تعديل</Btn>
                <Btn small variant="danger">حذف</Btn>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <Modal open={modal} onClose={()=>{ setModal(false); setEditRule(null); }} title={editRule?"تعديل قاعدة إشعار":"قاعدة إشعار تلقائي جديدة"} width={620}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <FormRow label="حدث التشغيل (Trigger)" required>
            <Sel options={[{value:"",label:"اختر الحدث"},{value:"cart_abandoned",label:"سلة متروكة"},{value:"booking_incomplete",label:"حجز غير مكتمل"},{value:"prescription_issued",label:"وصفة طبية صدرت"},{value:"lab_results_ready",label:"نتائج تحاليل جاهزة"},{value:"appointment_reminder_24h",label:"تذكير موعد 24ساعة"},{value:"appointment_reminder_1h",label:"تذكير موعد ساعة"},{value:"order_confirmed",label:"تأكيد طلب"},{value:"provider_new_order",label:"طلب جديد للمزود"},{value:"review_request",label:"طلب تقييم"},{value:"wallet_low",label:"رصيد منخفض"},{value:"license_expiring_30d",label:"ترخيص ينتهي قريباً"},{value:"medicine_shortage_alert",label:"تحذير نقص دواء"}]} value={editRule?.trigger||""} onChange={()=>{}} />
          </FormRow>
          <FormRow label="المستهدف">
            <Sel options={[{value:"patient",label:"👤 المريض"},{value:"provider",label:"🏥 المزود"},{value:"both",label:"كلاهما"}]} value={editRule?.target||"patient"} onChange={()=>{}} />
          </FormRow>
          <FormRow label="قنوات الإرسال">
            <Sel options={[{value:"push",label:"Push فقط"},{value:"sms",label:"SMS فقط"},{value:"push+sms",label:"Push + SMS"},{value:"push+email",label:"Push + Email"},{value:"all",label:"كل القنوات"}]} value={editRule?.channel||"push"} onChange={()=>{}} />
          </FormRow>
          <FormRow label="التأخير بعد الحدث">
            <Input placeholder="مثال: 30 دقيقة / فوري / 24 ساعة قبل" value={editRule?.delay||""} onChange={()=>{}} full />
          </FormRow>
        </div>
        <FormRow label="عنوان الإشعار" required><Input placeholder="عنوان الإشعار..." value={editRule?.title||""} onChange={()=>{}} full /></FormRow>
        <FormRow label="نص الرسالة" required><Textarea placeholder="نص الإشعار..." value={editRule?.body||""} onChange={()=>{}} /></FormRow>
        <div style={{ background:`${T.accent}11`, border:`1px solid ${T.accent}33`, borderRadius:10, padding:12, marginBottom:16 }}>
          <div style={{ color:T.accent, fontSize:12, fontWeight:700, marginBottom:6 }}>🔧 متغيرات ديناميكية:</div>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            {["{{patient_name}}","{{doctor_name}}","{{service_type}}","{{appointment_time}}","{{order_id}}","{{medicine_name}}","{{amount}}","{{eta}}","{{provider_name}}"].map(v=>(
              <span key={v} style={{ background:T.surface2, color:T.teal, fontFamily:"monospace", fontSize:11, padding:"2px 8px", borderRadius:4, cursor:"pointer" }}>{v}</span>
            ))}
          </div>
        </div>
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
          <Btn variant="ghost" onClick={()=>{ setModal(false); setEditRule(null); }}>إلغاء</Btn>
          <Btn variant="success" icon="✅">حفظ القاعدة</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ── NOTIFICATIONS MANAGER ────────────────────────────────────
const NotificationsManager = () => {
  const [modal, setModal] = useState(false);
  const [tab, setTab] = useState("history");
  const [targetType, setTargetType] = useState("all");
  return (
    <div>
      <SectionHeader title="📱 مدير الإشعارات اليدوية" subtitle="إرسال إشعارات مخصصة لأي مستخدم أو مجموعة" actions={[
        <Btn key="n" variant="success" onClick={()=>setModal(true)} icon="📤">إشعار جديد</Btn>,
      ]} />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:20 }}>
        <StatCard label="مُرسل اليوم" value="2,847" color={T.green} icon="📤" />
        <StatCard label="معدل الفتح" value="68%" color={T.accent} icon="👁️" />
        <StatCard label="SMS مُرسل" value="342" color={T.gold} icon="📱" />
        <StatCard label="معدل التحويل" value="12%" color={T.purple} icon="🎯" />
      </div>
      <div style={{ display:"flex", gap:8, marginBottom:20 }}>
        {[{v:"history",l:"📋 السجل"},{v:"settings",l:"⚙️ القنوات"},{v:"templates",l:"📝 القوالب"}].map(t=>(
          <button key={t.v} onClick={()=>setTab(t.v)} style={{ padding:"8px 20px", borderRadius:8, fontSize:13, fontFamily:"'Cairo',sans-serif", cursor:"pointer", background:tab===t.v?`${T.accent}22`:"transparent", color:tab===t.v?T.accent:T.textMuted, border:`1px solid ${tab===t.v?`${T.accent}44`:T.border}` }}>{t.l}</button>
        ))}
      </div>
      {tab==="history"&&<Card>
        <Table cols={[
          {key:"id",label:"ID",render:r=><span style={{color:T.textMuted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"title",label:"العنوان",render:r=><span style={{color:T.text,fontWeight:700}}>{r.title}</span>},
          {key:"target",label:"المستهدف",render:r=><Badge color={T.purple}>{r.target}</Badge>},
          {key:"channel",label:"القناة",render:r=><Badge color={T.accent}>{r.channel.toUpperCase()}</Badge>},
          {key:"sent",label:"مُرسل",render:r=><span style={{color:T.text,fontFamily:"monospace"}}>{r.sent.toLocaleString()}</span>},
          {key:"opened",label:"مفتوح",render:r=><span style={{color:T.green,fontFamily:"monospace"}}>{r.opened.toLocaleString()} ({r.ctr})</span>},
          {key:"status",label:"الحالة",render:r=><StatusBadge status={r.status}/>},
        ]} data={MOCK.notifications_history} onRowAction={()=><Btn small variant="ghost">تفاصيل</Btn>} />
      </Card>}
      {tab==="settings"&&<Card>
        <h3 style={{ color:T.text, marginBottom:20, fontSize:15, fontWeight:700 }}>إعدادات القنوات</h3>
        {[{name:"Push Notifications",status:true,provider:"Firebase FCM"},{name:"SMS",status:true,provider:"Unifonic"},{name:"Email",status:true,provider:"SendGrid"},{name:"WhatsApp Business",status:false,provider:"360Dialog"}].map(c=>(
          <div key={c.name} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 0", borderBottom:`1px solid ${T.border}` }}>
            <div>
              <div style={{ color:T.text, fontWeight:700, fontSize:14 }}>{c.name}</div>
              <div style={{ color:T.textMuted, fontSize:12, marginTop:2 }}>مزود: <span style={{ color:T.accent }}>{c.provider}</span></div>
            </div>
            <div style={{ display:"flex", gap:12, alignItems:"center" }}>
              <Toggle value={c.status} onChange={()=>{}} />
              <Btn small variant="ghost">⚙️ إعداد</Btn>
            </div>
          </div>
        ))}
      </Card>}
      {tab==="templates"&&<Card style={{ textAlign:"center", padding:60 }}>
        <div style={{ fontSize:40, marginBottom:12 }}>📝</div>
        <div style={{ color:T.text, fontSize:15, fontWeight:700, marginBottom:8 }}>قوالب الإشعارات</div>
        <Btn variant="success" style={{ margin:"0 auto" }} icon="＋">إنشاء قالب جديد</Btn>
      </Card>}
      {/* Send Modal */}
      <Modal open={modal} onClose={()=>setModal(false)} title="إرسال إشعار جديد" width={620}>
        <FormRow label="المستلمون" required>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:10 }}>
            {[{v:"all",l:"🌍 الكل"},{v:"all_patients",l:"👥 كل المرضى"},{v:"all_providers",l:"🏥 كل المزودين"},{v:"specific_users",l:"👤 مستخدمين محددين"},{v:"city",l:"📍 مدينة محددة"},{v:"service_type",l:"⚕️ نوع خدمة"}].map(t=>(
              <button key={t.v} onClick={()=>setTargetType(t.v)} style={{ padding:"6px 14px", borderRadius:8, fontSize:12, fontFamily:"'Cairo',sans-serif", cursor:"pointer", background:targetType===t.v?`${T.accent}22`:"transparent", color:targetType===t.v?T.accent:T.textMuted, border:`1px solid ${targetType===t.v?`${T.accent}44`:T.border}` }}>{t.l}</button>
            ))}
          </div>
          {targetType==="specific_users"&&<Input placeholder="أدخل أرقام الجوال أو IDs مفصولة بفاصلة" value="" onChange={()=>{}} full />}
          {targetType==="city"&&<Sel options={[{value:"riyadh",label:"الرياض"},{value:"jeddah",label:"جدة"},{value:"dammam",label:"الدمام"},{value:"mecca",label:"مكة"},{value:"medina",label:"المدينة المنورة"}]} value="riyadh" onChange={()=>{}} />}
        </FormRow>
        <FormRow label="قنوات الإرسال" required>
          <div style={{ display:"flex", gap:16 }}>
            {["Push","SMS","Email","WhatsApp"].map(ch=>(
              <label key={ch} style={{ display:"flex", gap:6, alignItems:"center", cursor:"pointer" }}>
                <input type="checkbox" defaultChecked={ch==="Push"} />
                <span style={{ color:T.text, fontSize:13 }}>{ch}</span>
              </label>
            ))}
          </div>
        </FormRow>
        <FormRow label="عنوان الإشعار (عربي)" required><Input placeholder="عنوان الإشعار..." value="" onChange={()=>{}} full /></FormRow>
        <FormRow label="نص الرسالة (عربي)" required><Textarea placeholder="نص الإشعار..." value="" onChange={()=>{}} /></FormRow>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <FormRow label="اللغة"><Sel options={[{value:"ar",label:"عربي فقط"},{value:"en",label:"English only"},{value:"both",label:"الاثنان"}]} value="ar" onChange={()=>{}} /></FormRow>
          <FormRow label="الجدولة"><Sel options={[{value:"now",label:"⚡ إرسال الآن"},{value:"scheduled",label:"🕐 جدولة لوقت محدد"}]} value="now" onChange={()=>{}} /></FormRow>
        </div>
        <Divider />
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>إلغاء</Btn>
          <Btn variant="primary" icon="👁️">معاينة</Btn>
          <Btn variant="success" icon="📤">إرسال الآن</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ── MARKET SHORTAGE ─────────────────────────────────────────
const MarketShortage = () => (
  <div>
    <SectionHeader title="⚠️ نقص الأدوية في السوق" subtitle="إدارة بلاغات نقص الأدوية وتحذيرات المرضى" actions={[<Btn key="r" variant="primary" icon="🔄">تحديث</Btn>]} />
    <div style={{ background:`${T.orange}11`, border:`1px solid ${T.orange}33`, borderRadius:12, padding:14, marginBottom:20 }}>
      <div style={{ color:T.orange, fontSize:13, fontWeight:700, marginBottom:4 }}>كيف يعمل النظام؟</div>
      <div style={{ color:T.textMuted, fontSize:13, lineHeight:1.8 }}>
        الصيدلي يُبلّغ عن نقص دواء ← الأدمن يُراجع ويُؤكد ← النظام يُظهر تحذيراً للمرضى عند البحث عن الدواء ← اقتراح البدائل تلقائياً
      </div>
    </div>
    <Card>
      <Table cols={[
        {key:"id",label:"ID",render:r=><span style={{color:T.textMuted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
        {key:"medicine_name",label:"الدواء",render:r=><span style={{color:T.text,fontWeight:700}}>{r.medicine_name}</span>},
        {key:"reporter",label:"أبلغ عنه",render:r=><Badge color={T.purple}>{r.reporter}</Badge>},
        {key:"reported_at",label:"وقت البلاغ",render:r=><span style={{color:T.textMuted,fontSize:12}}>{new Date(r.reported_at).toLocaleString("ar-SA")}</span>},
        {key:"confirmed",label:"تأكيد الأدمن",render:r=><Toggle value={r.confirmed} onChange={()=>{}} />},
        {key:"warning_shown",label:"تحذير للمرضى",render:r=><Toggle value={r.warning_shown} onChange={()=>{}} />},
        {key:"alternatives",label:"البدائل المقترحة",render:r=><div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{r.alternatives.map(a=><Badge key={a} color={T.teal}>{a}</Badge>)}</div>},
      ]} data={MOCK.market_shortage} onRowAction={r=><>
        {!r.confirmed&&<Btn small variant="warning">تأكيد النقص</Btn>}
        <Btn small variant="primary">تعديل البدائل</Btn>
        <Btn small variant="danger">إغلاق البلاغ</Btn>
      </>} />
    </Card>
  </div>
);

// ── B2B SUPPLY REQUESTS ─────────────────────────────────────
const B2BSupply = () => {
  const [drawer, setDrawer] = useState(null);
  const methodIcons = { voice:"🎤 صوتي (AI)", ocr:"📷 OCR (شيت)", manual:"✏️ يدوي" };
  return (
    <div>
      <SectionHeader title="🏭 طلبيات نواقص الصيدليات (B2B)" subtitle="استقبال ومعالجة طلبيات المستودع من الصيدليات" actions={[<Btn key="e" variant="ghost" icon="📤">تصدير</Btn>]} />
      <div style={{ background:`${T.accent}11`, border:`1px solid ${T.accent}33`, borderRadius:12, padding:14, marginBottom:20 }}>
        <div style={{ color:T.accent, fontSize:13, fontWeight:700, marginBottom:4 }}>آليات إدخال الطلبيات المدعومة:</div>
        <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
          <div style={{ color:T.textMuted, fontSize:13 }}>🎤 <strong style={{color:T.text}}>صوتي:</strong> يسجّل الصيدلي صوته والـ AI يحوّله لطلبية</div>
          <div style={{ color:T.textMuted, fontSize:13 }}>📷 <strong style={{color:T.text}}>OCR:</strong> يرفع صورة شيت النواقص والـ AI يقرأ الأصناف</div>
          <div style={{ color:T.textMuted, fontSize:13 }}>✏️ <strong style={{color:T.text}}>يدوي:</strong> إدخال الأصناف مباشرة</div>
        </div>
      </div>
      <Card>
        <Table cols={[
          {key:"id",label:"رقم الطلبية",render:r=><span style={{color:T.accent,fontFamily:"monospace"}}>{r.id}</span>},
          {key:"pharmacy",label:"الصيدلية",render:r=><span style={{color:T.text,fontWeight:700}}>{r.pharmacy}</span>},
          {key:"total_items",label:"الأصناف",render:r=><Badge color={T.purple}>{r.total_items} صنف</Badge>},
          {key:"input_method",label:"طريقة الإدخال",render:r=><Badge color={T.gold}>{methodIcons[r.input_method]}</Badge>},
          {key:"submitted",label:"وقت الإرسال",render:r=><span style={{color:T.textMuted,fontSize:12}}>{new Date(r.submitted).toLocaleString("ar-SA")}</span>},
          {key:"status",label:"الحالة",render:r=><StatusBadge status={r.status}/>},
          {key:"notes",label:"ملاحظات",render:r=><span style={{color:T.textMuted,fontSize:11}}>{r.notes}</span>},
        ]} data={MOCK.b2b_requests} onRowAction={r=><>
          <Btn small variant="primary" onClick={()=>setDrawer(r)}>مراجعة الطلبية</Btn>
          {r.status==="pending"&&<><Btn small variant="success">تأكيد</Btn><Btn small variant="danger">رفض</Btn></>}
        </>} />
      </Card>
      <Drawer open={!!drawer} onClose={()=>setDrawer(null)} title={`مراجعة الطلبية: ${drawer?.id}`}>
        {drawer&&<div>
          <div style={{ background:T.surface2, borderRadius:10, padding:14, marginBottom:18 }}>
            <div style={{ color:T.text, fontWeight:700, marginBottom:6 }}>{drawer.pharmacy}</div>
            <div style={{ color:T.textMuted, fontSize:12, marginBottom:8 }}>{drawer.notes}</div>
            <Badge color={T.gold}>{methodIcons[drawer.input_method]}</Badge>
          </div>
          <h4 style={{ color:T.textMuted, fontSize:12, marginBottom:12 }}>الأصناف المطلوبة (قابلة للتعديل):</h4>
          {drawer.items.map((item,i)=>(
            <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 12px", background:T.surface2, borderRadius:8, marginBottom:8 }}>
              <span style={{ color:T.text, fontSize:13, flex:1 }}>{item.name}</span>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <input type="number" defaultValue={item.qty} style={{ width:65, background:T.bg, border:`1px solid ${T.border}`, color:T.green, borderRadius:6, padding:"4px 8px", fontSize:12, fontFamily:"monospace", textAlign:"center" }} />
                <Badge color={T.textMuted}>{item.unit}</Badge>
              </div>
            </div>
          ))}
          <Btn small variant="success" style={{ marginBottom:16 }} icon="＋">إضافة صنف</Btn>
          <Divider />
          <FormRow label="ملاحظة للصيدلية"><Textarea placeholder="رسالة للصيدلية..." value="" onChange={()=>{}} rows={2} /></FormRow>
          <div style={{ display:"flex", gap:8 }}>
            <Btn variant="success" style={{flex:1,justifyContent:"center"}} icon="✅">تأكيد الطلبية</Btn>
            <Btn variant="warning">تعديل</Btn>
            <Btn variant="danger">رفض</Btn>
          </div>
        </div>}
      </Drawer>
    </div>
  );
};

// ── INSURANCE CLAIMS ─────────────────────────────────────────
const InsuranceClaims = () => {
  const [drawer, setDrawer] = useState(null);
  const [copayPercent, setCopayPercent] = useState("");
  return (
    <div>
      <SectionHeader title="🛡️ مطالبات التأمين" subtitle="مراجعة ومعالجة المطالبات التأمينية يدوياً" actions={[
        <Btn key="e" variant="ghost" icon="📤">تصدير</Btn>,
        <Btn key="r" variant="primary" icon="🔄">تحديث</Btn>,
      ]} />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:20 }}>
        <StatCard label="معلقة" value={MOCK.insurance_claims.filter(c=>c.status==="pending_manual").length} color={T.orange} icon="⏳" />
        <StatCard label="موافق عليها" value={MOCK.insurance_claims.filter(c=>c.status==="approved").length} color={T.green} icon="✅" />
        <StatCard label="مرفوضة" value={MOCK.insurance_claims.filter(c=>c.status==="rejected").length} color={T.red} icon="❌" />
        <StatCard label="إجمالي مُعالَج" value="23,450 ر" color={T.accent} icon="💰" />
      </div>
      <Card>
        <Table cols={[
          {key:"id",label:"رقم المطالبة",render:r=><span style={{color:T.accent,fontFamily:"monospace"}}>{r.id}</span>},
          {key:"patient",label:"المريض"},{key:"provider",label:"المزود"},
          {key:"service",label:"الخدمة",render:r=><span style={{color:T.text,fontSize:12}}>{r.service}</span>},
          {key:"insurance_co",label:"شركة التأمين",render:r=><Badge color={T.purple}>{r.insurance_co}</Badge>},
          {key:"category",label:"الفئة",render:r=><Badge color={T.gold}>{r.category}</Badge>},
          {key:"total_amount",label:"الإجمالي",render:r=><span style={{color:T.text,fontFamily:"monospace"}}>{r.total_amount} ر</span>},
          {key:"copay",label:"تحمل المريض",render:r=><span style={{color:T.orange,fontFamily:"monospace"}}>{r.patient_copay} ر ({r.copay_percent}%)</span>},
          {key:"status",label:"الحالة",render:r=><StatusBadge status={r.status}/>},
        ]} data={MOCK.insurance_claims} onRowAction={r=><Btn small variant="primary" onClick={()=>{ setDrawer(r); setCopayPercent(String(r.copay_percent)); }}>معالجة</Btn>} />
      </Card>
      <Drawer open={!!drawer} onClose={()=>setDrawer(null)} title={`معالجة المطالبة: ${drawer?.id}`} width={520}>
        {drawer&&<div>
          <div style={{ background:T.surface2, borderRadius:10, padding:14, marginBottom:18 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              {[["المريض",drawer.patient],["المزود",drawer.provider],["الخدمة",drawer.service],["شركة التأمين",drawer.insurance_co],["رقم البوليصة",drawer.policy],["الفئة التأمينية",drawer.category]].map(([k,v])=>(
                <div key={k}><div style={{ color:T.textMuted, fontSize:11, marginBottom:2 }}>{k}</div><div style={{ color:T.text, fontSize:13, fontWeight:600 }}>{v}</div></div>
              ))}
            </div>
          </div>
          {/* Financial Calculation Engine */}
          <Card accent={T.gold} style={{ marginBottom:16 }}>
            <h4 style={{ color:T.gold, margin:"0 0 14px", fontSize:14 }}>🧮 حسبة تحمل التأمين</h4>
            <div style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:`1px solid ${T.border}` }}>
              <span style={{ color:T.textMuted }}>إجمالي المبلغ</span>
              <span style={{ color:T.text, fontFamily:"monospace", fontWeight:700 }}>{drawer.total_amount} ريال</span>
            </div>
            <FormRow label="نسبة تحمل المريض (%)" hint="أدخل النسبة لحساب المبالغ تلقائياً">
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <Input type="number" value={copayPercent} onChange={setCopayPercent} />
                <span style={{ color:T.textMuted }}>%</span>
              </div>
            </FormRow>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginTop:12 }}>
              <div style={{ background:`${T.green}11`, border:`1px solid ${T.green}33`, borderRadius:10, padding:14, textAlign:"center" }}>
                <div style={{ color:T.green, fontSize:20, fontWeight:900, fontFamily:"monospace" }}>{Math.round(drawer.total_amount*(1-Number(copayPercent||drawer.copay_percent)/100))} ر</div>
                <div style={{ color:T.textMuted, fontSize:11, marginTop:4 }}>تغطي شركة التأمين</div>
              </div>
              <div style={{ background:`${T.orange}11`, border:`1px solid ${T.orange}33`, borderRadius:10, padding:14, textAlign:"center" }}>
                <div style={{ color:T.orange, fontSize:20, fontWeight:900, fontFamily:"monospace" }}>{Math.round(drawer.total_amount*Number(copayPercent||drawer.copay_percent)/100)} ر</div>
                <div style={{ color:T.textMuted, fontSize:11, marginTop:4 }}>يدفع المريض (Co-pay)</div>
              </div>
            </div>
          </Card>
          <FormRow label="قرار المطالبة" required>
            <Sel options={[{value:"",label:"اختر القرار"},{value:"full",label:"✅ موافقة كاملة على جميع الأصناف"},{value:"partial",label:"⚠️ موافقة جزئية (بعض الأصناف فقط)"},{value:"rejected",label:"❌ رفض المطالبة كاملاً"}]} value="" onChange={()=>{}} />
          </FormRow>
          <FormRow label="ملاحظة"><Textarea placeholder="ملاحظة للمطالبة..." value="" onChange={()=>{}} rows={2} /></FormRow>
          {drawer.status==="rejected"&&(
            <div style={{ background:`${T.red}11`, border:`1px solid ${T.red}33`, borderRadius:10, padding:12, marginBottom:16 }}>
              <div style={{ color:T.red, fontSize:13, fontWeight:700 }}>سبب الرفض السابق:</div>
              <div style={{ color:T.textMuted, fontSize:13, marginTop:4 }}>{drawer.rejection_reason}</div>
            </div>
          )}
          <Divider />
          <Btn variant="success" style={{ width:"100%", justifyContent:"center" }} icon="✅">إرسال القرار وإشعار المريض والمزود</Btn>
        </div>}
      </Drawer>
    </div>
  );
};

// ── COMPLIANCE MONITOR ───────────────────────────────────────
const Compliance = () => (
  <div>
    <SectionHeader title="⚠️ مراقبة الامتثال والتراخيص" subtitle="تتبع تواريخ انتهاء تراخيص المزودين" actions={[
      <Btn key="n" variant="warning" icon="📢">إشعار الجميع بالتجديد</Btn>,
      <Btn key="e" variant="ghost" icon="📊">تصدير تقرير</Btn>,
    ]} />
    <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:20 }}>
      <StatCard label="تراخيص سارية" value={MOCK.compliance.filter(c=>c.status==="valid").length} color={T.green} icon="✅" />
      <StatCard label="تنتهي خلال 30 يوم" value={MOCK.compliance.filter(c=>c.status==="expiring_soon").length} color={T.orange} icon="⚠️" />
      <StatCard label="منتهية الصلاحية!" value={MOCK.compliance.filter(c=>c.status==="expired").length} color={T.red} icon="❌" />
    </div>
    <Card>
      <Table cols={[
        {key:"provider",label:"المزود",render:r=><span style={{color:T.text,fontWeight:700}}>{r.provider}</span>},
        {key:"type",label:"نوع الترخيص",render:r=><Badge color={T.accent}>{r.type}</Badge>},
        {key:"number",label:"الرقم",render:r=><span style={{color:T.textMuted,fontFamily:"monospace",fontSize:12}}>{r.number}</span>},
        {key:"expiry",label:"تاريخ الانتهاء",render:r=><Badge color={r.status==="expired"?T.red:r.status==="expiring_soon"?T.orange:T.green}>{r.expiry}</Badge>},
        {key:"days_remaining",label:"الأيام المتبقية",render:r=>(
          <span style={{ color:r.days_remaining<0?T.red:r.days_remaining<30?T.orange:T.green, fontFamily:"monospace", fontWeight:700 }}>
            {r.days_remaining<0?`متأخر ${Math.abs(r.days_remaining)} يوم`:`${r.days_remaining} يوم`}
          </span>
        )},
        {key:"status",label:"الحالة",render:r=><StatusBadge status={r.status}/>},
      ]} data={MOCK.compliance} onRowAction={r=><>
        <Btn small variant="primary">تجديد</Btn>
        <Btn small variant="warning">إشعار المزود</Btn>
        {r.status==="expired"&&<Btn small variant="danger">إيقاف الخدمة</Btn>}
      </>} />
    </Card>
  </div>
);

// ── TRANSPORT ────────────────────────────────────────────────
const Transport = () => {
  const [modal, setModal] = useState(false);
  return (
    <div>
      <SectionHeader title="🚗 إدارة النقل والتوصيل" subtitle="شركات شحن الأدوية ونقل مقدمي الخدمة" actions={[
        <Btn key="a" variant="success" onClick={()=>setModal(true)} icon="＋">إضافة شركة</Btn>,
      ]} />
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:20 }}>
        <Card accent={T.accent}>
          <h3 style={{ color:T.accent, margin:"0 0 14px", fontSize:14, fontWeight:700 }}>📦 شركات شحن الأدوية</h3>
          <div style={{ color:T.textMuted, fontSize:12, lineHeight:1.7, marginBottom:12 }}>تُستخدم عندما لا تملك الصيدلية مندوب توصيل خاص بها.</div>
          {MOCK.transport.filter(t=>t.type==="courier").map(t=>(
            <div key={t.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:`1px solid ${T.border}` }}>
              <div>
                <div style={{ color:T.text, fontSize:13, fontWeight:600 }}>{t.name}</div>
                <div style={{ color:T.textMuted, fontSize:11 }}>تغطي: {t.covers.join(" · ")}</div>
                <Badge color={T.green}>عمولة: {t.commission}%</Badge>
              </div>
              <Toggle value={t.active} onChange={()=>{}} />
            </div>
          ))}
        </Card>
        <Card accent={T.purple}>
          <h3 style={{ color:T.purple, margin:"0 0 14px", fontSize:14, fontWeight:700 }}>🚖 نقل مقدمي الخدمة</h3>
          <div style={{ color:T.textMuted, fontSize:12, lineHeight:1.7, marginBottom:12 }}>عندما لا يملك الطبيب/الممرض/فني المختبر سيارة، يطلب النظام نقله عبر هذه الخدمات.</div>
          {MOCK.transport.filter(t=>t.type==="provider_transport").map(t=>(
            <div key={t.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:`1px solid ${T.border}` }}>
              <div>
                <div style={{ color:T.text, fontSize:13, fontWeight:600 }}>{t.name}</div>
                <div style={{ color:T.textMuted, fontSize:11 }}>تغطي: {t.covers.join(" · ")}</div>
              </div>
              <Toggle value={t.active} onChange={()=>{}} />
            </div>
          ))}
        </Card>
      </div>
      <Modal open={modal} onClose={()=>setModal(false)} title="إضافة شركة نقل/شحن جديدة" width={500}>
        <FormRow label="اسم الشركة" required><Input placeholder="اسم الشركة" value="" onChange={()=>{}} full /></FormRow>
        <FormRow label="نوع الخدمة" required><Sel options={[{value:"courier",label:"📦 شحن الأدوية والمنتجات"},{value:"provider_transport",label:"🚖 نقل مقدمي الخدمة"}]} value="" onChange={()=>{}} /></FormRow>
        <FormRow label="المدن المغطاة"><Input placeholder="الرياض، جدة، الدمام..." value="" onChange={()=>{}} full /></FormRow>
        <FormRow label="نسبة العمولة (%)"><Input type="number" placeholder="5" value="" onChange={()=>{}} /></FormRow>
        <FormRow label="معلومات التواصل / API Endpoint"><Input placeholder="+966XXXXXXXXX أو رابط API" value="" onChange={()=>{}} full /></FormRow>
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:16 }}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>إلغاء</Btn>
          <Btn variant="success" icon="✅">إضافة</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ── NURSING SERVICES ────────────────────────────────────────
const NursingServices = () => {
  const [modal, setModal] = useState(false);
  return (
    <div>
      <SectionHeader title="💉 خدمات التمريض المنزلي المعتمدة" subtitle={`${MOCK.nursing_services.length} خدمات تمريضية`} actions={[
        <Btn key="a" variant="success" onClick={()=>setModal(true)} icon="＋">إضافة خدمة</Btn>,
        <Btn key="b" variant="primary" icon="📤">رفع Excel</Btn>,
      ]} />
      <div style={{ background:`${T.teal}11`, border:`1px solid ${T.teal}33`, borderRadius:12, padding:12, marginBottom:16 }}>
        <div style={{ color:T.teal, fontSize:13, fontWeight:700, marginBottom:4 }}>ملاحظة تشغيلية:</div>
        <div style={{ color:T.textMuted, fontSize:13 }}>عندما تكون "المستلزمات غير مشمولة" سيظهر للمريض تنبيه: "هذه الخدمة تشمل أجر يد الممرض فقط — يرجى توفير المستلزمات أو اختر إضافة حقيبة المستلزمات"</div>
      </div>
      <Card>
        <Table cols={[
          {key:"id",label:"ID",render:r=><span style={{color:T.textMuted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"name",label:"الخدمة",render:r=><span style={{color:T.text,fontWeight:700}}>{r.name}</span>},
          {key:"category",label:"الفئة",render:r=><Badge color={T.accent}>{r.category}</Badge>},
          {key:"home_available",label:"منزلي",render:r=>r.home_available?<Badge color={T.green}>🏠 متاح</Badge>:<Badge color={T.textMuted}>في المركز</Badge>},
          {key:"price",label:"السعر",render:r=><span style={{color:T.green,fontFamily:"monospace"}}>{r.price_base} ر{r.price_unit?` / ${r.price_unit}`:""}</span>},
          {key:"supplies_included",label:"المستلزمات",render:r=>r.supplies_included?<Badge color={T.green}>✅ مشمولة</Badge>:<Badge color={T.orange}>⚠️ غير مشمولة</Badge>},
          {key:"duration_minutes",label:"المدة",render:r=>r.duration_minutes?<Badge color={T.purple}>{r.duration_minutes} د</Badge>:<Badge color={T.textMuted}>متغيرة</Badge>},
          {key:"active",label:"الحالة",render:r=><Toggle value={r.active} onChange={()=>{}} />},
        ]} data={MOCK.nursing_services} onRowAction={()=><><Btn small variant="primary">تعديل</Btn><Btn small variant="danger">حذف</Btn></>} />
      </Card>
      <Modal open={modal} onClose={()=>setModal(false)} title="إضافة خدمة تمريضية جديدة" width={580}>
        <FormRow label="اسم الخدمة" required><Input placeholder="مثال: تغيير الجروح والضمادات" value="" onChange={()=>{}} full /></FormRow>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <FormRow label="الفئة" required><Sel options={[{value:"",label:"اختر"},{value:"جروح وعمليات",label:"جروح وعمليات"},{value:"علاج وريدي",label:"علاج وريدي"},{value:"تحاليل منزلية",label:"تحاليل منزلية"},{value:"متابعة صحية",label:"متابعة صحية"},{value:"رعاية مستمرة",label:"رعاية مستمرة"},{value:"رعاية الأمومة",label:"رعاية الأمومة"},{value:"علاج متخصص",label:"علاج متخصص"}]} value="" onChange={()=>{}} /></FormRow>
          <FormRow label="السعر الأساسي (ر)" required><Input type="number" placeholder="150" value="" onChange={()=>{}} /></FormRow>
          <FormRow label="وحدة السعر"><Sel options={[{value:"fixed",label:"سعر ثابت للزيارة"},{value:"ساعة",label:"بالساعة"},{value:"اليوم",label:"باليوم"},{value:"الشهر",label:"بالشهر"}]} value="fixed" onChange={()=>{}} /></FormRow>
          <FormRow label="مدة الخدمة (دقيقة)"><Input type="number" placeholder="30" value="" onChange={()=>{}} /></FormRow>
        </div>
        <div style={{ display:"flex", gap:20, marginBottom:16 }}>
          <label style={{ display:"flex", gap:8, alignItems:"center", cursor:"pointer" }}><input type="checkbox" /><span style={{ color:T.text, fontSize:13 }}>🏠 متاح كخدمة منزلية</span></label>
          <label style={{ display:"flex", gap:8, alignItems:"center", cursor:"pointer" }}><input type="checkbox" /><span style={{ color:T.text, fontSize:13 }}>✅ المستلزمات مشمولة</span></label>
        </div>
        <FormRow label="ملاحظات للمريض" hint="تُعرض للمريض عند اختيار الخدمة"><Textarea placeholder="مثال: هذه الخدمة تشمل أجر يد الممرض فقط..." value="" onChange={()=>{}} rows={2} /></FormRow>
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>إلغاء</Btn>
          <Btn variant="success" icon="✅">إضافة الخدمة</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ── SPECIALTIES ──────────────────────────────────────────────
const Specialties = () => {
  const [modal, setModal] = useState(false);
  const degrees = ["طبيب ممارس عام","أخصائي","أخصائي أول","استشاري","أستاذ دكتور"];
  return (
    <div>
      <SectionHeader title="🩺 التخصصات والدرجات العلمية" subtitle={`${MOCK.specialties.length} تخصص مسجل — مستوحى من SCFHS`} actions={[
        <Btn key="a" variant="success" onClick={()=>setModal(true)} icon="＋">إضافة تخصص</Btn>,
        <Btn key="b" variant="primary" icon="📤">رفع Excel</Btn>,
      ]} />
      <Card style={{ marginBottom:16 }}>
        <h3 style={{ color:T.text, margin:"0 0 14px", fontSize:14, fontWeight:700 }}>📚 الدرجات العلمية المعتمدة (SCFHS)</h3>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {degrees.map(d=>(
            <div key={d} style={{ display:"flex", gap:8, alignItems:"center", background:T.surface2, borderRadius:8, padding:"8px 14px" }}>
              <span style={{ color:T.text, fontSize:13 }}>{d}</span>
              <button style={{ background:"none", border:"none", color:T.textMuted, cursor:"pointer", fontSize:14 }}>✏️</button>
              <button style={{ background:"none", border:"none", color:T.red, cursor:"pointer", fontSize:14 }}>🗑️</button>
            </div>
          ))}
          <Btn small variant="success" icon="＋">إضافة درجة علمية</Btn>
        </div>
      </Card>
      <Card>
        <Table cols={[
          {key:"icon",label:"أيقونة",render:r=><span style={{fontSize:22}}>{r.icon}</span>},
          {key:"name_ar",label:"التخصص (عربي)",render:r=><span style={{color:T.text,fontWeight:700}}>{r.name_ar}</span>},
          {key:"name_en",label:"(English)",render:r=><span style={{color:T.textMuted,fontStyle:"italic"}}>{r.name_en}</span>},
          {key:"scfhs_code",label:"كود SCFHS",render:r=><Badge color={T.teal}>{r.scfhs_code}</Badge>},
          {key:"degree_required",label:"الدرجة المطلوبة",render:r=><Badge color={T.gold}>{r.degree_required}</Badge>},
          {key:"providers",label:"المزودون",render:r=><Badge color={T.accent}>{r.providers}</Badge>},
          {key:"active",label:"الحالة",render:r=><Toggle value={r.active} onChange={()=>{}} />},
        ]} data={MOCK.specialties} onRowAction={()=><><Btn small variant="primary">تعديل</Btn><Btn small variant="danger">حذف</Btn></>} />
      </Card>
      <Modal open={modal} onClose={()=>setModal(false)} title="إضافة تخصص طبي جديد" width={540}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <FormRow label="الاسم العربي" required><Input placeholder="طب الأعصاب" value="" onChange={()=>{}} full /></FormRow>
          <FormRow label="الاسم الإنجليزي" required><Input placeholder="Neurology" value="" onChange={()=>{}} full /></FormRow>
          <FormRow label="أيقونة (Emoji)" required><Input placeholder="🧠" value="" onChange={()=>{}} /></FormRow>
          <FormRow label="كود SCFHS"><Input placeholder="NEUR" value="" onChange={()=>{}} /></FormRow>
          <FormRow label="الدرجة العلمية المطلوبة">
            <Sel options={degrees.map(d=>({value:d,label:d}))} value="أخصائي" onChange={()=>{}} />
          </FormRow>
        </div>
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:16 }}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>إلغاء</Btn>
          <Btn variant="success" icon="✅">إضافة</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ── LAB TESTS ────────────────────────────────────────────────
const LabTests = () => {
  const [modal, setModal] = useState(false);
  const [rangeModal, setRangeModal] = useState(null);
  return (
    <div>
      <SectionHeader title="🧪 قاعدة بيانات التحاليل" subtitle={`${MOCK.lab_tests.length} تحليل مسجل`} actions={[
        <Btn key="a" variant="success" onClick={()=>setModal(true)} icon="＋">إضافة تحليل</Btn>,
        <Btn key="b" variant="primary" icon="📤">رفع Excel</Btn>,
        <Btn key="t" variant="ghost" icon="⬇️">Template</Btn>,
      ]} />
      <Card>
        <Table cols={[
          {key:"id",label:"ID",render:r=><span style={{color:T.textMuted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"name",label:"التحليل",render:r=><span style={{color:T.text,fontWeight:700}}>{r.name}</span>},
          {key:"category",label:"الفئة",render:r=><Badge color={T.accent}>{r.category}</Badge>},
          {key:"fasting",label:"صيام",render:r=>r.fasting?<Badge color={T.orange}>⚠️ {r.fasting_hours} ساعة</Badge>:<Badge color={T.textMuted}>لا يلزم</Badge>},
          {key:"home_available",label:"منزلي",render:r=>r.home_available?<Badge color={T.green}>🏠 متاح</Badge>:<Badge color={T.textMuted}>مركز فقط</Badge>},
          {key:"price_ref",label:"السعر",render:r=><span style={{color:T.green,fontFamily:"monospace"}}>{r.price_ref} ر</span>},
          {key:"turnaround",label:"وقت النتيجة",render:r=><Badge color={T.teal}>{r.turnaround}</Badge>},
          {key:"normal_range",label:"نطاقات الريفرنس",render:r=><span style={{color:T.textMuted,fontSize:11}}>{r.normal_range.length} معامل</span>},
        ]} data={MOCK.lab_tests} onRowAction={r=><>
          <Btn small variant="primary">تعديل</Btn>
          <Btn small variant="gold" onClick={()=>setRangeModal(r)}>نطاقات الريفرنس</Btn>
          <Btn small variant="danger">حذف</Btn>
        </>} />
      </Card>
      {/* Reference Range Modal */}
      <Modal open={!!rangeModal} onClose={()=>setRangeModal(null)} title={`نطاقات الريفرنس: ${rangeModal?.name}`} width={600}>
        <div style={{ color:T.textMuted, fontSize:12, marginBottom:16 }}>
          يمكن للمختبر تعديل هذه القيم حسب معايرة أجهزته — تُعرض للمريض مع نتيجته لمقارنتها
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 80px 80px 100px", gap:10, marginBottom:8 }}>
          {["المعامل","الحد الأدنى","الحد الأعلى","الوحدة"].map(h=><div key={h} style={{ color:T.textMuted, fontSize:11, fontWeight:700 }}>{h}</div>)}
        </div>
        {rangeModal?.normal_range.map((param,i)=>(
          <div key={i} style={{ display:"grid", gridTemplateColumns:"1fr 80px 80px 100px", gap:10, marginBottom:10 }}>
            <Input value={param.param} onChange={()=>{}} full />
            <Input type="number" value={param.min} onChange={()=>{}} />
            <Input type="number" value={param.max} onChange={()=>{}} />
            <Input value={param.unit} onChange={()=>{}} />
          </div>
        ))}
        <Btn small variant="success" style={{ marginBottom:16 }} icon="＋">إضافة معامل جديد</Btn>
        <Divider />
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
          <Btn variant="ghost" onClick={()=>setRangeModal(null)}>إلغاء</Btn>
          <Btn variant="success" icon="💾">حفظ النطاقات</Btn>
        </div>
      </Modal>
      {/* Add Lab Test Modal */}
      <Modal open={modal} onClose={()=>setModal(false)} title="إضافة تحليل جديد" width={620}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <FormRow label="اسم التحليل" required><Input placeholder="CBC - صورة دم كاملة" value="" onChange={()=>{}} full /></FormRow>
          <FormRow label="الفئة" required><Input placeholder="دم / سكري / هرمونات..." value="" onChange={()=>{}} full /></FormRow>
          <FormRow label="السعر المرجعي (ر)" required><Input type="number" placeholder="80" value="" onChange={()=>{}} /></FormRow>
          <FormRow label="وقت إصدار النتيجة" required><Input placeholder="2 ساعة" value="" onChange={()=>{}} /></FormRow>
          <FormRow label="ساعات الصيام (إن وجد)"><Input type="number" placeholder="0 = لا يلزم صيام" value="" onChange={()=>{}} /></FormRow>
        </div>
        <div style={{ display:"flex", gap:20, marginBottom:16 }}>
          <label style={{ display:"flex", gap:8, alignItems:"center", cursor:"pointer" }}><input type="checkbox" defaultChecked /><span style={{ color:T.text, fontSize:13 }}>🏠 متاح كخدمة منزلية (سحب عينة منزلي)</span></label>
        </div>
        <FormRow label="تعليمات التحضير للمريض" required hint="⚠️ تظهر كتحذير طبي مضيء للمريض قبل الدفع مباشرة">
          <Textarea placeholder="مثال: صيام كامل 12 ساعة عن الأكل والشرب عدا الماء. توقف عن مميعات الدم 24 ساعة قبل الفحص باستشارة طبيبك." value="" onChange={()=>{}} />
        </FormRow>
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>إلغاء</Btn>
          <Btn variant="success" icon="✅">حفظ التحليل</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ── MEDICINES DB ─────────────────────────────────────────────
const Medicines = () => {
  const [modal, setModal] = useState(false);
  const [altModal, setAltModal] = useState(null);
  return (
    <div>
      <SectionHeader title="💉 قاعدة بيانات الأدوية" subtitle={`${MOCK.medicines.length} دواء مسجل`} actions={[
        <Btn key="a" variant="success" onClick={()=>setModal(true)} icon="＋">إضافة دواء</Btn>,
        <Btn key="b" variant="primary" icon="📤">رفع Excel</Btn>,
        <Btn key="s" variant="warning" onClick={()=>{}} icon="⚠️">نواقص السوق ({MOCK.market_shortage.length})</Btn>,
      ]} />
      <Card>
        <Table cols={[
          {key:"id",label:"ID",render:r=><span style={{color:T.textMuted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"name_ar",label:"الاسم",render:r=><div><span style={{color:T.text,fontWeight:700}}>{r.name_ar}</span>{r.shortage&&<Badge color={T.red} style={{marginRight:6}}>⚠️ ناقص</Badge>}</div>},
          {key:"generic",label:"المادة الفعالة",render:r=><span style={{color:T.textMuted,fontSize:12}}>{r.generic}</span>},
          {key:"brand",label:"العلامة",render:r=><Badge color={T.accent}>{r.brand}</Badge>},
          {key:"active_ingredient",label:"التركيز",render:r=><span style={{color:T.textMuted,fontSize:11,fontFamily:"monospace"}}>{r.active_ingredient}</span>},
          {key:"category",label:"الفئة"},
          {key:"rx",label:"وصفة",render:r=>r.rx?<Badge color={T.red}>🔒 RX</Badge>:<Badge color={T.green}>OTC</Badge>},
          {key:"price_ref",label:"السعر",render:r=><span style={{color:T.green,fontFamily:"monospace"}}>{r.price_ref} ر</span>},
          {key:"alternatives",label:"البدائل",render:r=><Badge color={T.purple}>{r.alternatives.length} بديل</Badge>},
          {key:"status",label:"الحالة",render:r=><StatusBadge status={r.status}/>},
        ]} data={MOCK.medicines} onRowAction={r=><>
          <Btn small variant="primary">تعديل</Btn>
          <Btn small variant="gold" onClick={()=>setAltModal(r)}>البدائل</Btn>
          {r.shortage&&<Btn small variant="warning">تأكيد النقص</Btn>}
          <Btn small variant="danger">حذف</Btn>
        </>} />
      </Card>
      {/* Alternatives Modal */}
      <Modal open={!!altModal} onClose={()=>setAltModal(null)} title={`بدائل: ${altModal?.name_ar} — ${altModal?.active_ingredient}`} width={500}>
        <div style={{ color:T.textMuted, fontSize:12, marginBottom:14 }}>البدائل يجب أن تكون من نفس المادة الفعالة لضمان السلامة الطبية</div>
        <h4 style={{ color:T.text, margin:"0 0 12px", fontSize:13, fontWeight:700 }}>البدائل الحالية:</h4>
        {altModal?.alternatives.map(id=>{
          const alt = MOCK.medicines.find(m=>m.id===id);
          return alt ? (
            <div key={id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 12px", background:T.surface2, borderRadius:8, marginBottom:8 }}>
              <div>
                <span style={{ color:T.text, fontSize:13, fontWeight:600 }}>{alt.name_ar} ({alt.brand})</span>
                <div style={{ color:T.textMuted, fontSize:11, marginTop:2 }}>{alt.active_ingredient}</div>
              </div>
              <div style={{ display:"flex", gap:6 }}>
                <Badge color={T.teal}>{alt.price_ref} ر</Badge>
                <Btn small variant="danger">إزالة</Btn>
              </div>
            </div>
          ) : null;
        })}
        <div style={{ background:T.surface2, borderRadius:8, padding:12, marginTop:8 }}>
          <div style={{ color:T.textMuted, fontSize:12, marginBottom:8 }}>إضافة بديل جديد:</div>
          <div style={{ display:"flex", gap:8 }}>
            <Sel options={[{value:"",label:"اختر دواء بديل"},...MOCK.medicines.filter(m=>m.id!==altModal?.id).map(m=>({value:m.id,label:`${m.name_ar} (${m.brand}) — ${m.active_ingredient}`}))]} value="" onChange={()=>{}} />
            <Btn variant="success" icon="＋">إضافة</Btn>
          </div>
        </div>
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginTop:16 }}>
          <Btn variant="ghost" onClick={()=>setAltModal(null)}>إغلاق</Btn>
          <Btn variant="success" icon="💾">حفظ</Btn>
        </div>
      </Modal>
      {/* Add Medicine Modal */}
      <Modal open={modal} onClose={()=>setModal(false)} title="إضافة دواء جديد للداتابيز" width={640}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <FormRow label="الاسم العربي" required><Input placeholder="باراسيتامول" value="" onChange={()=>{}} full /></FormRow>
          <FormRow label="الاسم العلمي (Generic)" required><Input placeholder="Paracetamol" value="" onChange={()=>{}} full /></FormRow>
          <FormRow label="العلامة التجارية (Brand)" required><Input placeholder="بنادول" value="" onChange={()=>{}} full /></FormRow>
          <FormRow label="المادة الفعالة والتركيز" required><Input placeholder="Paracetamol 500mg" value="" onChange={()=>{}} full /></FormRow>
          <FormRow label="الفئة">
            <Sel options={[{value:"",label:"اختر"},{value:"مسكن",label:"مسكن"},{value:"مضاد حيوي",label:"مضاد حيوي"},{value:"تنفسية",label:"تنفسية"},{value:"قلب",label:"قلب وأوعية"},{value:"سكري",label:"سكري"},{value:"معدة",label:"معدة وهضم"},{value:"أعصاب",label:"أعصاب"},{value:"تجميل",label:"مستحضرات تجميل"},{value:"مكمل",label:"مكملات غذائية"}]} value="" onChange={()=>{}} />
          </FormRow>
          <FormRow label="السعر المرجعي (ر)"><Input type="number" placeholder="15" value="" onChange={()=>{}} /></FormRow>
          <FormRow label="رقم التسجيل الصحي"><Input placeholder="SA-XXXX-XXXX" value="" onChange={()=>{}} full /></FormRow>
        </div>
        <div style={{ display:"flex", gap:20, marginBottom:16 }}>
          <label style={{ display:"flex", gap:8, alignItems:"center", cursor:"pointer" }}><input type="checkbox" /><span style={{ color:T.text, fontSize:13 }}>🔒 يتطلب وصفة طبية (RX)</span></label>
        </div>
        <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
          <Btn variant="ghost" onClick={()=>setModal(false)}>إلغاء</Btn>
          <Btn variant="success" icon="✅">حفظ الدواء</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ── AUDIT LOGS ───────────────────────────────────────────────
const AuditLogs = () => {
  const typeColors = { danger:T.red, warning:T.orange, info:T.accent, success:T.green };
  return (
    <div>
      <SectionHeader title="📋 سجل الإجراءات الكامل" subtitle="تتبع كل تغيير في النظام — من؟ ماذا؟ متى؟" actions={[
        <Btn key="ep" variant="ghost" icon="📄">تصدير PDF</Btn>,
        <Btn key="ee" variant="ghost" icon="📊">تصدير Excel</Btn>,
      ]} />
      <Card style={{ marginBottom:14 }}>
        <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
          <div style={{ flex:1, minWidth:200 }}><Input placeholder="🔍 بحث..." value="" onChange={()=>{}} full /></div>
          <Input type="date" value="" onChange={()=>{}} />
          <Sel options={[{value:"all",label:"كل الأنواع"},{value:"danger",label:"🔴 خطر"},{value:"warning",label:"🟠 تحذير"},{value:"info",label:"🔵 معلومة"},{value:"success",label:"🟢 نجاح"}]} value="all" onChange={()=>{}} />
          <Sel options={[{value:"all",label:"كل الأقسام"},{value:"provider",label:"مزودون"},{value:"patient",label:"مرضى"},{value:"system",label:"النظام"}]} value="all" onChange={()=>{}} />
        </div>
      </Card>
      <Card>
        {MOCK.audit_logs.map(log=>(
          <div key={log.id} style={{ display:"flex", gap:16, padding:"14px 0", borderBottom:`1px solid ${T.border}`, alignItems:"flex-start" }}>
            <div style={{ width:10, height:10, borderRadius:"50%", background:typeColors[log.type], marginTop:5, flexShrink:0, boxShadow:`0 0 8px ${typeColors[log.type]}` }} />
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
                <span style={{ color:T.text, fontSize:13, fontWeight:700 }}>{log.action}</span>
                <span style={{ color:T.textMuted, fontSize:12 }}>على</span>
                <Badge color={typeColors[log.type]}>{log.entity}</Badge>
                <Badge color={T.textMuted}>{log.entity_type}</Badge>
              </div>
              <div style={{ color:T.textMuted, fontSize:12, marginTop:4 }}>
                👤 {log.admin} · 🕐 {new Date(log.time).toLocaleString("ar-SA")}
              </div>
            </div>
            <div style={{ flexShrink:0, textAlign:"right" }}>
              <div style={{ color:T.red, fontSize:11, fontFamily:"monospace" }}>قبل: {log.before}</div>
              <div style={{ color:T.green, fontSize:11, fontFamily:"monospace" }}>بعد: {log.after}</div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
};


// ── LIVE OPERATIONS ─────────────────────────────────────────
const LiveOperations = ({ setPage }) => {
  const [filter, setFilter] = useState("all");
  const [drawer, setDrawer] = useState(null);
  const orders = [
    { id:"ORD-8821", patient:"أحمد الزهراني",  provider:"مختبر الدقة",    type:"Lab",      subtype:"سحب منزلي",    status:"in_progress",     amount:320, time:"10:24", assigned:"فني سامي",     priority:"normal", broadcast_radius:4 },
    { id:"ORD-8820", patient:"سارة العتيبي",   provider:null,             type:"Doctor",   subtype:"كشف منزلي",    status:"broadcasting",    amount:180, time:"10:18", assigned:null,           priority:"urgent",  broadcast_radius:4 },
    { id:"ORD-8819", patient:"فاطمة الدوسري", provider:"صيدلية النهدي",  type:"Pharmacy", subtype:"توصيل أدوية", status:"pending_payment", amount:95,  time:"10:05", assigned:"مندوب خالد",   priority:"normal", broadcast_radius:4 },
    { id:"ORD-8818", patient:"خالد المطيري",   provider:"مركز النبض",     type:"Nursing",  subtype:"غيار جرح",     status:"completed",       amount:450, time:"09:45", assigned:"ممرضة نورا",   priority:"normal", broadcast_radius:4 },
    { id:"ORD-8817", patient:"أحمد الزهراني",  provider:null,             type:"Pharmacy", subtype:"روشتة OCR",    status:"pending_approval",amount:0,   time:"09:30", assigned:null,           priority:"normal", broadcast_radius:6 },
  ];
  const filters = [{v:"all",l:"الكل"},{v:"pending",l:"انتظار"},{v:"in_progress",l:"جاري"},{v:"broadcasting",l:"برودكاست"},{v:"urgent",l:"عاجل"}];
  const filtered = filter==="all" ? orders : filter==="urgent" ? orders.filter(o=>o.priority==="urgent") : orders.filter(o=>o.status===filter);
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{color:"#e8eaf6",margin:0,fontSize:22,fontWeight:900}}>🔴 العمليات المباشرة</h2>
          <p style={{color:"#5c6080",margin:"4px 0 0",fontSize:13}}>تدخل فوري في أي طلب</p>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button onClick={()=>setPage("broadcast")} style={{background:"#00bfa51a",color:"#00bfa5",border:"1px solid #00bfa544",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>📡 برودكاست</button>
          <button onClick={()=>setPage("emergency-live")} style={{background:"#ff17441a",color:"#ff1744",border:"1px solid #ff174444",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>🚨 طوارئ</button>
        </div>
      </div>
      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:14,marginBottom:20}}>
        {[["إجمالي اليوم","1,284","#00b8e6","📦"],["جارية الآن","42","#00e676","⚡"],["برودكاست","2","#00bfa5","📡"],["عاجل","3","#ff1744","🚨"],["مكتملة","1,197","#7c4dff","✅"]].map(([l,v,c,i])=>(
          <div key={l} style={{background:"#0c0d14",border:`1px solid ${c}33`,borderRadius:14,padding:20,boxShadow:`0 0 28px ${c}0e`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div><div style={{color:"#5c6080",fontSize:12,marginBottom:8}}>{l}</div><div style={{color:c,fontSize:22,fontWeight:900,fontFamily:"monospace"}}>{v}</div></div>
              <span style={{fontSize:28}}>{i}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Filters */}
      <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
        {filters.map(f=>(
          <button key={f.v} onClick={()=>setFilter(f.v)} style={{padding:"7px 18px",borderRadius:8,fontSize:13,fontFamily:"'Cairo',sans-serif",cursor:"pointer",background:filter===f.v?"#00b8e622":"transparent",color:filter===f.v?"#00b8e6":"#5c6080",border:`1px solid ${filter===f.v?"#00b8e644":"#1a1c2e"}`}}>{f.l}</button>
        ))}
      </div>
      {/* Table */}
      <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:13,fontFamily:"'Cairo',sans-serif"}}>
            <thead>
              <tr style={{borderBottom:"1px solid #1a1c2e"}}>
                {["الطلب","المريض","المزود","النوع","النوع الفرعي","الحالة","المبلغ","المسند","الأولوية","إجراءات"].map(h=>(
                  <th key={h} style={{padding:"11px 14px",textAlign:"right",color:"#5c6080",fontWeight:600,fontSize:12,whiteSpace:"nowrap"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(o=>(
                <tr key={o.id} style={{borderBottom:"1px solid #1a1c2e"}}>
                  <td style={{padding:"11px 14px"}}><span style={{color:"#00b8e6",fontFamily:"monospace"}}>{o.id}</span></td>
                  <td style={{padding:"11px 14px",color:"#e8eaf6"}}>{o.patient}</td>
                  <td style={{padding:"11px 14px",color:o.provider?"#e8eaf6":"#5c6080"}}>{o.provider||"لم يُسند"}</td>
                  <td style={{padding:"11px 14px"}}><span style={{background:"#7c4dff22",color:"#7c4dff",border:"1px solid #7c4dff44",borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700}}>{o.type}</span></td>
                  <td style={{padding:"11px 14px",color:"#5c6080",fontSize:12}}>{o.subtype}</td>
                  <td style={{padding:"11px 14px"}}>
                    <span style={{background:({in_progress:"#00b8e6",broadcasting:"#00bfa5",pending_payment:"#ffd600",completed:"#00e676",pending_approval:"#7c4dff",pending:"#ff6d00"}[o.status]||"#5c6080")+"22",color:({in_progress:"#00b8e6",broadcasting:"#00bfa5",pending_payment:"#ffd600",completed:"#00e676",pending_approval:"#7c4dff",pending:"#ff6d00"}[o.status]||"#5c6080"),border:`1px solid ${({in_progress:"#00b8e6",broadcasting:"#00bfa5",pending_payment:"#ffd600",completed:"#00e676",pending_approval:"#7c4dff",pending:"#ff6d00"}[o.status]||"#5c6080")}44`,borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700,fontFamily:"monospace",whiteSpace:"nowrap"}}>
                      {{in_progress:"جاري",broadcasting:"📡 برودكاست",pending_payment:"انتظار دفع",completed:"مكتمل ✅",pending_approval:"موافقة",pending:"انتظار"}[o.status]||o.status}
                    </span>
                  </td>
                  <td style={{padding:"11px 14px",color:o.amount>0?"#00e676":"#5c6080",fontFamily:"monospace"}}>{o.amount>0?`${o.amount} ر`:"—"}</td>
                  <td style={{padding:"11px 14px",color:o.assigned?"#a78bfa":"#5c6080",fontSize:12}}>{o.assigned||"—"}</td>
                  <td style={{padding:"11px 14px"}}><span style={{background:o.priority==="urgent"?"#ff17441a":"transparent",color:o.priority==="urgent"?"#ff1744":"#5c6080",border:o.priority==="urgent"?"1px solid #ff174444":"none",borderRadius:6,padding:"2px 8px",fontSize:11}}>{o.priority==="urgent"?"🚨 عاجل":"عادي"}</span></td>
                  <td style={{padding:"11px 14px"}}>
                    <div style={{display:"flex",gap:5}}>
                      <button onClick={()=>setDrawer(o)} style={{background:"#00b8e61a",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:7,padding:"4px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>تحكم</button>
                      {o.status==="broadcasting"&&<button style={{background:"#00bfa51a",color:"#00bfa5",border:"1px solid #00bfa544",borderRadius:7,padding:"4px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>📍 إسناد</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Drawer */}
      {drawer&&(
        <div style={{position:"fixed",inset:0,zIndex:900}}>
          <div onClick={()=>setDrawer(null)} style={{position:"absolute",inset:0,background:"#000a",backdropFilter:"blur(4px)"}}/>
          <div style={{position:"absolute",right:0,top:0,bottom:0,width:500,background:"#0c0d14",borderLeft:"1px solid #1a1c2e",overflowY:"auto",padding:26}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
              <h3 style={{color:"#e8eaf6",margin:0,fontSize:16,fontWeight:900}}>تحكم: {drawer.id}</h3>
              <button onClick={()=>setDrawer(null)} style={{background:"none",border:"none",color:"#5c6080",cursor:"pointer",fontSize:24}}>✕</button>
            </div>
            <div style={{background:"#10121c",borderRadius:10,padding:14,marginBottom:18}}>
              {[["المريض",drawer.patient],["المزود",drawer.provider||"—"],["النوع",`${drawer.type} — ${drawer.subtype}`],["المبلغ",`${drawer.amount} ر`],["الوقت",drawer.time],["نطاق البرودكاست",`${drawer.broadcast_radius} كم`]].map(([k,v])=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #1a1c2e"}}>
                  <span style={{color:"#5c6080",fontSize:12}}>{k}</span>
                  <span style={{color:"#e8eaf6",fontSize:13,fontWeight:600}}>{v}</span>
                </div>
              ))}
            </div>
            {drawer.ocr_items&&(
              <div style={{marginBottom:18}}>
                <h4 style={{color:"#5c6080",fontSize:12,marginBottom:10}}>🔍 أصناف OCR (من الروشتة):</h4>
                {drawer.ocr_items.map((item,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 12px",background:"#10121c",borderRadius:8,marginBottom:6}}>
                    <span style={{color:"#e8eaf6",fontSize:13}}>{item.name} × {item.qty}</span>
                    <div style={{display:"flex",gap:6}}>
                      {item.rx&&<span style={{background:"#ff17441a",color:"#ff1744",border:"1px solid #ff174444",borderRadius:6,padding:"1px 8px",fontSize:10,fontFamily:"monospace"}}>🔒 RX</span>}
                      <span style={{background:item.found?"#00e67622":"#ff174422",color:item.found?"#00e676":"#ff1744",border:`1px solid ${item.found?"#00e67644":"#ff174444"}`,borderRadius:6,padding:"1px 8px",fontSize:10}}>{item.found?"موجود ✅":"غير موجود ❌"}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div style={{marginBottom:18}}>
              <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>إسناد إلى مزود</label>
              <select style={{background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer",width:"100%"}}>
                <option>اختر مزوداً</option>
                <option>مستشفى الرحمة التخصصي</option>
                <option>مختبر الدقة الطبي</option>
                <option>صيدلية النهدي</option>
              </select>
            </div>
            <div style={{marginBottom:18}}>
              <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>تعديل السعر (ر)</label>
              <input type="number" defaultValue={drawer.amount} style={{background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",width:"100%"}}/>
            </div>
            <div style={{marginBottom:18}}>
              <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>سبب التدخل اليدوي</label>
              <textarea rows={2} placeholder="لماذا تتدخل يدوياً؟" style={{background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",width:"100%",resize:"none"}}/>
            </div>
            <div style={{height:1,background:"#1a1c2e",margin:"16px 0"}}/>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              <button style={{background:"#00b8e61a",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:8,padding:"8px 16px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>📍 إسناد قسري</button>
              <button style={{background:"#ff6d001a",color:"#ff6d00",border:"1px solid #ff6d0044",borderRadius:8,padding:"8px 16px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>🔄 إعادة تعيين</button>
              <button style={{background:"#7c4dff1a",color:"#7c4dff",border:"1px solid #7c4dff44",borderRadius:8,padding:"8px 16px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>✏️ تعديل العناصر</button>
              <button style={{background:"#ff17441a",color:"#ff1744",border:"1px solid #ff174444",borderRadius:8,padding:"8px 16px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>❌ إلغاء الطلب</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ── PROVIDERS MANAGEMENT ────────────────────────────────────
const ProvidersPage = () => {
  const [sel, setSel] = useState([]);
  const [drawer, setDrawer] = useState(null);
  const [search, setSearch] = useState("");
  const providers = [
    {id:"P001",name:"مستشفى الرحمة التخصصي",type:"Hospital",status:"active",rating:4.8,orders:1240,revenue:184200,area:"الرياض - الياسمين",available:true,commission:12,sla:98,sub_accounts:8},
    {id:"P002",name:"د. سارة العمري",type:"Doctor",status:"pending",rating:4.6,orders:0,revenue:0,area:"جدة - الحمراء",available:false,commission:10,sla:0,sub_accounts:0},
    {id:"P003",name:"مختبر الدقة الطبي",type:"Lab",status:"active",rating:4.7,orders:920,revenue:67800,area:"الدمام - الشاطئ",available:true,commission:8,sla:96,sub_accounts:3},
    {id:"P004",name:"صيدلية النهدي",type:"Pharmacy",status:"active",rating:4.5,orders:2100,revenue:98400,area:"الرياض - الياسمين",available:true,commission:5,sla:92,sub_accounts:0},
    {id:"P005",name:"مركز النبض للتمريض",type:"Nursing",status:"active",rating:4.9,orders:340,revenue:42000,area:"الرياض",available:true,commission:15,sla:99,sub_accounts:12},
    {id:"P006",name:"مركز الأشعة التشخيصي",type:"Imaging",status:"suspended",rating:3.8,orders:180,revenue:28000,area:"جدة - النزهة",available:false,commission:10,sla:71,sub_accounts:0},
  ];
  const C = {Hospital:"#ff6d00",Doctor:"#00b8e6",Lab:"#00bfa5",Pharmacy:"#7c4dff",Nursing:"#f50057",Imaging:"#ffd600"};
  const filtered = providers.filter(p=>p.name.includes(search)||p.type.includes(search));
  const statusColor = {active:"#00e676",pending:"#ff6d00",suspended:"#ff1744"};
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{color:"#e8eaf6",margin:0,fontSize:22,fontWeight:900}}>🏥 إدارة المزودين</h2>
          <p style={{color:"#5c6080",margin:"4px 0 0",fontSize:13}}>{providers.length} مزود مسجل</p>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button style={{background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>＋ إضافة مزود</button>
          {sel.length>0&&<button style={{background:"#ff6d001a",color:"#ff6d00",border:"1px solid #ff6d0044",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>{sel.length} محدد — إجراء جماعي</button>}
          <button style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>📤 تصدير</button>
        </div>
      </div>
      <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:16,marginBottom:14}}>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          <input placeholder="🔍 بحث بالاسم أو النوع..." value={search} onChange={e=>setSearch(e.target.value)} style={{flex:1,minWidth:200,background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none"}}/>
          <select style={{background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
            {["كل الأنواع","Hospital","Doctor","Lab","Pharmacy","Nursing","Imaging"].map(o=><option key={o}>{o}</option>)}
          </select>
          <select style={{background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
            {["كل الحالات","نشط","انتظار","موقوف"].map(o=><option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:13,fontFamily:"'Cairo',sans-serif"}}>
            <thead>
              <tr style={{borderBottom:"1px solid #1a1c2e"}}>
                <th style={{padding:"11px 14px",width:40,textAlign:"right"}}><input type="checkbox" onChange={e=>setSel(e.target.checked?filtered.map(p=>p.id):[])}/></th>
                {["المزود","النوع","الحالة","متاح","التقييم","SLA","الطلبات","الإيرادات","العمولة","حسابات فرعية","إجراءات"].map(h=>(
                  <th key={h} style={{padding:"11px 14px",textAlign:"right",color:"#5c6080",fontWeight:600,fontSize:12,whiteSpace:"nowrap"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p=>(
                <tr key={p.id} style={{borderBottom:"1px solid #1a1c2e"}}>
                  <td style={{padding:"11px 14px"}}><input type="checkbox" checked={sel.includes(p.id)} onChange={e=>{if(e.target.checked)setSel([...sel,p.id]);else setSel(sel.filter(id=>id!==p.id))}}/></td>
                  <td style={{padding:"11px 14px"}}>
                    <div style={{color:"#e8eaf6",fontWeight:700}}>{p.name}</div>
                    <div style={{color:"#5c6080",fontSize:11,marginTop:2}}>{p.area}</div>
                  </td>
                  <td style={{padding:"11px 14px"}}><span style={{background:C[p.type]+"22",color:C[p.type],border:`1px solid ${C[p.type]}44`,borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700}}>{p.type}</span></td>
                  <td style={{padding:"11px 14px"}}><span style={{background:statusColor[p.status]+"22",color:statusColor[p.status],border:`1px solid ${statusColor[p.status]}44`,borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700,fontFamily:"monospace"}}>{p.status==="active"?"نشط":p.status==="pending"?"انتظار":"موقوف"}</span></td>
                  <td style={{padding:"11px 14px"}}>
                    <div onClick={()=>{}} style={{width:44,height:24,borderRadius:12,background:p.available?"#00e676":"#1e1f2e",cursor:"pointer",position:"relative",border:`1px solid ${p.available?"#00e67666":"#2e2f45"}`}}>
                      <div style={{width:18,height:18,borderRadius:"50%",background:"#fff",position:"absolute",top:2,left:p.available?22:2,transition:"all .3s"}}/>
                    </div>
                  </td>
                  <td style={{padding:"11px 14px",color:"#ffd600"}}>⭐ {p.rating}</td>
                  <td style={{padding:"11px 14px"}}><span style={{background:p.sla>=95?"#00e67622":p.sla>=80?"#ff6d0022":"#ff174422",color:p.sla>=95?"#00e676":p.sla>=80?"#ff6d00":"#ff1744",border:`1px solid ${p.sla>=95?"#00e67644":p.sla>=80?"#ff6d0044":"#ff174444"}`,borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700,fontFamily:"monospace"}}>{p.sla}%</span></td>
                  <td style={{padding:"11px 14px",color:"#00b8e6",fontFamily:"monospace"}}>{p.orders.toLocaleString()}</td>
                  <td style={{padding:"11px 14px",color:"#00e676",fontFamily:"monospace"}}>{p.revenue.toLocaleString()} ر</td>
                  <td style={{padding:"11px 14px"}}><span style={{background:"#7c4dff22",color:"#7c4dff",border:"1px solid #7c4dff44",borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700}}>{p.commission}%</span></td>
                  <td style={{padding:"11px 14px",color:"#5c6080",fontFamily:"monospace"}}>{p.sub_accounts}</td>
                  <td style={{padding:"11px 14px"}}>
                    <div style={{display:"flex",gap:5}}>
                      <button onClick={()=>setDrawer(p)} style={{background:"#00b8e61a",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:7,padding:"4px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>تعديل</button>
                      <button style={{background:"#ff17441a",color:"#ff1744",border:"1px solid #ff174444",borderRadius:7,padding:"4px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>تعليق</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Edit Drawer */}
      {drawer&&(
        <div style={{position:"fixed",inset:0,zIndex:900}}>
          <div onClick={()=>setDrawer(null)} style={{position:"absolute",inset:0,background:"#000a",backdropFilter:"blur(4px)"}}/>
          <div style={{position:"absolute",right:0,top:0,bottom:0,width:500,background:"#0c0d14",borderLeft:"1px solid #1a1c2e",overflowY:"auto",padding:26}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
              <h3 style={{color:"#e8eaf6",margin:0,fontSize:16,fontWeight:900}}>تعديل: {drawer.name}</h3>
              <button onClick={()=>setDrawer(null)} style={{background:"none",border:"none",color:"#5c6080",cursor:"pointer",fontSize:24}}>✕</button>
            </div>
            {[["اسم المزود",drawer.name,"text"],["المنطقة",drawer.area,"text"],["نسبة العمولة %",drawer.commission,"number"]].map(([l,v,t])=>(
              <div key={l} style={{marginBottom:16}}>
                <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>{l}</label>
                <input type={t} defaultValue={v} style={{background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",width:"100%"}}/>
              </div>
            ))}
            <div style={{marginBottom:16}}>
              <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:8}}>الخدمات المعتمدة</label>
              <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                {["Emergency","Clinic","Lab","Imaging","Home Care","Pharmacy","Online"].map(s=>(
                  <button key={s} style={{padding:"5px 12px",borderRadius:8,fontSize:12,cursor:"pointer",background:"#00b8e622",color:"#00b8e6",border:"1px solid #00b8e644",fontFamily:"'Cairo',sans-serif"}}>{s}</button>
                ))}
              </div>
            </div>
            <div style={{marginBottom:16}}>
              <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>التوفر</label>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:48,height:26,borderRadius:13,background:drawer.available?"#00e676":"#1e1f2e",cursor:"pointer",position:"relative",border:`1px solid ${drawer.available?"#00e67666":"#2e2f45"}`}}>
                  <div style={{width:20,height:20,borderRadius:"50%",background:"#fff",position:"absolute",top:2,left:drawer.available?25:2}}/>
                </div>
                <span style={{color:"#5c6080",fontSize:13}}>{drawer.available?"متاح الآن":"غير متاح"}</span>
              </div>
            </div>
            <div style={{height:1,background:"#1a1c2e",margin:"18px 0"}}/>
            <div style={{display:"flex",gap:8}}>
              <button style={{flex:1,background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:8,padding:"8px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>💾 حفظ</button>
              <button style={{background:"#ff6d001a",color:"#ff6d00",border:"1px solid #ff6d0044",borderRadius:8,padding:"8px 14px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>📄 عقد</button>
              <button style={{background:"#ff17441a",color:"#ff1744",border:"1px solid #ff174444",borderRadius:8,padding:"8px 14px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>🗑️</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ── PATIENTS MANAGEMENT ─────────────────────────────────────
const PatientsPage = () => {
  const [drawer, setDrawer] = useState(null);
  const [search, setSearch] = useState("");
  const patients = [
    {id:"U001",name:"أحمد محمد الزهراني",phone:"+966501234567",status:"active",orders:24,wallet:450,joined:"2024-01-15",insurance:"بوبا",policy:"BP-123456",city:"الرياض",flags:[],family_linked:2},
    {id:"U002",name:"سارة عبدالله العتيبي",phone:"+966509876543",status:"active",orders:8,wallet:120,joined:"2024-03-22",insurance:"ميدنت",policy:"MD-789012",city:"جدة",flags:[],family_linked:0},
    {id:"U003",name:"محمد سعد القحطاني",phone:"+966512345678",status:"blocked",orders:3,wallet:0,joined:"2024-05-10",insurance:null,policy:null,city:"الدمام",flags:["suspicious","multiple_accounts"],family_linked:0},
    {id:"U004",name:"فاطمة علي الدوسري",phone:"+966523456789",status:"active",orders:41,wallet:890,joined:"2023-11-08",insurance:"تكافل",policy:"TK-345678",city:"الرياض",flags:[],family_linked:1},
    {id:"U005",name:"خالد عمر المطيري",phone:"+966534567890",status:"active",orders:12,wallet:230,joined:"2024-02-20",insurance:"بوبا",policy:"BP-901234",city:"مكة",flags:["fraud_suspected"],family_linked:0},
  ];
  const filtered = patients.filter(p=>p.name.includes(search)||p.phone.includes(search));
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{color:"#e8eaf6",margin:0,fontSize:22,fontWeight:900}}>👥 إدارة المرضى</h2>
          <p style={{color:"#5c6080",margin:"4px 0 0",fontSize:13}}>{patients.length} مريض مسجل</p>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button style={{background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>＋ إضافة مريض</button>
          <button style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>📤 تصدير</button>
        </div>
      </div>
      <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:14,marginBottom:14}}>
        <input placeholder="🔍 بحث بالاسم أو الجوال..." value={search} onChange={e=>setSearch(e.target.value)} style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",boxSizing:"border-box"}}/>
      </div>
      <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:13,fontFamily:"'Cairo',sans-serif"}}>
            <thead>
              <tr style={{borderBottom:"1px solid #1a1c2e"}}>
                {["الاسم","الجوال","المدينة","الحالة","الطلبات","المحفظة","التأمين","تاريخ التسجيل","إجراءات"].map(h=>(
                  <th key={h} style={{padding:"11px 14px",textAlign:"right",color:"#5c6080",fontWeight:600,fontSize:12,whiteSpace:"nowrap"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p=>(
                <tr key={p.id} style={{borderBottom:"1px solid #1a1c2e"}}>
                  <td style={{padding:"11px 14px"}}>
                    <div style={{color:"#e8eaf6",fontWeight:700}}>{p.name}</div>
                    {p.flags.length>0&&<div style={{display:"flex",gap:4,marginTop:3}}>{p.flags.map(f=><span key={f} style={{background:"#ff174422",color:"#ff1744",border:"1px solid #ff174444",borderRadius:5,padding:"1px 6px",fontSize:10,fontFamily:"monospace"}}>{f}</span>)}</div>}
                    {p.family_linked>0&&<div style={{color:"#7c4dff",fontSize:11,marginTop:2}}>👨‍👩‍👧 {p.family_linked} حساب عائلي</div>}
                  </td>
                  <td style={{padding:"11px 14px",color:"#5c6080",fontFamily:"monospace",fontSize:12}}>{p.phone}</td>
                  <td style={{padding:"11px 14px",color:"#e8eaf6"}}>{p.city}</td>
                  <td style={{padding:"11px 14px"}}><span style={{background:p.status==="active"?"#00e67622":"#ff174422",color:p.status==="active"?"#00e676":"#ff1744",border:`1px solid ${p.status==="active"?"#00e67644":"#ff174444"}`,borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700,fontFamily:"monospace"}}>{p.status==="active"?"نشط ✅":"محظور 🚫"}</span></td>
                  <td style={{padding:"11px 14px"}}><span style={{background:"#00b8e622",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700,fontFamily:"monospace"}}>{p.orders}</span></td>
                  <td style={{padding:"11px 14px",color:"#00e676",fontFamily:"monospace"}}>{p.wallet} ر</td>
                  <td style={{padding:"11px 14px"}}>{p.insurance?<span style={{background:"#7c4dff22",color:"#7c4dff",border:"1px solid #7c4dff44",borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700}}>{p.insurance}</span>:<span style={{color:"#5c6080"}}>—</span>}</td>
                  <td style={{padding:"11px 14px",color:"#5c6080",fontSize:12}}>{p.joined}</td>
                  <td style={{padding:"11px 14px"}}>
                    <div style={{display:"flex",gap:5}}>
                      <button onClick={()=>setDrawer(p)} style={{background:"#00b8e61a",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:7,padding:"4px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>تفاصيل</button>
                      <button style={{background:p.status==="active"?"#ff17441a":"#00e6761a",color:p.status==="active"?"#ff1744":"#00e676",border:`1px solid ${p.status==="active"?"#ff174444":"#00e67644"}`,borderRadius:7,padding:"4px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>{p.status==="active"?"حظر":"رفع الحظر"}</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {drawer&&(
        <div style={{position:"fixed",inset:0,zIndex:900}}>
          <div onClick={()=>setDrawer(null)} style={{position:"absolute",inset:0,background:"#000a",backdropFilter:"blur(4px)"}}/>
          <div style={{position:"absolute",right:0,top:0,bottom:0,width:500,background:"#0c0d14",borderLeft:"1px solid #1a1c2e",overflowY:"auto",padding:26}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
              <h3 style={{color:"#e8eaf6",margin:0,fontSize:16,fontWeight:900}}>المريض: {drawer.name}</h3>
              <button onClick={()=>setDrawer(null)} style={{background:"none",border:"none",color:"#5c6080",cursor:"pointer",fontSize:24}}>✕</button>
            </div>
            <div style={{background:"#10121c",borderRadius:10,padding:14,marginBottom:18,display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[["ID",drawer.id],["الجوال",drawer.phone],["المدينة",drawer.city],["الطلبات",drawer.orders],["التأمين",drawer.insurance||"—"],["رقم البوليصة",drawer.policy||"—"],["تاريخ التسجيل",drawer.joined]].map(([k,v])=>(
                <div key={k}><div style={{color:"#5c6080",fontSize:11,marginBottom:2}}>{k}</div><div style={{color:"#e8eaf6",fontSize:13,fontWeight:600}}>{v}</div></div>
              ))}
            </div>
            <div style={{marginBottom:16}}>
              <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>تعديل رصيد المحفظة (ر)</label>
              <div style={{display:"flex",gap:8}}>
                <input type="number" defaultValue={drawer.wallet} style={{flex:1,background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none"}}/>
                <button style={{background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:8,padding:"8px 14px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>تحديث</button>
              </div>
            </div>
            <div style={{marginBottom:16}}>
              <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>ملاحظة إدارية</label>
              <textarea rows={3} placeholder="ملاحظة داخلية..." style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",resize:"none",boxSizing:"border-box"}}/>
            </div>
            <div style={{height:1,background:"#1a1c2e",margin:"16px 0"}}/>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              <button style={{background:"#ff6d001a",color:"#ff6d00",border:"1px solid #ff6d0044",borderRadius:8,padding:"8px 14px",fontSize:12,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>🔄 إعادة تعيين</button>
              <button style={{background:"#7c4dff1a",color:"#7c4dff",border:"1px solid #7c4dff44",borderRadius:8,padding:"8px 14px",fontSize:12,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>🔗 دمج حسابات</button>
              <button style={{background:"#00b8e61a",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:8,padding:"8px 14px",fontSize:12,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>💳 المعاملات</button>
              <button style={{background:"#ff17441a",color:"#ff1744",border:"1px solid #ff174444",borderRadius:8,padding:"8px 14px",fontSize:12,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>🚫 حظر</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ── FINANCIAL CONTROL ────────────────────────────────────────
const FinancialControl = () => {
  const commissions = [
    {type:"Hospital",label:"مستشفيات",rate:12,revenue:480000,icon:"🏥"},
    {type:"Doctor",label:"أطباء",rate:10,revenue:280000,icon:"👨‍⚕️"},
    {type:"Lab",label:"مختبرات",rate:8,revenue:120000,icon:"🧪"},
    {type:"Pharmacy",label:"صيدليات",rate:5,revenue:320000,icon:"💊"},
    {type:"Nursing",label:"تمريض",rate:15,revenue:95000,icon:"💉"},
    {type:"Imaging",label:"أشعة",rate:10,revenue:75000,icon:"📡"},
  ];
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{color:"#e8eaf6",margin:0,fontSize:22,fontWeight:900}}>💰 التحكم المالي</h2>
          <p style={{color:"#5c6080",margin:"4px 0 0",fontSize:13}}>إدارة شاملة للتدفقات المالية والعمولات</p>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button style={{background:"#ff6d001a",color:"#ff6d00",border:"1px solid #ff6d0044",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>↩️ رد مبلغ</button>
          <button style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>📊 تقرير مالي</button>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14,marginBottom:24}}>
        {[["إجمالي الإيرادات (شهري)","1,370,000 ر","#00e676","💰"],["العمولات المحصلة","192,738 ر","#00b8e6","📊"],["المبالغ المستردة","18,240 ر","#ff6d00","↩️"],["الغرامات المطبقة","4,800 ر","#ff1744","⚖️"],["محافظ المزودين","284,500 ر","#7c4dff","💳"],["تحويلات اليوم","48,920 ر","#ffd600","🔄"]].map(([l,v,c,i])=>(
          <div key={l} style={{background:"#0c0d14",border:`1px solid ${c}33`,borderRadius:14,padding:20,boxShadow:`0 0 24px ${c}0e`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div><div style={{color:"#5c6080",fontSize:12,marginBottom:8}}>{l}</div><div style={{color:c,fontSize:20,fontWeight:900,fontFamily:"monospace"}}>{v}</div></div>
              <span style={{fontSize:26}}>{i}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
          <h3 style={{color:"#e8eaf6",margin:"0 0 18px",fontSize:15,fontWeight:700}}>📊 العمولات حسب نوع المزود</h3>
          {commissions.map(c=>(
            <div key={c.type} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid #1a1c2e"}}>
              <div style={{display:"flex",gap:10,alignItems:"center"}}>
                <span style={{fontSize:20}}>{c.icon}</span>
                <span style={{color:"#e8eaf6",fontSize:13}}>{c.label}</span>
              </div>
              <div style={{display:"flex",gap:10,alignItems:"center"}}>
                <span style={{color:"#00e676",fontFamily:"monospace",fontSize:12}}>{c.revenue.toLocaleString()} ر</span>
                <input type="number" defaultValue={c.rate} style={{width:65,background:"#10121c",border:"1px solid #1a1c2e",color:"#00e676",borderRadius:6,padding:"4px 8px",fontSize:13,fontFamily:"monospace",textAlign:"center",outline:"none"}}/>
                <span style={{color:"#5c6080",fontSize:12}}>%</span>
                <button style={{background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:6,padding:"3px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>حفظ</button>
              </div>
            </div>
          ))}
        </div>
        <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
          <h3 style={{color:"#e8eaf6",margin:"0 0 18px",fontSize:15,fontWeight:700}}>↩️ إصدار رد مبلغ</h3>
          {[["المريض / رقم الطلب","ابحث بالاسم أو الرقم...","text"],["المبلغ (ر)","0.00","number"]].map(([l,p,t])=>(
            <div key={l} style={{marginBottom:14}}>
              <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>{l}</label>
              <input type={t} placeholder={p} style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",boxSizing:"border-box"}}/>
            </div>
          ))}
          <div style={{marginBottom:14}}>
            <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>سبب الرد</label>
            <select style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
              {["اختر السبب","خطأ في الطلب","إلغاء المريض","شكوى موثقة","قرار إداري"].map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
          <div style={{marginBottom:14}}>
            <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>وجهة الرد</label>
            <select style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
              {["المحفظة الرقمية","البطاقة الأصلية","تحويل بنكي"].map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
          <button style={{width:"100%",background:"#ff6d001a",color:"#ff6d00",border:"1px solid #ff6d0044",borderRadius:8,padding:"10px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>↩️ إصدار رد المبلغ</button>
          <div style={{height:1,background:"#1a1c2e",margin:"18px 0"}}/>
          <h3 style={{color:"#e8eaf6",margin:"0 0 14px",fontSize:14,fontWeight:700}}>⚖️ إصدار غرامة</h3>
          <div style={{marginBottom:14}}>
            <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>المزود</label>
            <select style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
              <option>اختر مزوداً</option>
              <option>مستشفى الرحمة التخصصي</option>
              <option>مختبر الدقة الطبي</option>
            </select>
          </div>
          <input type="number" placeholder="مبلغ الغرامة (ر)" style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",boxSizing:"border-box",marginBottom:14}}/>
          <button style={{width:"100%",background:"#ff17441a",color:"#ff1744",border:"1px solid #ff174444",borderRadius:8,padding:"10px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>⚖️ تطبيق الغرامة</button>
        </div>
      </div>
    </div>
  );
};

// ── ANALYTICS ───────────────────────────────────────────────
const AnalyticsPage = () => {
  const bars = [65,82,45,90,78,95,88,72,85,98,88,94];
  const serviceData = [{label:"Doctor",val:38,color:"#00b8e6"},{label:"Pharmacy",val:28,color:"#7c4dff"},{label:"Lab",val:18,color:"#00bfa5"},{label:"Nursing",val:10,color:"#f50057"},{label:"Imaging",val:6,color:"#ffd600"}];
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{color:"#e8eaf6",margin:0,fontSize:22,fontWeight:900}}>📈 التحليلات والتقارير</h2>
          <p style={{color:"#5c6080",margin:"4px 0 0",fontSize:13}}>رؤى تشغيلية ومالية شاملة</p>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>📊 تصدير Excel</button>
          <button style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>📄 تصدير PDF</button>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:24}}>
        {[["معدل الإتمام","94.2%","#00e676","✅"],["متوسط قيمة الطلب","341 ر","#00b8e6","💰"],["معدل الإلغاء","5.8%","#ff1744","❌"],["رضا العملاء","4.7/5","#ffd600","⭐"],["مزودون نشطون","342","#ff6d00","🏥"],["بروتكاست نجح","97.2%","#00bfa5","📡"],["متوسط وقت القبول","4.2 د","#7c4dff","⚡"],["طلبات منزلية","68%","#f50057","🏠"]].map(([l,v,c,i])=>(
          <div key={l} style={{background:"#0c0d14",border:`1px solid ${c}33`,borderRadius:14,padding:18}}>
            <div style={{display:"flex",justifyContent:"space-between"}}>
              <div><div style={{color:"#5c6080",fontSize:11,marginBottom:6}}>{l}</div><div style={{color:c,fontSize:20,fontWeight:900,fontFamily:"monospace"}}>{v}</div></div>
              <span style={{fontSize:24,opacity:.8}}>{i}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20}}>
        {[["📦 الطلبات اليومية (آخر 12 يوم)","#00b8e6"],["💰 الإيرادات الشهرية (آخر 12 شهر)","#00e676"],["🏥 أداء المزودين (SLA)","#ff6d00"],["📡 نسبة نجاح البرودكاست","#00bfa5"]].map(([title,color],ti)=>(
          <div key={title} style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
            <h3 style={{color:"#e8eaf6",margin:"0 0 16px",fontSize:14,fontWeight:700}}>{title}</h3>
            <div style={{display:"flex",alignItems:"flex-end",gap:4,height:100}}>
              {bars.map((h,j)=>(
                <div key={j} style={{flex:1,borderRadius:"3px 3px 0 0",background:`${color}${Math.round(h/2+40).toString(16)}`,height:`${h}%`,transition:"height .4s"}}/>
              ))}
            </div>
            <div style={{color:"#5c6080",fontSize:11,textAlign:"center",marginTop:8}}>آخر 12 فترة</div>
          </div>
        ))}
      </div>
      {/* Service Distribution */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
          <h3 style={{color:"#e8eaf6",margin:"0 0 18px",fontSize:14,fontWeight:700}}>⚕️ توزيع الطلبات حسب الخدمة</h3>
          {serviceData.map(s=>(
            <div key={s.label} style={{marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                <span style={{color:"#e8eaf6",fontSize:13}}>{s.label}</span>
                <span style={{color:s.color,fontFamily:"monospace",fontWeight:700}}>{s.val}%</span>
              </div>
              <div style={{width:"100%",height:8,background:"#1a1c2e",borderRadius:4}}>
                <div style={{width:`${s.val}%`,height:"100%",background:s.color,borderRadius:4,transition:"width .5s"}}/>
              </div>
            </div>
          ))}
        </div>
        <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
          <h3 style={{color:"#e8eaf6",margin:"0 0 18px",fontSize:14,fontWeight:700}}>🗺️ توزيع الطلبات حسب المدينة</h3>
          {[{city:"الرياض",val:48,orders:617},{city:"جدة",val:28,orders:360},{city:"الدمام",val:12,orders:154},{city:"مكة",val:8,orders:103},{city:"المدينة",val:4,orders:51}].map(c=>(
            <div key={c.city} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #1a1c2e"}}>
              <span style={{color:"#e8eaf6",fontSize:13}}>{c.city}</span>
              <div style={{display:"flex",gap:10,alignItems:"center"}}>
                <div style={{width:80,height:6,background:"#1a1c2e",borderRadius:3}}>
                  <div style={{width:`${c.val}%`,height:"100%",background:"#00b8e6",borderRadius:3}}/>
                </div>
                <span style={{color:"#00b8e6",fontFamily:"monospace",fontSize:12,minWidth:40}}>{c.orders}</span>
                <span style={{color:"#5c6080",fontSize:11}}>{c.val}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── THEME BUILDER ────────────────────────────────────────────
const ThemeBuilder = ({ onThemeChange }) => {
  const [colors, setColors] = useState({
    primary:"#00b8e6", secondary:"#00e676", danger:"#ff1744",
    warning:"#ff6d00", bg_dark:"#07080d", surface:"#0c0d14", text:"#e8eaf6",
  });
  const presets = [
    {name:"Cyber Blue (الافتراضي)",colors:{primary:"#00b8e6",secondary:"#00e676",danger:"#ff1744",warning:"#ff6d00",bg_dark:"#07080d",surface:"#0c0d14",text:"#e8eaf6"}},
    {name:"Forest Green",colors:{primary:"#22c55e",secondary:"#84cc16",danger:"#ef4444",warning:"#f59e0b",bg_dark:"#052e16",surface:"#064e3b",text:"#f0fdf4"}},
    {name:"Royal Purple",colors:{primary:"#a855f7",secondary:"#ec4899",danger:"#f43f5e",warning:"#f59e0b",bg_dark:"#1e1030",surface:"#2d1f4a",text:"#faf5ff"}},
    {name:"Sunset Orange",colors:{primary:"#f97316",secondary:"#fbbf24",danger:"#ef4444",warning:"#06b6d4",bg_dark:"#1a0a00",surface:"#2a1000",text:"#fff7ed"}},
    {name:"Ocean Teal",colors:{primary:"#00bfa5",secondary:"#00e5ff",danger:"#ff1744",warning:"#ff9800",bg_dark:"#001a1a",surface:"#00292a",text:"#e0f7fa"}},
  ];
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{color:"#e8eaf6",margin:0,fontSize:22,fontWeight:900}}>🎨 Theme Builder — تخصيص التطبيق</h2>
          <p style={{color:"#5c6080",margin:"4px 0 0",fontSize:13}}>غيّر مظهر التطبيق بالكامل من هنا — يُطبَّق فوراً على المستخدمين</p>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button style={{background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>💾 حفظ وتطبيق</button>
          <button style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>↩️ إعادة تعيين</button>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 300px",gap:20}}>
        <div>
          {/* Presets */}
          <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20,marginBottom:16}}>
            <h3 style={{color:"#e8eaf6",margin:"0 0 18px",fontSize:15,fontWeight:700}}>🎨 الثيمات الجاهزة</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:12}}>
              {presets.map(p=>(
                <div key={p.name} onClick={()=>setColors(p.colors)} style={{borderRadius:10,overflow:"hidden",cursor:"pointer",border:`2px solid ${colors.primary===p.colors.primary?p.colors.primary:"transparent"}`,transition:"all .2s"}}>
                  <div style={{height:40,background:`linear-gradient(135deg,${p.colors.primary},${p.colors.secondary})`}}/>
                  <div style={{background:p.colors.surface,padding:"8px 10px"}}>
                    <div style={{color:p.colors.text,fontSize:11,fontWeight:700}}>{p.name}</div>
                    <div style={{display:"flex",gap:4,marginTop:5}}>
                      {[p.colors.primary,p.colors.secondary,p.colors.danger,p.colors.warning].map(c=>(
                        <div key={c} style={{width:14,height:14,borderRadius:"50%",background:c}}/>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Custom Colors */}
          <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
            <h3 style={{color:"#e8eaf6",margin:"0 0 18px",fontSize:15,fontWeight:700}}>🖌️ تخصيص الألوان يدوياً</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16}}>
              {Object.entries(colors).map(([key,val])=>(
                <div key={key} style={{display:"flex",alignItems:"center",gap:12}}>
                  <input type="color" value={val} onChange={e=>setColors(prev=>({...prev,[key]:e.target.value}))} style={{width:48,height:48,borderRadius:10,border:"none",cursor:"pointer",padding:2,background:"none"}}/>
                  <div>
                    <div style={{color:"#5c6080",fontSize:11,marginBottom:2}}>{key}</div>
                    <div style={{color:val,fontFamily:"monospace",fontSize:13,fontWeight:700}}>{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Preview */}
        <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
          <h3 style={{color:"#e8eaf6",margin:"0 0 16px",fontSize:15,fontWeight:700}}>👁️ معاينة مباشرة</h3>
          <div style={{background:colors.bg_dark,border:`1px solid ${colors.primary}33`,borderRadius:12,padding:16,marginBottom:16}}>
            <div style={{background:colors.surface,borderRadius:8,padding:12,marginBottom:10}}>
              <div style={{color:colors.text,fontWeight:700,fontSize:14,marginBottom:8}}>بطاقة نموذج</div>
              <div style={{display:"flex",gap:6,marginBottom:8}}>
                <span style={{background:colors.primary+"22",color:colors.primary,border:`1px solid ${colors.primary}44`,borderRadius:6,padding:"2px 10px",fontSize:11}}>نشط</span>
                <span style={{background:colors.danger+"22",color:colors.danger,border:`1px solid ${colors.danger}44`,borderRadius:6,padding:"2px 10px",fontSize:11}}>موقوف</span>
              </div>
              <button style={{background:colors.primary+"22",color:colors.primary,border:`1px solid ${colors.primary}44`,borderRadius:8,padding:"8px 18px",fontSize:13,fontFamily:"'Cairo',sans-serif",cursor:"pointer",fontWeight:700}}>زر أساسي</button>
            </div>
            <div style={{background:colors.surface,borderRadius:8,padding:12}}>
              <div style={{color:colors.secondary,fontSize:22,fontWeight:900,fontFamily:"monospace"}}>48,920 ر</div>
              <div style={{color:colors.text,fontSize:12,opacity:.7,marginTop:4}}>إيرادات اليوم</div>
            </div>
          </div>
          {/* Font & Border Settings */}
          <div style={{marginBottom:14}}>
            <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>نوع الخط</label>
            <select style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
              {["Cairo (الافتراضي)","Tajawal","Almarai","IBM Plex Arabic"].map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
          <div style={{marginBottom:14}}>
            <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>حجم الخط الأساسي</label>
            <select style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
              {["12px صغير","13px متوسط (افتراضي)","14px كبير","15px كبير جداً"].map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
          <div style={{marginBottom:20}}>
            <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>حدة الزوايا (Border Radius)</label>
            <select style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
              {["4px حادة","8px متوسطة","12px ناعمة (افتراضي)","20px دائرية"].map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
          <button style={{width:"100%",background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:8,padding:"10px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>💾 تطبيق الثيم الآن</button>
        </div>
      </div>
    </div>
  );
};

// ── CMS & CONTENT ────────────────────────────────────────────
const CMSPage = () => {
  const [editing, setEditing] = useState(null);
  const [val, setVal] = useState("");
  const content = [
    {id:"C001",key:"onboarding_title",value:"مرحباً بك في منصة نبض بلس",screen:"Onboarding",last_edit:"2025-05-01"},
    {id:"C002",key:"home_hero_text",value:"أفضل رعاية صحية في بيتك",screen:"Home",last_edit:"2025-05-10"},
    {id:"C003",key:"emergency_cta",value:"اتصل بالطوارئ الآن",screen:"Emergency",last_edit:"2025-04-20"},
    {id:"C004",key:"cancellation_policy",value:"يمكن الإلغاء قبل 30 دقيقة من الموعد مجاناً",screen:"Booking",last_edit:"2025-05-05"},
    {id:"C005",key:"pharmacy_broadcast_msg",value:"جاري البحث عن صيدلية قريبة منك...",screen:"Pharmacy",last_edit:"2025-05-15"},
    {id:"C006",key:"nursing_supplies_warning",value:"هذه الخدمة تشمل أجر يد الممرض فقط — يرجى توفير المستلزمات",screen:"Nursing",last_edit:"2025-05-12"},
    {id:"C007",key:"lab_fasting_alert",value:"⚠️ تنبيه طبي: هذا الفحص يتطلب صيام",screen:"Lab",last_edit:"2025-05-08"},
    {id:"C008",key:"shortage_warning",value:"هذا الدواء قد يكون ناقصاً في السوق حالياً — اضغط لعرض البدائل",screen:"Pharmacy",last_edit:"2025-05-20"},
  ];
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{color:"#e8eaf6",margin:0,fontSize:22,fontWeight:900}}>✏️ إدارة المحتوى (CMS)</h2>
          <p style={{color:"#5c6080",margin:"4px 0 0",fontSize:13}}>تعديل نصوص وشاشات التطبيق مباشرة بدون برمجة</p>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button style={{background:"#00b8e61a",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>🔄 نشر جميع التغييرات</button>
          <button style={{background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>＋ نص جديد</button>
        </div>
      </div>
      <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:13,fontFamily:"'Cairo',sans-serif"}}>
            <thead>
              <tr style={{borderBottom:"1px solid #1a1c2e"}}>
                {["ID","المفتاح","القيمة الحالية (انقر للتعديل)","الشاشة","آخر تعديل","إجراءات"].map(h=>(
                  <th key={h} style={{padding:"11px 14px",textAlign:"right",color:"#5c6080",fontWeight:600,fontSize:12}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {content.map(c=>(
                <tr key={c.id} style={{borderBottom:"1px solid #1a1c2e"}}>
                  <td style={{padding:"11px 14px",color:"#5c6080",fontFamily:"monospace",fontSize:11}}>{c.id}</td>
                  <td style={{padding:"11px 14px"}}><span style={{color:"#00bfa5",fontFamily:"monospace",fontSize:12}}>{c.key}</span></td>
                  <td style={{padding:"11px 14px",maxWidth:300}}>
                    {editing===c.id
                      ? <input defaultValue={c.value} autoFocus onBlur={()=>setEditing(null)} style={{background:"#10121c",border:"1px solid #00b8e6",color:"#e8eaf6",borderRadius:6,padding:"4px 10px",fontSize:12,fontFamily:"'Cairo',sans-serif",outline:"none",width:280}}/>
                      : <span style={{color:"#e8eaf6",fontSize:12,cursor:"pointer",display:"block",maxWidth:280,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}} onClick={()=>setEditing(c.id)} title="انقر للتعديل المباشر">{c.value}</span>
                    }
                  </td>
                  <td style={{padding:"11px 14px"}}><span style={{background:"#7c4dff22",color:"#7c4dff",border:"1px solid #7c4dff44",borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700}}>{c.screen}</span></td>
                  <td style={{padding:"11px 14px",color:"#5c6080",fontSize:12}}>{c.last_edit}</td>
                  <td style={{padding:"11px 14px"}}>
                    <div style={{display:"flex",gap:5}}>
                      <button onClick={()=>setEditing(c.id)} style={{background:"#00b8e61a",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:7,padding:"4px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>تعديل</button>
                      <button style={{background:"#ff17441a",color:"#ff1744",border:"1px solid #ff174444",borderRadius:7,padding:"4px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>حذف</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ── SYSTEM CONFIG ────────────────────────────────────────────
const SystemConfig = () => {
  const sections = [
    {title:"الرسوم والعمولات",fields:[{k:"base_fee",l:"رسوم الخدمة الأساسية %",v:"5"},{k:"delivery_fee",l:"رسوم التوصيل ر",v:"15"},{k:"urgent_fee",l:"رسوم الطلبات العاجلة %",v:"20"},{k:"min_order",l:"الحد الأدنى للطلب ر",v:"50"}]},
    {title:"حدود البرودكاست",fields:[{k:"broadcast_radius_1",l:"النطاق الأول كم",v:"4"},{k:"broadcast_wait_1",l:"مدة الانتظار (دقيقة)",v:"3"},{k:"broadcast_radius_2",l:"النطاق الثاني كم",v:"6"},{k:"broadcast_radius_3",l:"النطاق الثالث كم",v:"8"}]},
    {title:"حدود النظام",fields:[{k:"delivery_radius",l:"أقصى نطاق التوصيل كم",v:"25"},{k:"max_bookings",l:"أقصى حجوزات يومياً للمريض",v:"5"},{k:"cancel_window",l:"نافذة الإلغاء (دقيقة)",v:"30"},{k:"auto_cancel_time",l:"إلغاء تلقائي بعد (دقيقة)",v:"20"}]},
    {title:"قواعد الإلغاء والغرامات",fields:[{k:"cancel_fee",l:"غرامة الإلغاء المتأخر %",v:"10"},{k:"cancel_threshold",l:"حد الإلغاء قبل الحظر (مرة)",v:"3"},{k:"provider_cancel_penalty",l:"غرامة إلغاء المزود %",v:"15"}]},
    {title:"إعدادات الطوارئ",fields:[{k:"emergency_radius",l:"نطاق إرسال تنبيه الطوارئ كم",v:"5"},{k:"emergency_wait",l:"وقت الانتظار قبل تدخل الأدمن (ثانية)",v:"30"},{k:"ambulance_eta_threshold",l:"حد ETA للتنبيه (دقيقة)",v:"15"}]},
    {title:"إعدادات AI والخوارزميات",fields:[{k:"llama_enabled",l:"تفعيل Llama-3 لترجمة الروشتات",v:"1"},{k:"rxnav_enabled",l:"تفعيل RxNav للتداخلات الدوائية",v:"1"},{k:"ocr_confidence",l:"الحد الأدنى لدقة OCR %",v:"80"}]},
  ];
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{color:"#e8eaf6",margin:0,fontSize:22,fontWeight:900}}>⚙️ إعدادات النظام</h2>
          <p style={{color:"#5c6080",margin:"4px 0 0",fontSize:13}}>تحكم في قواعد وسياسات المنصة</p>
        </div>
        <button style={{background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>💾 حفظ جميع الإعدادات</button>
      </div>
      {sections.map(s=>(
        <div key={s.title} style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20,marginBottom:14}}>
          <h3 style={{color:"#00b8e6",margin:"0 0 18px",fontSize:14,fontWeight:700,paddingBottom:10,borderBottom:"1px solid #1a1c2e"}}>{s.title}</h3>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:16}}>
            {s.fields.map(f=>(
              <div key={f.k} style={{marginBottom:0}}>
                <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>{f.l}</label>
                <input type={isNaN(f.v)?"text":"number"} defaultValue={f.v} style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",boxSizing:"border-box"}}/>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// ── PERMISSIONS & ROLES ──────────────────────────────────────
const PermissionsPage = () => {
  const [modal, setModal] = useState(false);
  const admins = [
    {id:"A001",name:"أحمد الحربي",role:"SUPER_ADMIN",email:"ahmed@nabdah.sa",lastLogin:"الآن",status:"active"},
    {id:"A002",name:"منى العتيبي",role:"OPERATIONS",email:"mona@nabdah.sa",lastLogin:"2 ساعة",status:"active"},
    {id:"A003",name:"سارة الدوسري",role:"FINANCE",email:"sara@nabdah.sa",lastLogin:"أمس",status:"active"},
    {id:"A004",name:"خالد الغامدي",role:"SUPPORT",email:"khaled@nabdah.sa",lastLogin:"3 أيام",status:"inactive"},
    {id:"A005",name:"نورا الشهراني",role:"CONTENT",email:"noura@nabdah.sa",lastLogin:"اليوم",status:"active"},
  ];
  const ROLES_DATA = {
    SUPER_ADMIN:{label:"Super Admin",color:"#ff1744",icon:"👑",perms:["كل الأقسام","Kill Switches","الإعدادات","المالية","API"]},
    OPERATIONS:{label:"Operations",color:"#ff6d00",icon:"⚙️",perms:["المزودون","المرضى","الطلبات","البرودكاست","الطوارئ"]},
    FINANCE:{label:"Finance",color:"#00e676",icon:"💰",perms:["التقارير المالية","العمولات","المبالغ المستردة","الفواتير"]},
    SUPPORT:{label:"Support",color:"#7c4dff",icon:"🎧",perms:["المرضى","الشكاوى","المحادثات","الطلبات (قراءة)"]},
    CONTENT:{label:"Content",color:"#ffd600",icon:"✏️",perms:["CMS","البانرات","الإشعارات","التقييمات"]},
  };
  const statusC = {active:"#00e676",inactive:"#5c6080"};
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{color:"#e8eaf6",margin:0,fontSize:22,fontWeight:900}}>🔐 الصلاحيات والأدوار</h2>
          <p style={{color:"#5c6080",margin:"4px 0 0",fontSize:13}}>إدارة فريق الإدارة وصلاحياتهم</p>
        </div>
        <button onClick={()=>setModal(true)} style={{background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>＋ إضافة أدمن</button>
      </div>
      {/* Roles Cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:14,marginBottom:24}}>
        {Object.entries(ROLES_DATA).map(([key,r])=>(
          <div key={key} style={{background:"#0c0d14",border:`1px solid ${r.color}33`,borderRadius:14,padding:18,boxShadow:`0 0 24px ${r.color}0e`}}>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:10}}>
              <span style={{fontSize:22}}>{r.icon}</span>
              <span style={{color:r.color,fontWeight:700,fontSize:13}}>{r.label}</span>
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
              {r.perms.map(p=><span key={p} style={{background:r.color+"11",color:r.color,fontSize:9,borderRadius:4,padding:"1px 6px"}}>{p}</span>)}
            </div>
          </div>
        ))}
      </div>
      {/* Admins Table */}
      <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:13,fontFamily:"'Cairo',sans-serif"}}>
            <thead>
              <tr style={{borderBottom:"1px solid #1a1c2e"}}>
                {["ID","الاسم","البريد","الدور","آخر دخول","الحالة","إجراءات"].map(h=>(
                  <th key={h} style={{padding:"11px 14px",textAlign:"right",color:"#5c6080",fontWeight:600,fontSize:12}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {admins.map(a=>(
                <tr key={a.id} style={{borderBottom:"1px solid #1a1c2e"}}>
                  <td style={{padding:"11px 14px",color:"#5c6080",fontFamily:"monospace",fontSize:11}}>{a.id}</td>
                  <td style={{padding:"11px 14px",color:"#e8eaf6",fontWeight:700}}>{a.name}</td>
                  <td style={{padding:"11px 14px",color:"#5c6080",fontSize:12}}>{a.email}</td>
                  <td style={{padding:"11px 14px"}}>
                    <span style={{background:ROLES_DATA[a.role].color+"22",color:ROLES_DATA[a.role].color,border:`1px solid ${ROLES_DATA[a.role].color}44`,borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700}}>
                      {ROLES_DATA[a.role].icon} {ROLES_DATA[a.role].label}
                    </span>
                  </td>
                  <td style={{padding:"11px 14px",color:"#5c6080",fontSize:12}}>{a.lastLogin}</td>
                  <td style={{padding:"11px 14px"}}><span style={{background:statusC[a.status]+"22",color:statusC[a.status],border:`1px solid ${statusC[a.status]}44`,borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:700,fontFamily:"monospace"}}>{a.status==="active"?"نشط":"غير نشط"}</span></td>
                  <td style={{padding:"11px 14px"}}>
                    <div style={{display:"flex",gap:5}}>
                      <button style={{background:"#00b8e61a",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:7,padding:"4px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>تعديل الدور</button>
                      <button style={{background:"#ff17441a",color:"#ff1744",border:"1px solid #ff174444",borderRadius:7,padding:"4px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>تعليق</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {modal&&(
        <div onClick={e=>e.target===e.currentTarget&&setModal(false)} style={{position:"fixed",inset:0,background:"#000c",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)"}}>
          <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:18,width:480,padding:30}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
              <h3 style={{color:"#e8eaf6",margin:0,fontSize:17,fontWeight:900}}>إضافة أدمن جديد</h3>
              <button onClick={()=>setModal(false)} style={{background:"none",border:"none",color:"#5c6080",cursor:"pointer",fontSize:24}}>✕</button>
            </div>
            {[["الاسم الكامل","الاسم","text"],["البريد الإلكتروني","email@nabdah.sa","email"]].map(([l,p,t])=>(
              <div key={l} style={{marginBottom:16}}>
                <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>{l}</label>
                <input type={t} placeholder={p} style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",boxSizing:"border-box"}}/>
              </div>
            ))}
            <div style={{marginBottom:16}}>
              <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>الدور</label>
              <select style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
                {Object.entries(ROLES_DATA).map(([k,v])=><option key={k} value={k}>{v.icon} {v.label}</option>)}
              </select>
            </div>
            <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
              <button onClick={()=>setModal(false)} style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:8,padding:"8px 18px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>إلغاء</button>
              <button style={{background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:8,padding:"8px 18px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>✅ إضافة ودعوة</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ── CUSTOM REPORTS BUILDER ───────────────────────────────────
const CustomReports = () => {
  const [cols, setCols] = useState(["المزود","الإيرادات","الطلبات","SLA"]);
  const allCols = ["المزود","الإيرادات","الطلبات","العمولة","التقييم","SLA","المنطقة","النوع","تاريخ الانضمام","عدد الأطباء","حسابات فرعية"];
  const data = [
    {n:"مستشفى الرحمة",rev:"184,200 ر",ord:1240,sla:"98%",comm:"12%",rate:"⭐4.8",area:"الرياض",type:"Hospital"},
    {n:"مختبر الدقة",rev:"67,800 ر",ord:920,sla:"96%",comm:"8%",rate:"⭐4.7",area:"الدمام",type:"Lab"},
    {n:"صيدلية النهدي",rev:"98,400 ر",ord:2100,sla:"92%",comm:"5%",rate:"⭐4.5",area:"الرياض",type:"Pharmacy"},
    {n:"مركز النبض",rev:"42,000 ر",ord:340,sla:"99%",comm:"15%",rate:"⭐4.9",area:"الرياض",type:"Nursing"},
  ];
  const colMap = {"المزود":"n","الإيرادات":"rev","الطلبات":"ord","SLA":"sla","العمولة":"comm","التقييم":"rate","المنطقة":"area","النوع":"type"};
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{color:"#e8eaf6",margin:0,fontSize:22,fontWeight:900}}>📋 منشئ التقارير المخصصة</h2>
          <p style={{color:"#5c6080",margin:"4px 0 0",fontSize:13}}>بناء تقارير مخصصة بدون برمجة</p>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button style={{background:"#00b8e61a",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>⚡ إنشاء التقرير</button>
          <button style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>📊 Excel</button>
          <button style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>📄 PDF</button>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"300px 1fr",gap:20}}>
        <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
          <h3 style={{color:"#e8eaf6",margin:"0 0 16px",fontSize:14,fontWeight:700}}>⚙️ إعداد التقرير</h3>
          <div style={{marginBottom:16}}>
            <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>مصدر البيانات</label>
            <select style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
              {["المزودون","المرضى","الطلبات","التحاليل","المالية"].map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
          <div style={{marginBottom:16}}>
            <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>الفترة الزمنية</label>
            <select style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
              {["اليوم","الأسبوع","الشهر","ربع السنة","مخصص"].map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
          <div style={{marginBottom:16}}>
            <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:8}}>الأعمدة</label>
            <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
              {allCols.map(c=>(
                <button key={c} onClick={()=>setCols(prev=>prev.includes(c)?prev.filter(x=>x!==c):[...prev,c])} style={{padding:"4px 10px",borderRadius:6,fontSize:11,cursor:"pointer",background:cols.includes(c)?"#00b8e622":"transparent",color:cols.includes(c)?"#00b8e6":"#5c6080",border:`1px solid ${cols.includes(c)?"#00b8e644":"#1a1c2e"}`,fontFamily:"'Cairo',sans-serif"}}>{c}</button>
              ))}
            </div>
          </div>
          <div style={{marginBottom:16}}>
            <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>ترتيب حسب</label>
            <select style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
              {["الإيرادات تنازلي","الطلبات تنازلي","التقييم تنازلي","SLA تنازلي"].map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
          <div style={{marginBottom:0}}>
            <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>الحد الأقصى للنتائج</label>
            <input type="number" defaultValue={50} style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",boxSizing:"border-box"}}/>
          </div>
        </div>
        <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:14,padding:20}}>
          <h3 style={{color:"#e8eaf6",margin:"0 0 16px",fontSize:14,fontWeight:700}}>👁️ معاينة النتائج</h3>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:13,fontFamily:"'Cairo',sans-serif"}}>
              <thead>
                <tr style={{borderBottom:"1px solid #1a1c2e"}}>
                  {cols.map(c=><th key={c} style={{padding:"11px 14px",textAlign:"right",color:"#5c6080",fontWeight:600,fontSize:12,whiteSpace:"nowrap"}}>{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {data.map((row,i)=>(
                  <tr key={i} style={{borderBottom:"1px solid #1a1c2e"}}>
                    {cols.map(c=>{
                      const k=colMap[c];
                      const v=k?row[k]:row[c]||"—";
                      return <td key={c} style={{padding:"11px 14px",color:c==="المزود"?"#e8eaf6":c==="الإيرادات"?"#00e676":c==="SLA"?"#00b8e6":c==="التقييم"?"#ffd600":"#e8eaf6",fontFamily:["الإيرادات","الطلبات","SLA","العمولة"].includes(c)?"monospace":"'Cairo',sans-serif",fontWeight:c==="المزود"?700:400,whiteSpace:"nowrap"}}>{v}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── WORKFLOW AUTOMATION ──────────────────────────────────────
const WorkflowPage = () => {
  const [modal, setModal] = useState(false);
  const workflows = [
    {id:"WF001",name:"إسناد تلقائي للطلبات",desc:"يُسند الطلب للمزود الأقرب والمتاح تلقائياً عند استقباله",active:true,runs:1240,trigger:"new_order",actions:["find_nearest","notify_provider","start_broadcast"]},
    {id:"WF002",name:"تنبيه الإلغاء المتكرر",desc:"تنبيه الأدمن عند تجاوز المريض 3 إلغاءات يومياً",active:true,runs:42,trigger:"patient_cancels",actions:["check_threshold","notify_admin","flag_patient"]},
    {id:"WF003",name:"تجديد العقود القادم",desc:"تنبيه الأدمن وإشعار المزود قبل 30 يوم من انتهاء العقد",active:true,runs:8,trigger:"contract_expiry_30d",actions:["notify_admin","notify_provider","create_task"]},
    {id:"WF004",name:"تقرير يومي تلقائي",desc:"إرسال ملخص العمليات اليومي للأدمن في نهاية كل يوم",active:false,runs:0,trigger:"daily_cron",actions:["generate_report","send_email"]},
    {id:"WF005",name:"حظر المريض عند الاحتيال",desc:"حظر فوري تلقائي عند رصد نشاط احتيالي متعدد",active:true,runs:3,trigger:"fraud_detected",actions:["block_user","notify_admin","log_action"]},
    {id:"WF006",name:"توسيع البرودكاست التلقائي",desc:"توسيع نطاق البرودكاست تلقائياً عند عدم الاستجابة خلال 3 دقائق",active:true,runs:18,trigger:"broadcast_timeout",actions:["expand_radius","reboadcast","notify_admin_if_8km"]},
  ];
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26,flexWrap:"wrap",gap:12}}>
        <div>
          <h2 style={{color:"#e8eaf6",margin:0,fontSize:22,fontWeight:900}}>🤖 أتمتة العمليات</h2>
          <p style={{color:"#5c6080",margin:"4px 0 0",fontSize:13}}>سير العمل التلقائي — يُنفَّذ بدون تدخل بشري</p>
        </div>
        <button onClick={()=>setModal(true)} style={{background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:8,padding:"8px 18px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>＋ سير عمل جديد</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:16}}>
        {workflows.map(w=>(
          <div key={w.id} style={{background:"#0c0d14",border:`1px solid ${w.active?"#00e67633":"#1a1c2e"}`,borderRadius:14,padding:20,boxShadow:w.active?`0 0 20px #00e6760e`:"none"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
              <div>
                <div style={{color:"#e8eaf6",fontWeight:700,fontSize:14,marginBottom:4}}>{w.name}</div>
                <div style={{color:"#5c6080",fontSize:12,lineHeight:1.6}}>{w.desc}</div>
              </div>
              <div onClick={()=>{}} style={{width:48,height:26,borderRadius:13,background:w.active?"#00e676":"#1e1f2e",cursor:"pointer",position:"relative",border:`1px solid ${w.active?"#00e67666":"#2e2f45"}`,flexShrink:0,marginRight:10}}>
                <div style={{width:20,height:20,borderRadius:"50%",background:"#fff",position:"absolute",top:2,left:w.active?25:2}}/>
              </div>
            </div>
            <div style={{marginBottom:12}}>
              <div style={{color:"#5c6080",fontSize:10,marginBottom:6,fontWeight:700,letterSpacing:.5,textTransform:"uppercase"}}>مشغّل الحدث</div>
              <span style={{background:"#7c4dff22",color:"#7c4dff",border:"1px solid #7c4dff44",borderRadius:6,padding:"2px 10px",fontSize:11,fontFamily:"monospace"}}>{w.trigger}</span>
            </div>
            <div style={{marginBottom:14}}>
              <div style={{color:"#5c6080",fontSize:10,marginBottom:6,fontWeight:700,letterSpacing:.5,textTransform:"uppercase"}}>الإجراءات</div>
              <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                {w.actions.map((a,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:2}}>
                    <span style={{background:"#00b8e622",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:5,padding:"1px 7px",fontSize:10,fontFamily:"monospace"}}>{a}</span>
                    {i<w.actions.length-1&&<span style={{color:"#5c6080",fontSize:10}}>→</span>}
                  </div>
                ))}
              </div>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{color:"#5c6080",fontSize:12}}>
                تشغيلات: <span style={{color:"#00b8e6",fontFamily:"monospace",fontWeight:700}}>{w.runs.toLocaleString()}</span>
              </div>
              <div style={{display:"flex",gap:6}}>
                <button style={{background:"#00b8e61a",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:7,padding:"4px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>تعديل</button>
                <button style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:7,padding:"4px 10px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>السجل</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {modal&&(
        <div onClick={e=>e.target===e.currentTarget&&setModal(false)} style={{position:"fixed",inset:0,background:"#000c",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)"}}>
          <div style={{background:"#0c0d14",border:"1px solid #1a1c2e",borderRadius:18,width:560,padding:30,maxHeight:"85vh",overflowY:"auto"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
              <h3 style={{color:"#e8eaf6",margin:0,fontSize:17,fontWeight:900}}>سير عمل جديد</h3>
              <button onClick={()=>setModal(false)} style={{background:"none",border:"none",color:"#5c6080",cursor:"pointer",fontSize:24}}>✕</button>
            </div>
            {[["اسم سير العمل","مثال: تنبيه عدم الإسناد","text"],["وصف الغرض","ماذا يفعل هذا السير؟","text"]].map(([l,p,t])=>(
              <div key={l} style={{marginBottom:16}}>
                <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>{l}</label>
                <input type={t} placeholder={p} style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",boxSizing:"border-box"}}/>
              </div>
            ))}
            <div style={{marginBottom:16}}>
              <label style={{display:"block",color:"#5c6080",fontSize:11,fontWeight:700,marginBottom:6}}>حدث التشغيل (Trigger)</label>
              <select style={{width:"100%",background:"#10121c",border:"1px solid #1a1c2e",color:"#e8eaf6",borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
                {["اختر حدثاً","new_order","broadcast_timeout","patient_cancels","contract_expiry_30d","fraud_detected","daily_cron","provider_low_sla"].map(o=><option key={o}>{o}</option>)}
              </select>
            </div>
            <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
              <button onClick={()=>setModal(false)} style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:8,padding:"8px 18px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>إلغاء</button>
              <button style={{background:"#00e6761a",color:"#00e676",border:"1px solid #00e67644",borderRadius:8,padding:"8px 18px",fontSize:13,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>✅ إنشاء</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ── AI & API CONFIG ──────────────────────────────────────────
const AIConfig = () => (
  <div>
    <div style={{marginBottom:26}}>
      <h2 style={{color:"#e8eaf6",margin:0,fontSize:22,fontWeight:900}}>🧠 إعدادات AI والـ APIs الخارجية</h2>
      <p style={{color:"#5c6080",margin:"4px 0 0",fontSize:13}}>إدارة وتكوين الذكاء الاصطناعي والخدمات الخارجية المرتبطة بالمنصة</p>
    </div>
    {[
      {name:"Llama-3 (ترجمة الروشتات)",desc:"يترجم الروشتات من مصطلحات طبية لعامية — يعمل على السيرفر الخاص بدون تكلفة",status:true,endpoint:"http://llama.internal:8080/translate",key:"—",calls_today:342,latency:"1.2 ث"},
      {name:"RxNav API (التداخلات الدوائية)",desc:"يفحص تعارض المواد الفعالة تلقائياً عند بناء السلة الدوائية",status:true,endpoint:"https://rxnav.nlm.nih.gov/REST",key:"مجاني 100%",calls_today:1840,latency:"0.3 ث"},
      {name:"Google Maps + Geocoding",desc:"تحديد الموقع وتحليل الإحداثيات للعناوين التفصيلية",status:true,endpoint:"https://maps.googleapis.com/maps/api",key:"AIza...xxxx",calls_today:2840,latency:"0.4 ث"},
      {name:"Tesseract OCR (قراءة الروشتات)",desc:"يقرأ الروشتات المكتوبة بخط اليد ويستخرج الأدوية",status:true,endpoint:"http://ocr.internal:5000/parse",key:"—",calls_today:89,latency:"2.1 ث"},
      {name:"Unifonic SMS",desc:"إرسال رسائل SMS التحقق والإشعارات",status:true,endpoint:"https://api.unifonic.com/rest/SMS",key:"UNF...xxxx",calls_today:984,latency:"0.8 ث"},
      {name:"Firebase FCM (Push Notifications)",desc:"إشعارات Push للأجهزة — iOS وAndroid",status:true,endpoint:"https://fcm.googleapis.com/fcm/send",key:"AAAA...xxxx",calls_today:2847,latency:"0.2 ث"},
    ].map(api=>(
      <div key={api.name} style={{background:"#0c0d14",border:`1px solid ${api.status?"#00b8e633":"#1a1c2e"}`,borderRadius:14,padding:20,marginBottom:14}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
          <div>
            <div style={{color:"#e8eaf6",fontWeight:700,fontSize:14,marginBottom:4}}>{api.name}</div>
            <div style={{color:"#5c6080",fontSize:12,lineHeight:1.6}}>{api.desc}</div>
          </div>
          <div style={{display:"flex",gap:10,alignItems:"center",flexShrink:0,marginRight:14}}>
            <div style={{width:48,height:26,borderRadius:13,background:api.status?"#00e676":"#1e1f2e",cursor:"pointer",position:"relative",border:`1px solid ${api.status?"#00e67666":"#2e2f45"}`}}>
              <div style={{width:20,height:20,borderRadius:"50%",background:"#fff",position:"absolute",top:2,left:api.status?25:2}}/>
            </div>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12,marginBottom:12}}>
          {[["Endpoint",api.endpoint,"#00bfa5"],["API Key",api.key,"#ffd600"],["طلبات اليوم",api.calls_today,"#00b8e6"],["زمن الاستجابة",api.latency,"#00e676"]].map(([k,v,c])=>(
            <div key={k} style={{background:"#10121c",borderRadius:8,padding:"8px 12px"}}>
              <div style={{color:"#5c6080",fontSize:10,marginBottom:3,fontWeight:700}}>{k}</div>
              <div style={{color:c,fontSize:12,fontFamily:"monospace",fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{display:"flex",gap:8}}>
          <button style={{background:"#00b8e61a",color:"#00b8e6",border:"1px solid #00b8e644",borderRadius:7,padding:"5px 12px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif",fontWeight:700}}>⚙️ تعديل الإعدادات</button>
          <button style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:7,padding:"5px 12px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>🔬 اختبار الاتصال</button>
          <button style={{background:"transparent",color:"#5c6080",border:"1px solid #1a1c2e",borderRadius:7,padding:"5px 12px",fontSize:11,cursor:"pointer",fontFamily:"'Cairo',sans-serif"}}>📊 سجل الطلبات</button>
        </div>
      </div>
    ))}
  </div>
);

// ============================================================
// COMPLETE RENDER MAP — يُضاف لـ renderPage() في Part1
// ============================================================
// استبدل PlaceholderPage في Part1 بهذه:
//
// live:            <LiveOperations setPage={setPage} />,
// providers:       <ProvidersPage />,
// patients:        <PatientsPage />,
// financial:       <FinancialControl />,
// analytics:       <AnalyticsPage />,
// "theme-builder": <ThemeBuilder />,
// cms:             <CMSPage />,
// "system-config": <SystemConfig />,
// permissions:     <PermissionsPage />,
// "custom-reports":<CustomReports />,
// workflow:        <WorkflowPage />,
// "ai-config":     <AIConfig />,

// ── SHARED COLORS (نسخ من Part1 للاستقلالية) ───────────────
const C = {
  bg:"#07080d", surface:"#0c0d14", s2:"#10121c",
  border:"#1a1c2e", text:"#e8eaf6", muted:"#5c6080", dim:"#2e3050",
  accent:"#00b8e6", green:"#00e676", red:"#ff1744",
  orange:"#ff6d00", purple:"#7c4dff", gold:"#ffd600",
  pink:"#f50057", teal:"#00bfa5", cyan:"#00e5ff",
};

// ── MINI UI HELPERS (مستقل عن Part1) ────────────────────────
const Bd = ({children,color=C.accent})=>(
  <span style={{background:color+"22",color,border:`1px solid ${color}44`,borderRadius:6,padding:"2px 9px",fontSize:11,fontWeight:700,fontFamily:"monospace",whiteSpace:"nowrap"}}>{children}</span>
);
const Tog = ({value,onChange})=>(
  <div onClick={()=>onChange(!value)} style={{width:46,height:25,borderRadius:13,background:value?C.green:"#1e1f2e",cursor:"pointer",position:"relative",border:`1px solid ${value?C.green+"66":"#2e2f45"}`,flexShrink:0,transition:"all .3s"}}>
    <div style={{width:19,height:19,borderRadius:"50%",background:"#fff",position:"absolute",top:2,left:value?24:2,transition:"all .3s"}}/>
  </div>
);
const Btn3 = ({children,onClick,v="primary",sm,icon,style:s={}})=>{
  const vs={primary:{background:C.accent+"1a",color:C.accent,border:`1px solid ${C.accent}44`},success:{background:C.green+"1a",color:C.green,border:`1px solid ${C.green}44`},danger:{background:C.red+"1a",color:C.red,border:`1px solid ${C.red}44`},warning:{background:C.orange+"1a",color:C.orange,border:`1px solid ${C.orange}44`},ghost:{background:"transparent",color:C.muted,border:`1px solid ${C.border}`},purple:{background:C.purple+"1a",color:C.purple,border:`1px solid ${C.purple}44`},gold:{background:C.gold+"1a",color:C.gold,border:`1px solid ${C.gold}44`},teal:{background:C.teal+"1a",color:C.teal,border:`1px solid ${C.teal}44`}};
  return <button onClick={onClick} style={{...(vs[v]||vs.primary),borderRadius:8,padding:sm?"4px 11px":"8px 16px",fontSize:sm?11:13,fontWeight:700,cursor:"pointer",fontFamily:"'Cairo',sans-serif",transition:"all .2s",display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap",...s}}>{icon&&<span>{icon}</span>}{children}</button>;
};
const Inp = ({placeholder,value,onChange,type="text",full})=>(
  <input type={type} placeholder={placeholder} value={value||""} onChange={e=>onChange(e.target.value)} style={{background:C.s2,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",width:full?"100%":"auto",boxSizing:"border-box"}} onFocus={e=>e.target.style.borderColor=C.accent} onBlur={e=>e.target.style.borderColor=C.border}/>
);
const Sel3 = ({options,value,onChange})=>(
  <select value={value} onChange={e=>onChange(e.target.value)} style={{background:C.s2,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",cursor:"pointer"}}>
    {options.map(o=><option key={o.v||o} value={o.v||o}>{o.l||o}</option>)}
  </select>
);
const Card3 = ({children,style:s={},accent,noPad})=>(
  <div style={{background:C.surface,border:`1px solid ${accent?accent+"33":C.border}`,borderRadius:14,padding:noPad?0:20,...(accent?{boxShadow:`0 0 28px ${accent}0e`}:{}),...s}}>{children}</div>
);
const SH = ({title,sub,actions=[]})=>(
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:26,flexWrap:"wrap",gap:12}}>
    <div><h2 style={{color:C.text,margin:0,fontSize:22,fontWeight:900}}>{title}</h2>{sub&&<p style={{color:C.muted,margin:"4px 0 0",fontSize:13}}>{sub}</p>}</div>
    <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{actions}</div>
  </div>
);
const Divider3 = ()=><div style={{height:1,background:C.border,margin:"16px 0"}}/>;
const FR = ({label,children,hint,req})=>(
  <div style={{marginBottom:16}}>
    <label style={{display:"block",color:C.muted,fontSize:11,fontWeight:700,marginBottom:6}}>{label}{req&&<span style={{color:C.red}}>*</span>}</label>
    {children}
    {hint&&<div style={{color:C.dim,fontSize:11,marginTop:4}}>{hint}</div>}
  </div>
);
const Drawer3 = ({open,onClose,title,children,width=480})=>(
  <div style={{position:"fixed",inset:0,zIndex:900,pointerEvents:open?"all":"none"}}>
    <div onClick={onClose} style={{position:"absolute",inset:0,background:open?"#000a":"transparent",transition:"background .3s",backdropFilter:open?"blur(4px)":undefined}}/>
    <div style={{position:"absolute",right:0,top:0,bottom:0,width,background:C.surface,borderLeft:`1px solid ${C.border}`,transform:open?"translateX(0)":"translateX(100%)",transition:"transform .35s cubic-bezier(.4,0,.2,1)",overflowY:"auto",padding:24}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
        <h3 style={{color:C.text,margin:0,fontSize:16,fontWeight:900}}>{title}</h3>
        <button onClick={onClose} style={{background:"none",border:"none",color:C.muted,cursor:"pointer",fontSize:24}}>✕</button>
      </div>
      {children}
    </div>
  </div>
);
const Modal3 = ({open,onClose,title,children,width=560})=>{
  if(!open)return null;
  return(
    <div onClick={e=>e.target===e.currentTarget&&onClose()} style={{position:"fixed",inset:0,background:"#000c",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)"}}>
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:18,width,maxWidth:"95vw",maxHeight:"90vh",overflowY:"auto",padding:28}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
          <h3 style={{color:C.text,margin:0,fontSize:17,fontWeight:900}}>{title}</h3>
          <button onClick={onClose} style={{background:"none",border:"none",color:C.muted,cursor:"pointer",fontSize:24}}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
};
const Tbl = ({cols,data,onRowAction,emptyMsg="لا توجد بيانات"})=>(
  <div style={{overflowX:"auto"}}>
    <table style={{width:"100%",borderCollapse:"collapse",fontSize:13,fontFamily:"'Cairo',sans-serif"}}>
      <thead><tr style={{borderBottom:`1px solid ${C.border}`}}>{cols.map(c=><th key={c.key} style={{padding:"11px 14px",textAlign:"right",color:C.muted,fontWeight:600,fontSize:12,whiteSpace:"nowrap"}}>{c.label}</th>)}{onRowAction&&<th style={{padding:"11px 14px",color:C.muted,fontSize:12}}>إجراءات</th>}</tr></thead>
      <tbody>
        {data.length===0&&<tr><td colSpan={cols.length+1} style={{textAlign:"center",padding:40,color:C.muted}}>{emptyMsg}</td></tr>}
        {data.map((row,i)=>(
          <tr key={row.id||i} onMouseEnter={e=>e.currentTarget.style.background="#ffffff03"} onMouseLeave={e=>e.currentTarget.style.background="transparent"} style={{borderBottom:`1px solid ${C.border}`,transition:"background .15s"}}>
            {cols.map(c=><td key={c.key} style={{padding:"11px 14px",color:C.text,whiteSpace:"nowrap"}}>{c.render?c.render(row):row[c.key]}</td>)}
            {onRowAction&&<td style={{padding:"11px 14px"}}><div style={{display:"flex",gap:5}}>{onRowAction(row)}</div></td>}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
const StatCard3 = ({label,value,change,color,icon,onClick})=>(
  <Card3 accent={color} style={{padding:18,cursor:onClick?"pointer":"default"}} onClick={onClick}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
      <div><div style={{color:C.muted,fontSize:12,marginBottom:6}}>{label}</div><div style={{color,fontSize:20,fontWeight:900,fontFamily:"monospace",letterSpacing:-1}}>{value}</div>{change&&<div style={{color:change==="!"||change==="urgent"?C.red:C.green,fontSize:11,marginTop:4,fontWeight:700}}>{change}</div>}</div>
      <span style={{fontSize:26,opacity:.85}}>{icon}</span>
    </div>
  </Card3>
);

// ============================================================
// ── 1. DOCTORS MANAGEMENT ───────────────────────────────────
// ============================================================
const DoctorsPage = () => {
  const [drawer,setDrawer]=useState(null);
  const [modal,setModal]=useState(false);
  const doctors=[
    {id:"D001",name:"د. سامي عبدالله الغامدي",specialty:"باطنية",degree:"استشاري",provider:"مستشفى الرحمة التخصصي",status:"active",rating:4.9,patients_today:8,services:["Clinic","Online","Home"],scfhs:"SCFHS-DR-001",available:true,commission:10},
    {id:"D002",name:"د. ريم فهد العمري",specialty:"جلدية",degree:"أخصائية أولى",provider:"عيادة مستقلة",status:"active",rating:4.7,patients_today:5,services:["Clinic","Online"],scfhs:"SCFHS-DR-002",available:true,commission:10},
    {id:"D003",name:"د. نورا أحمد الشهراني",specialty:"أطفال",degree:"أخصائية",provider:"مستشفى الرحمة التخصصي",status:"pending",rating:0,patients_today:0,services:["Clinic"],scfhs:"SCFHS-DR-003",available:false,commission:10},
    {id:"D004",name:"د. عبدالرحمن خالد المطيري",specialty:"قلب",degree:"استشاري",provider:"عيادة مستقلة",status:"active",rating:4.8,patients_today:6,services:["Clinic","Online"],scfhs:"SCFHS-DR-004",available:true,commission:10},
    {id:"D005",name:"د. فاطمة علي الزهراني",specialty:"نساء وولادة",degree:"استشارية",provider:"مستشفى الرحمة التخصصي",status:"suspended",rating:4.2,patients_today:0,services:["Clinic"],scfhs:"SCFHS-DR-005",available:false,commission:10},
  ];
  const sC={active:C.green,pending:C.orange,suspended:C.red};
  return (
    <div>
      <SH title="👨‍⚕️ إدارة الأطباء" sub={`${doctors.length} طبيب مسجل`} actions={[
        <Btn3 key="a" v="success" onClick={()=>setModal(true)} icon="＋">إضافة طبيب</Btn3>,
        <Btn3 key="p" v="warning" icon="⏳">بانتظار الموافقة ({doctors.filter(d=>d.status==="pending").length})</Btn3>,
        <Btn3 key="e" v="ghost" icon="📤">تصدير</Btn3>,
      ]}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:20}}>
        <StatCard3 label="أطباء نشطون" value={doctors.filter(d=>d.status==="active").length} color={C.green} icon="👨‍⚕️"/>
        <StatCard3 label="بانتظار الموافقة" value={doctors.filter(d=>d.status==="pending").length} color={C.orange} icon="⏳"/>
        <StatCard3 label="مرضى اليوم" value={doctors.reduce((a,d)=>a+d.patients_today,0)} color={C.accent} icon="👥"/>
        <StatCard3 label="أعلى تقييم" value="4.9 ⭐" color={C.gold} icon="🏆"/>
      </div>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"name",label:"الطبيب",render:r=><div><div style={{color:C.text,fontWeight:700}}>{r.name}</div><div style={{color:C.muted,fontSize:11}}>{r.scfhs}</div></div>},
          {key:"specialty",label:"التخصص",render:r=><Bd color={C.accent}>{r.specialty}</Bd>},
          {key:"degree",label:"الدرجة",render:r=><Bd color={C.gold}>{r.degree}</Bd>},
          {key:"provider",label:"المنشأة",render:r=><span style={{color:C.muted,fontSize:12}}>{r.provider}</span>},
          {key:"status",label:"الحالة",render:r=><Bd color={sC[r.status]}>{r.status==="active"?"نشط":r.status==="pending"?"انتظار":"موقوف"}</Bd>},
          {key:"available",label:"متاح",render:r=><Tog value={r.available} onChange={()=>{}}/>},
          {key:"rating",label:"التقييم",render:r=><span style={{color:C.gold}}>{r.rating>0?`⭐ ${r.rating}`:"—"}</span>},
          {key:"patients_today",label:"مرضى اليوم",render:r=><Bd color={C.teal}>{r.patients_today}</Bd>},
          {key:"services",label:"الخدمات",render:r=><div style={{display:"flex",gap:4}}>{r.services.map(s=><Bd key={s} color={C.purple}>{s}</Bd>)}</div>},
        ]} data={doctors} onRowAction={r=><>
          <Btn3 sm v="primary" onClick={()=>setDrawer(r)}>تعديل</Btn3>
          {r.status==="pending"&&<Btn3 sm v="success">موافقة</Btn3>}
          <Btn3 sm v={r.status==="active"?"danger":"success"}>{r.status==="active"?"تعليق":"تفعيل"}</Btn3>
        </>}/>
      </Card3>
      <Drawer3 open={!!drawer} onClose={()=>setDrawer(null)} title={`تعديل: ${drawer?.name}`}>
        {drawer&&<div>
          <div style={{background:C.s2,borderRadius:10,padding:14,marginBottom:18}}>
            {[["الاسم",drawer.name],["التخصص",drawer.specialty],["الدرجة",drawer.degree],["رقم SCFHS",drawer.scfhs],["المنشأة",drawer.provider]].map(([k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${C.border}`}}>
                <span style={{color:C.muted,fontSize:12}}>{k}</span>
                <span style={{color:C.text,fontSize:13,fontWeight:600}}>{v}</span>
              </div>
            ))}
          </div>
          <FR label="الخدمات المقدمة">
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {["Clinic","Online","Home"].map(s=>(
                <button key={s} style={{padding:"5px 12px",borderRadius:8,fontSize:12,cursor:"pointer",background:drawer.services.includes(s)?C.accent+"22":"transparent",color:drawer.services.includes(s)?C.accent:C.muted,border:`1px solid ${drawer.services.includes(s)?C.accent+"44":C.border}`,fontFamily:"'Cairo',sans-serif"}}>{s}</button>
              ))}
            </div>
          </FR>
          <FR label="نسبة العمولة %"><Inp type="number" value={drawer.commission} onChange={()=>{}}/></FR>
          <FR label="التوفر"><Tog value={drawer.available} onChange={()=>{}}/></FR>
          <Divider3/>
          <div style={{display:"flex",gap:8}}>
            <Btn3 v="success" style={{flex:1,justifyContent:"center"}}>💾 حفظ</Btn3>
            <Btn3 v="warning">📅 جدول المواعيد</Btn3>
            <Btn3 v="danger">تعليق</Btn3>
          </div>
        </div>}
      </Drawer3>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="إضافة طبيب جديد" width={580}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <FR label="الاسم الكامل" req><Inp placeholder="د. الاسم الكامل" value="" onChange={()=>{}} full/></FR>
          <FR label="رقم SCFHS" req><Inp placeholder="SCFHS-DR-XXXX" value="" onChange={()=>{}} full/></FR>
          <FR label="التخصص" req><Sel3 options={["طب الأسرة","باطنية","أطفال","جلدية","نساء وولادة","قلب","عظام","عيون","أنف وأذن","نفسية"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
          <FR label="الدرجة العلمية" req><Sel3 options={["طبيب ممارس عام","أخصائي","أخصائي أول","استشاري","أستاذ دكتور"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
          <FR label="المنشأة الأم"><Sel3 options={["مستقل","مستشفى الرحمة التخصصي","مختبر الدقة","مركز النبض"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
          <FR label="نسبة العمولة %"><Inp type="number" value="" onChange={()=>{}} full/></FR>
        </div>
        <FR label="الخدمات المقدمة">
          <div style={{display:"flex",gap:8}}>
            {["Clinic — كشف عيادة","Online — أونلاين","Home — منزلي"].map(s=>(
              <label key={s} style={{display:"flex",gap:6,alignItems:"center",cursor:"pointer"}}><input type="checkbox"/><span style={{color:C.text,fontSize:13}}>{s}</span></label>
            ))}
          </div>
        </FR>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="success" icon="✅">إضافة الطبيب</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 2. FAMILY CARDS ─────────────────────────────────────────
const FamilyCards = () => {
  const data=[
    {id:"FC001",owner:"أحمد الزهراني",members:[{name:"سارة الزهراني",relation:"زوجة",age:35},{name:"محمد الزهراني",relation:"ابن",age:12}],linked_at:"2024-02-01",status:"active",orders_family:31},
    {id:"FC002",owner:"فاطمة الدوسري",members:[{name:"والدة فاطمة",relation:"أم",age:65}],linked_at:"2024-03-15",status:"active",orders_family:18},
    {id:"FC003",owner:"خالد المطيري",members:[],linked_at:null,status:"inactive",orders_family:0},
  ];
  return (
    <div>
      <SH title="👨‍👩‍👧 كارت العائلة" sub="إدارة الحسابات العائلية المرتبطة" actions={[<Btn3 key="e" v="ghost" icon="📤">تصدير</Btn3>]}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:20}}>
        <StatCard3 label="عائلات مرتبطة" value={data.filter(d=>d.status==="active").length} color={C.accent} icon="👨‍👩‍👧"/>
        <StatCard3 label="إجمالي أفراد" value={data.reduce((a,d)=>a+d.members.length,0)} color={C.purple} icon="👥"/>
        <StatCard3 label="طلبات العائلة اليوم" value={data.reduce((a,d)=>a+d.orders_family,0)} color={C.green} icon="📦"/>
      </div>
      <Card3>
        {data.map(fc=>(
          <div key={fc.id} style={{padding:"16px 0",borderBottom:`1px solid ${C.border}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div>
                <div style={{color:C.text,fontWeight:700,fontSize:14}}>{fc.owner}</div>
                <div style={{color:C.muted,fontSize:12,marginTop:2}}>مرتبط منذ: {fc.linked_at||"—"} · طلبات العائلة: {fc.orders_family}</div>
              </div>
              <Bd color={fc.status==="active"?C.green:C.muted}>{fc.status==="active"?"نشط":"غير نشط"}</Bd>
            </div>
            {fc.members.length>0?(
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {fc.members.map((m,i)=>(
                  <div key={i} style={{background:C.s2,borderRadius:8,padding:"6px 12px",display:"flex",gap:8,alignItems:"center"}}>
                    <span style={{color:C.text,fontSize:12,fontWeight:600}}>{m.name}</span>
                    <Bd color={C.purple}>{m.relation}</Bd>
                    <span style={{color:C.muted,fontSize:11}}>{m.age} سنة</span>
                  </div>
                ))}
              </div>
            ):<div style={{color:C.muted,fontSize:12}}>لا يوجد أفراد مرتبطون</div>}
            <div style={{display:"flex",gap:6,marginTop:10}}>
              <Btn3 sm v="primary">إدارة الأفراد</Btn3>
              <Btn3 sm v="ghost">سجل الطلبات</Btn3>
              {fc.status==="active"&&<Btn3 sm v="danger">إلغاء الربط</Btn3>}
            </div>
          </div>
        ))}
      </Card3>
    </div>
  );
};

// ── 3. WALLET & TRANSACTIONS ────────────────────────────────
const WalletTx = () => {
  const [drawer,setDrawer]=useState(null);
  const txs=[
    {id:"TX001",user:"أحمد الزهراني",user_type:"patient",type:"payment",amount:320,method:"visa",order:"ORD-8821",date:"2025-05-28 10:24",status:"success"},
    {id:"TX002",user:"سارة العتيبي",user_type:"patient",type:"refund",amount:180,method:"wallet",order:"ORD-8800",date:"2025-05-28 09:15",status:"success"},
    {id:"TX003",user:"مستشفى الرحمة",user_type:"provider",type:"withdrawal",amount:12400,method:"bank_transfer",order:"—",date:"2025-05-28 08:00",status:"pending"},
    {id:"TX004",user:"فاطمة الدوسري",user_type:"patient",type:"topup",amount:500,method:"mada",order:"—",date:"2025-05-27 20:30",status:"success"},
    {id:"TX005",user:"خالد المطيري",user_type:"patient",type:"payment",amount:95,method:"visa",order:"ORD-8790",date:"2025-05-27 18:45",status:"failed"},
    {id:"TX006",user:"مختبر الدقة",user_type:"provider",type:"earning",amount:2840,method:"internal",order:"ORD-8821,8810",date:"2025-05-27 23:59",status:"success"},
  ];
  const typeC={payment:C.accent,refund:C.orange,withdrawal:C.purple,topup:C.green,earning:C.teal};
  const typeL={payment:"دفع",refund:"استرداد",withdrawal:"سحب",topup:"شحن محفظة",earning:"أرباح"};
  return (
    <div>
      <SH title="💳 المحافظ والمعاملات" sub="سجل تفصيلي لكل معاملة مالية" actions={[
        <Btn3 key="r" v="warning" icon="↩️">رد مبلغ جديد</Btn3>,
        <Btn3 key="e" v="ghost" icon="📤">تصدير</Btn3>,
      ]}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:20}}>
        <StatCard3 label="حجم معاملات اليوم" value="284,920 ر" color={C.green} icon="💰"/>
        <StatCard3 label="معاملات اليوم" value="1,284" color={C.accent} icon="🔄"/>
        <StatCard3 label="مستردة اليوم" value="18,240 ر" color={C.orange} icon="↩️"/>
        <StatCard3 label="معاملات فاشلة" value="4" color={C.red} icon="❌"/>
      </div>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"user",label:"المستخدم",render:r=><div><div style={{color:C.text,fontWeight:700}}>{r.user}</div><Bd color={r.user_type==="patient"?C.accent:C.purple}>{r.user_type==="patient"?"مريض":"مزود"}</Bd></div>},
          {key:"type",label:"النوع",render:r=><Bd color={typeC[r.type]}>{typeL[r.type]}</Bd>},
          {key:"amount",label:"المبلغ",render:r=><span style={{color:r.type==="refund"||r.type==="withdrawal"?C.orange:C.green,fontFamily:"monospace",fontWeight:700}}>{r.amount.toLocaleString()} ر</span>},
          {key:"method",label:"الطريقة",render:r=><Bd color={C.muted}>{r.method}</Bd>},
          {key:"order",label:"الطلب",render:r=><span style={{color:C.accent,fontFamily:"monospace",fontSize:11}}>{r.order}</span>},
          {key:"date",label:"التاريخ",render:r=><span style={{color:C.muted,fontSize:11}}>{r.date}</span>},
          {key:"status",label:"الحالة",render:r=><Bd color={r.status==="success"?C.green:r.status==="pending"?C.orange:C.red}>{r.status==="success"?"ناجح":r.status==="pending"?"جاري":"فاشل"}</Bd>},
        ]} data={txs} onRowAction={r=><>
          <Btn3 sm v="primary" onClick={()=>setDrawer(r)}>تفاصيل</Btn3>
          {r.status==="success"&&r.type==="payment"&&<Btn3 sm v="warning">رد</Btn3>}
        </>}/>
      </Card3>
      <Drawer3 open={!!drawer} onClose={()=>setDrawer(null)} title={`معاملة: ${drawer?.id}`}>
        {drawer&&<div>
          <div style={{background:C.s2,borderRadius:10,padding:14,marginBottom:18}}>
            {[["المستخدم",drawer.user],["النوع",typeL[drawer.type]],["المبلغ",`${drawer.amount.toLocaleString()} ريال`],["الطريقة",drawer.method],["الطلب",drawer.order],["التاريخ",drawer.date],["الحالة",drawer.status]].map(([k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${C.border}`}}>
                <span style={{color:C.muted,fontSize:12}}>{k}</span>
                <span style={{color:C.text,fontSize:13,fontWeight:600}}>{v}</span>
              </div>
            ))}
          </div>
          {drawer.type==="payment"&&drawer.status==="success"&&<>
            <FR label="مبلغ الاسترداد (ر)"><Inp type="number" value={drawer.amount} onChange={()=>{}} full/></FR>
            <FR label="سبب الرد"><Sel3 options={["اختر السبب","خطأ في الطلب","إلغاء المريض","شكوى موثقة","قرار إداري"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
            <Btn3 v="warning" style={{width:"100%",justifyContent:"center"}} icon="↩️">إصدار رد المبلغ</Btn3>
          </>}
        </div>}
      </Drawer3>
    </div>
  );
};

// ── 4. BLACKLIST ─────────────────────────────────────────────
const BlacklistPage = () => {
  const [modal,setModal]=useState(false);
  const data=[
    {id:"BL001",entity:"محمد القحطاني",type:"patient",reason:"إساءة متكررة للمزودين",date:"2025-05-10",by:"أحمد (Admin)",duration:"دائم",active:true},
    {id:"BL002",entity:"+966555000111",type:"phone",reason:"رقم مزيف مستخدم في احتيال",date:"2025-05-15",by:"منى (Ops)",duration:"دائم",active:true},
    {id:"BL003",entity:"صيدلية مشبوهة",type:"provider",reason:"مخالفة الشروط — بيع أدوية بدون وصفة",date:"2025-05-20",by:"أحمد (Admin)",duration:"6 أشهر",active:true},
    {id:"BL004",entity:"192.168.50.100",type:"ip",reason:"محاولات تسجيل دخول متكررة",date:"2025-05-22",by:"النظام",duration:"7 أيام",active:false},
  ];
  const typeC={patient:C.red,phone:C.orange,provider:C.purple,ip:C.gold};
  return (
    <div>
      <SH title="🚫 القائمة السوداء" sub={`${data.length} مدخلات`} actions={[
        <Btn3 key="a" v="danger" onClick={()=>setModal(true)} icon="＋">إضافة للقائمة</Btn3>,
        <Btn3 key="e" v="ghost" icon="📤">تصدير</Btn3>,
      ]}/>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"entity",label:"الكيان",render:r=><span style={{color:C.text,fontWeight:700}}>{r.entity}</span>},
          {key:"type",label:"النوع",render:r=><Bd color={typeC[r.type]}>{r.type==="patient"?"مريض":r.type==="phone"?"رقم هاتف":r.type==="provider"?"مزود":"عنوان IP"}</Bd>},
          {key:"reason",label:"السبب",render:r=><span style={{color:C.muted,fontSize:12}}>{r.reason}</span>},
          {key:"duration",label:"المدة",render:r=><Bd color={r.duration==="دائم"?C.red:C.orange}>{r.duration}</Bd>},
          {key:"date",label:"تاريخ الحظر"},
          {key:"by",label:"بواسطة",render:r=><span style={{color:C.muted,fontSize:12}}>{r.by}</span>},
          {key:"active",label:"الحالة",render:r=><Bd color={r.active?C.red:C.muted}>{r.active?"محظور 🚫":"منتهي"}</Bd>},
        ]} data={data} onRowAction={r=><>
          {r.active&&<Btn3 sm v="success">رفع الحظر</Btn3>}
          <Btn3 sm v="ghost">السجل</Btn3>
        </>}/>
      </Card3>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="إضافة للقائمة السوداء" width={460}>
        <FR label="الكيان (اسم / رقم هاتف / IP)" req><Inp placeholder="الاسم أو الرقم أو العنوان" value="" onChange={()=>{}} full/></FR>
        <FR label="النوع" req><Sel3 options={["مريض","رقم هاتف","مزود","عنوان IP"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <FR label="سبب الحظر" req>
          <textarea placeholder="اكتب سبب الحظر بوضوح..." rows={3} style={{width:"100%",background:C.s2,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",resize:"none",boxSizing:"border-box"}}/>
        </FR>
        <FR label="مدة الحظر" req><Sel3 options={["دائم","30 يوم","7 أيام","24 ساعة"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="danger" icon="🚫">إضافة للقائمة</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 5. FRAUD DETECTION ──────────────────────────────────────
const FraudDetection = () => {
  const alerts=[
    {id:"FA001",user:"خالد المطيري",user_type:"patient",type:"velocity",detail:"8 طلبات في 20 دقيقة من نفس الجهاز",risk:"high",status:"open",detected:"10:15"},
    {id:"FA002",user:"محمد القحطاني",user_type:"patient",type:"multi_account",detail:"3 حسابات مرتبطة برقم هاتف واحد",risk:"critical",status:"blocked",detected:"09:30"},
    {id:"FA003",user:"مجهول",user_type:"unknown",type:"card_fraud",detail:"بطاقة فيزا مرفوضة 5 مرات متتالية",risk:"medium",status:"watching",detected:"08:45"},
    {id:"FA004",user:"د. سامي الغامدي",user_type:"provider",type:"fake_prescription",detail:"وصفة طبية مكررة بتواريخ مختلفة",risk:"high",status:"open",detected:"07:20"},
  ];
  const riskC={critical:C.red,high:C.orange,medium:C.gold,low:C.muted};
  const statusC={open:C.red,blocked:C.purple,watching:C.orange,resolved:C.green};
  return (
    <div>
      <SH title="🕵️ كشف الاحتيال" sub="مراقبة النشاط المشبوه في الوقت الفعلي" actions={[
        <Btn3 key="r" v="primary" icon="🔄">تحديث</Btn3>,
        <Btn3 key="s" v="ghost" icon="⚙️">إعدادات الكشف</Btn3>,
      ]}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:20}}>
        <StatCard3 label="تنبيهات نشطة" value={alerts.filter(a=>a.status==="open").length} color={C.red} icon="🚨"/>
        <StatCard3 label="تحت المراقبة" value={alerts.filter(a=>a.status==="watching").length} color={C.orange} icon="👁️"/>
        <StatCard3 label="تم الحجب" value={alerts.filter(a=>a.status==="blocked").length} color={C.purple} icon="🚫"/>
        <StatCard3 label="نسبة الاحتيال" value="0.3%" color={C.gold} icon="📊"/>
      </div>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"user",label:"المستخدم",render:r=><div><div style={{color:C.text,fontWeight:700}}>{r.user}</div><Bd color={C.muted}>{r.user_type}</Bd></div>},
          {key:"type",label:"نوع التنبيه",render:r=><Bd color={C.orange}>{r.type}</Bd>},
          {key:"detail",label:"التفاصيل",render:r=><span style={{color:C.muted,fontSize:12,maxWidth:260,display:"block",overflow:"hidden",textOverflow:"ellipsis"}}>{r.detail}</span>},
          {key:"risk",label:"مستوى الخطر",render:r=><Bd color={riskC[r.risk]}>{r.risk}</Bd>},
          {key:"status",label:"الحالة",render:r=><Bd color={statusC[r.status]}>{r.status}</Bd>},
          {key:"detected",label:"اكتُشف"},
        ]} data={alerts} onRowAction={r=><>
          <Btn3 sm v="danger">حجب فوري</Btn3>
          <Btn3 sm v="warning">مراقبة</Btn3>
          <Btn3 sm v="success">تجاهل</Btn3>
        </>}/>
      </Card3>
    </div>
  );
};

// ── 6. ORDERS MANAGEMENT ────────────────────────────────────
const OrdersPage = () => {
  const [drawer,setDrawer]=useState(null);
  const [sel,setSel]=useState([]);
  const orders=[
    {id:"ORD-8821",patient:"أحمد الزهراني",provider:"مختبر الدقة",type:"Lab",subtype:"سحب منزلي",status:"in_progress",amount:320,time:"10:24",assigned:"فني سامي",priority:"normal",broadcast_radius:4},
    {id:"ORD-8820",patient:"سارة العتيبي",provider:null,type:"Doctor",subtype:"كشف منزلي",status:"broadcasting",amount:180,time:"10:18",assigned:null,priority:"urgent",broadcast_radius:4},
    {id:"ORD-8819",patient:"فاطمة الدوسري",provider:"صيدلية النهدي",type:"Pharmacy",subtype:"توصيل أدوية",status:"pending_payment",amount:95,time:"10:05",assigned:"مندوب خالد",priority:"normal",broadcast_radius:4},
    {id:"ORD-8818",patient:"خالد المطيري",provider:"مركز النبض",type:"Nursing",subtype:"غيار جرح",status:"completed",amount:450,time:"09:45",assigned:"ممرضة نورا",priority:"normal",broadcast_radius:4},
    {id:"ORD-8817",patient:"أحمد الزهراني",provider:null,type:"Pharmacy",subtype:"روشتة OCR",status:"pending_approval",amount:0,time:"09:30",assigned:null,priority:"normal",broadcast_radius:6},
  ];
  const sC={in_progress:C.accent,broadcasting:C.teal,pending_payment:C.gold,completed:C.green,pending_approval:C.purple,pending:C.orange,cancelled:C.red};
  const sL={in_progress:"جاري",broadcasting:"📡 برودكاست",pending_payment:"انتظار دفع",completed:"مكتمل ✅",pending_approval:"موافقة",pending:"انتظار",cancelled:"ملغي"};
  return (
    <div>
      <SH title="📦 التحكم في الطلبات" sub={`${orders.length} طلب — تدخل كامل`} actions={[
        <Btn3 key="a" v="success" icon="＋">طلب جديد</Btn3>,
        sel.length>0&&<Btn3 key="b" v="warning">{sel.length} محدد</Btn3>,
        <Btn3 key="e" v="ghost" icon="📤">تصدير</Btn3>,
      ]}/>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"الطلب",render:r=><span style={{color:C.accent,fontFamily:"monospace"}}>{r.id}</span>},
          {key:"patient",label:"المريض"},{key:"provider",label:"المزود",render:r=><span style={{color:r.provider?C.text:C.muted}}>{r.provider||"—"}</span>},
          {key:"type",label:"النوع",render:r=><Bd color={C.purple}>{r.type}</Bd>},
          {key:"subtype",label:"النوع الفرعي",render:r=><span style={{color:C.muted,fontSize:12}}>{r.subtype}</span>},
          {key:"status",label:"الحالة",render:r=><Bd color={sC[r.status]||C.muted}>{sL[r.status]||r.status}</Bd>},
          {key:"amount",label:"المبلغ",render:r=><span style={{color:r.amount>0?C.green:C.muted,fontFamily:"monospace"}}>{r.amount>0?`${r.amount} ر`:"—"}</span>},
          {key:"assigned",label:"المسند",render:r=><span style={{color:r.assigned?C.purple:C.muted,fontSize:12}}>{r.assigned||"—"}</span>},
          {key:"priority",label:"الأولوية",render:r=><Bd color={r.priority==="urgent"?C.red:C.muted}>{r.priority==="urgent"?"🚨 عاجل":"عادي"}</Bd>},
        ]} data={orders} onRowAction={r=><Btn3 sm v="primary" onClick={()=>setDrawer(r)}>تحكم</Btn3>}/>
      </Card3>
      <Drawer3 open={!!drawer} onClose={()=>setDrawer(null)} title={`تحكم: ${drawer?.id}`}>
        {drawer&&<div>
          <div style={{background:C.s2,borderRadius:10,padding:14,marginBottom:18}}>
            {[["المريض",drawer.patient],["المزود",drawer.provider||"—"],["النوع",`${drawer.type} — ${drawer.subtype}`],["المبلغ",`${drawer.amount} ر`],["نطاق البرودكاست",`${drawer.broadcast_radius} كم`]].map(([k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${C.border}`}}>
                <span style={{color:C.muted,fontSize:12}}>{k}</span><span style={{color:C.text,fontSize:13,fontWeight:600}}>{v}</span>
              </div>
            ))}
          </div>
          <FR label="إسناد إلى مزود"><Sel3 options={["اختر مزوداً","مستشفى الرحمة","مختبر الدقة","صيدلية النهدي","مركز النبض"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
          <FR label="تعديل السعر (ر)"><Inp type="number" value={drawer.amount} onChange={()=>{}} full/></FR>
          <FR label="سبب التدخل اليدوي">
            <textarea rows={2} placeholder="سبب التدخل..." style={{width:"100%",background:C.s2,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",resize:"none",boxSizing:"border-box"}}/>
          </FR>
          <Divider3/>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <Btn3 v="primary" icon="📍">إسناد قسري</Btn3>
            <Btn3 v="warning" icon="🔄">إعادة تعيين</Btn3>
            <Btn3 v="purple" icon="✏️">تعديل العناصر</Btn3>
            <Btn3 v="danger" icon="❌">إلغاء الطلب</Btn3>
          </div>
        </div>}
      </Drawer3>
    </div>
  );
};

// ── 7. APPOINTMENTS ──────────────────────────────────────────
const AppointmentsPage = () => {
  const [drawer,setDrawer]=useState(null);
  const apts=[
    {id:"APT-001",patient:"فاطمة الدوسري",doctor:"د. ريم العمري",specialty:"باطنية",date:"2025-05-28",time:"11:00",status:"confirmed",type:"clinic",amount:180},
    {id:"APT-002",patient:"أحمد الزهراني",doctor:"د. سامي الغامدي",specialty:"طب أسرة",date:"2025-05-28",time:"14:30",status:"pending",type:"home_care",amount:280},
    {id:"APT-003",patient:"سارة العتيبي",doctor:"د. نورا الشهراني",specialty:"جلدية",date:"2025-05-29",time:"10:00",status:"cancelled",type:"clinic",amount:0},
    {id:"APT-004",patient:"خالد المطيري",doctor:"د. عبدالرحمن المطيري",specialty:"قلب",date:"2025-05-29",time:"09:00",status:"confirmed",type:"online",amount:120},
  ];
  const sC={confirmed:C.green,pending:C.orange,cancelled:C.red,completed:C.teal};
  const tL={clinic:"عيادة 🏥",home_care:"منزلي 🏠",online:"أونلاين 🎥"};
  return (
    <div>
      <SH title="📅 التحكم في المواعيد" sub={`${apts.length} مواعيد`} actions={[
        <Btn3 key="a" v="success" icon="＋">موعد جديد</Btn3>,
        <Btn3 key="c" v="ghost" icon="📆">تقويم</Btn3>,
      ]}/>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"رقم الموعد",render:r=><span style={{color:C.accent,fontFamily:"monospace"}}>{r.id}</span>},
          {key:"patient",label:"المريض"},{key:"doctor",label:"الطبيب",render:r=><span style={{color:C.purple}}>{r.doctor}</span>},
          {key:"specialty",label:"التخصص"},{key:"date",label:"التاريخ",render:r=><Bd color={C.accent}>{r.date}</Bd>},
          {key:"time",label:"الوقت",render:r=><span style={{fontFamily:"monospace"}}>{r.time}</span>},
          {key:"type",label:"النوع",render:r=><Bd color={C.orange}>{tL[r.type]}</Bd>},
          {key:"status",label:"الحالة",render:r=><Bd color={sC[r.status]}>{r.status}</Bd>},
          {key:"amount",label:"المبلغ",render:r=><span style={{color:r.amount>0?C.green:C.muted,fontFamily:"monospace"}}>{r.amount>0?`${r.amount} ر`:"—"}</span>},
        ]} data={apts} onRowAction={r=><Btn3 sm v="primary" onClick={()=>setDrawer(r)}>تحكم</Btn3>}/>
      </Card3>
      <Drawer3 open={!!drawer} onClose={()=>setDrawer(null)} title={`موعد: ${drawer?.id}`}>
        {drawer&&<div>
          <div style={{background:C.s2,borderRadius:10,padding:14,marginBottom:18}}>
            {[["المريض",drawer.patient],["الطبيب",drawer.doctor],["التخصص",drawer.specialty],["التاريخ",drawer.date],["الوقت",drawer.time],["النوع",tL[drawer.type]]].map(([k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${C.border}`}}>
                <span style={{color:C.muted,fontSize:12}}>{k}</span><span style={{color:C.text,fontSize:13,fontWeight:600}}>{v}</span>
              </div>
            ))}
          </div>
          <FR label="تاريخ جديد"><Inp type="date" value={drawer.date} onChange={()=>{}} full/></FR>
          <FR label="وقت جديد"><Inp type="time" value={drawer.time} onChange={()=>{}}/></FR>
          <FR label="تغيير الطبيب"><Inp placeholder="ابحث عن طبيب..." value="" onChange={()=>{}} full/></FR>
          <FR label="سبب التعديل">
            <textarea rows={2} placeholder="سبب التعديل..." style={{width:"100%",background:C.s2,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",resize:"none",boxSizing:"border-box"}}/>
          </FR>
          <Divider3/>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <Btn3 v="primary" icon="📅">إعادة جدولة</Btn3>
            <Btn3 v="warning" icon="🔓">فتح التوفر</Btn3>
            <Btn3 v="success" icon="✅">إغلاق الموعد</Btn3>
            <Btn3 v="danger" icon="❌">إلغاء</Btn3>
          </div>
        </div>}
      </Drawer3>
    </div>
  );
};

// ── 8. WAITLIST ──────────────────────────────────────────────
const WaitlistPage = () => {
  const data=[
    {id:"WL001",patient:"أحمد الزهراني",specialty:"أطفال",provider:"مستشفى الرحمة",position:1,since:"08:00",notified:false,wait:"35 د"},
    {id:"WL002",patient:"سارة العتيبي",specialty:"جلدية",provider:"عيادة الشفاء",position:2,since:"09:15",notified:false,wait:"22 د"},
    {id:"WL003",patient:"فاطمة الدوسري",specialty:"باطنية",provider:"مستشفى الرحمة",position:3,since:"09:45",notified:true,wait:"8 د"},
  ];
  return (
    <div>
      <SH title="⏳ قائمة الانتظار" sub={`${data.length} مرضى ينتظرون`} actions={[
        <Btn3 key="n" v="primary" icon="📢">إشعار الكل</Btn3>,
        <Btn3 key="r" v="ghost" icon="🔄">تحديث</Btn3>,
      ]}/>
      <Card3>
        <Tbl cols={[
          {key:"position",label:"الترتيب",render:r=><span style={{color:C.accent,fontWeight:900,fontFamily:"monospace",fontSize:18}}>#{r.position}</span>},
          {key:"patient",label:"المريض"},{key:"specialty",label:"التخصص",render:r=><Bd color={C.purple}>{r.specialty}</Bd>},
          {key:"provider",label:"المزود"},{key:"since",label:"منذ",render:r=><Bd color={C.orange}>{r.since}</Bd>},
          {key:"wait",label:"وقت الانتظار",render:r=><Bd color={C.red}>{r.wait}</Bd>},
          {key:"notified",label:"تم الإشعار",render:r=><Tog value={r.notified} onChange={()=>{}}/>},
        ]} data={data} onRowAction={()=><>
          <Btn3 sm v="success">تحديد موعد</Btn3>
          <Btn3 sm v="primary">إشعار</Btn3>
          <Btn3 sm v="danger">إزالة</Btn3>
        </>}/>
      </Card3>
    </div>
  );
};

// ── 9. REFERRALS ─────────────────────────────────────────────
const ReferralsPage = () => {
  const [modal,setModal]=useState(false);
  const data=[
    {id:"REF001",from:"مستشفى الرحمة",to:"مختبر الدقة",patient:"أحمد الزهراني",reason:"تحاليل متخصصة",date:"2025-05-28",status:"completed"},
    {id:"REF002",from:"عيادة الشفاء",to:"مركز الأشعة الحديث",patient:"سارة العتيبي",reason:"أشعة مقطعية",date:"2025-05-27",status:"pending"},
  ];
  return (
    <div>
      <SH title="🔄 التحويلات الطبية" sub={`${data.length} تحويلات`} actions={[<Btn3 key="a" v="success" onClick={()=>setModal(true)} icon="＋">إنشاء تحويل</Btn3>]}/>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"patient",label:"المريض"},{key:"from",label:"من",render:r=><Bd color={C.accent}>{r.from}</Bd>},
          {key:"to",label:"إلى",render:r=><Bd color={C.purple}>{r.to}</Bd>},
          {key:"reason",label:"السبب"},{key:"date",label:"التاريخ"},
          {key:"status",label:"الحالة",render:r=><Bd color={r.status==="completed"?C.green:C.orange}>{r.status==="completed"?"مكتمل":"انتظار"}</Bd>},
        ]} data={data} onRowAction={()=><><Btn3 sm v="primary">تفاصيل</Btn3><Btn3 sm v="danger">إلغاء</Btn3></>}/>
      </Card3>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="إنشاء تحويل طبي" width={500}>
        <FR label="المريض" req><Inp placeholder="ابحث بالاسم أو ID" value="" onChange={()=>{}} full/></FR>
        <FR label="من مزود" req><Sel3 options={["اختر","مستشفى الرحمة","عيادة الشفاء","مختبر الدقة"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <FR label="إلى مزود" req><Sel3 options={["اختر","مختبر الدقة","مركز الأشعة","مركز النبض"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <FR label="سبب التحويل" req><Inp placeholder="مثال: تحاليل متخصصة" value="" onChange={()=>{}} full/></FR>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="success" icon="🔄">إنشاء التحويل</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 10. CHAT CONTROL ─────────────────────────────────────────
const ChatControl = () => {
  const [sel,setSel]=useState(null);
  const [msg,setMsg]=useState("");
  const chats=[
    {id:"C001",patient:"أحمد الزهراني",provider:"مستشفى الرحمة",status:"dispute",msgs:12,last:"لم أتلقَّ الخدمة المدفوعة!"},
    {id:"C002",patient:"سارة العتيبي",provider:"عيادة الشفاء",status:"active",msgs:5,last:"متى سيصل الطبيب؟"},
    {id:"C003",patient:"فاطمة الدوسري",provider:"مختبر الدقة",status:"active",msgs:3,last:"شكراً على الخدمة"},
  ];
  return (
    <div>
      <SH title="💬 مراقبة المحادثات" sub="تدخل في النزاعات وإرسال رسائل النظام"/>
      <div style={{display:"grid",gridTemplateColumns:"280px 1fr",gap:16}}>
        <Card3 noPad>
          {chats.map(c=>(
            <div key={c.id} onClick={()=>setSel(c)} style={{padding:14,borderBottom:`1px solid ${C.border}`,cursor:"pointer",background:sel?.id===c.id?`${C.accent}08`:"transparent",borderRight:sel?.id===c.id?`3px solid ${C.accent}`:"3px solid transparent"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{color:C.text,fontSize:13,fontWeight:700}}>{c.patient}</span>
                <Bd color={c.status==="dispute"?C.red:C.green}>{c.status==="dispute"?"نزاع ⚠️":"نشط"}</Bd>
              </div>
              <div style={{color:C.muted,fontSize:11,marginBottom:4}}>{c.provider}</div>
              <div style={{color:C.muted,fontSize:11,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.last}</div>
            </div>
          ))}
        </Card3>
        <Card3>
          {sel?(
            <>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                <h3 style={{color:C.text,margin:0,fontSize:15,fontWeight:700}}>{sel.patient} ↔ {sel.provider}</h3>
                <Bd color={sel.status==="dispute"?C.red:C.green}>{sel.status==="dispute"?"⚠️ نزاع":"✅ عادي"}</Bd>
              </div>
              <div style={{background:C.s2,borderRadius:10,minHeight:220,marginBottom:14,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <span style={{color:C.muted,fontSize:13}}>💬 سجل المحادثة — {sel.msgs} رسالة</span>
              </div>
              <div style={{display:"flex",gap:8,marginBottom:10}}>
                <input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="رسالة من النظام للطرفين..." style={{flex:1,background:C.s2,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none"}}/>
                <Btn3 v="primary">إرسال</Btn3>
              </div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                <Btn3 sm v="danger">🔒 قفل المحادثة</Btn3>
                <Btn3 sm v="warning">⚖️ حل النزاع</Btn3>
                <Btn3 sm v="purple">👨‍⚕️ إشعار الطرفين</Btn3>
                <Btn3 sm v="ghost">📋 تصدير السجل</Btn3>
              </div>
            </>
          ):<div style={{display:"flex",alignItems:"center",justifyContent:"center",height:300,color:C.muted}}>اختر محادثة من القائمة</div>}
        </Card3>
      </div>
    </div>
  );
};

// ── 11. PHARMACY ORDERS ──────────────────────────────────────
const PharmacyOrders = () => {
  const [drawer,setDrawer]=useState(null);
  const orders=[
    {id:"PH001",patient:"أحمد الزهراني",pharmacy:"صيدلية النهدي",items:[{name:"بنادول اكسترا",qty:2,price:15,found:true,rx:false},{name:"أموكسيسيلين 500mg",qty:1,price:45,found:true,rx:true},{name:"كريم إيفاكلار",qty:1,price:0,found:false,rx:false}],total:60,status:"pending_approval",input_type:"ocr",time:"09:30"},
    {id:"PH002",patient:"فاطمة الدوسري",pharmacy:"صيدلية الحياة",items:[{name:"باراسيتامول",qty:3,price:12,found:true,rx:false}],total:36,status:"in_progress",input_type:"search",time:"10:15"},
    {id:"PH003",patient:"سارة العتيبي",pharmacy:"صيدلية النهدي",items:[{name:"فنتولين بخاخ",qty:1,price:38,found:false,rx:true,shortage:true}],total:0,status:"shortage_alert",input_type:"search",time:"10:22"},
  ];
  return (
    <div>
      <SH title="💊 طلبات الصيدلية" sub="مراجعة وتعديل وموافقة البدائل" actions={[<Btn3 key="r" v="primary" icon="🔄">تحديث</Btn3>]}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:20}}>
        <StatCard3 label="بانتظار الموافقة" value={orders.filter(o=>o.status==="pending_approval").length} color={C.orange} icon="⏳"/>
        <StatCard3 label="تنبيه نقص دواء" value={orders.filter(o=>o.status==="shortage_alert").length} color={C.red} icon="⚠️"/>
        <StatCard3 label="جارية" value={orders.filter(o=>o.status==="in_progress").length} color={C.accent} icon="🔄"/>
        <StatCard3 label="طلبات OCR اليوم" value="89" color={C.purple} icon="📷"/>
      </div>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"الطلب",render:r=><span style={{color:C.accent,fontFamily:"monospace"}}>{r.id}</span>},
          {key:"patient",label:"المريض"},{key:"pharmacy",label:"الصيدلية"},
          {key:"items",label:"الأصناف",render:r=><Bd color={C.purple}>{r.items.length} صنف</Bd>},
          {key:"total",label:"الإجمالي",render:r=><span style={{color:r.total>0?C.green:C.muted,fontFamily:"monospace"}}>{r.total>0?`${r.total} ر`:"—"}</span>},
          {key:"input_type",label:"طريقة الإدخال",render:r=><Bd color={C.gold}>{r.input_type==="ocr"?"📷 OCR":r.input_type==="search"?"🔍 بحث":"✏️ يدوي"}</Bd>},
          {key:"status",label:"الحالة",render:r=><Bd color={r.status==="pending_approval"?C.orange:r.status==="shortage_alert"?C.red:r.status==="in_progress"?C.accent:C.green}>{r.status==="pending_approval"?"انتظار موافقة":r.status==="shortage_alert"?"⚠️ نقص دواء":r.status==="in_progress"?"جاري":"مكتمل"}</Bd>},
          {key:"time",label:"الوقت"},
        ]} data={orders} onRowAction={r=><>
          <Btn3 sm v="primary" onClick={()=>setDrawer(r)}>مراجعة السلة</Btn3>
          {r.status==="shortage_alert"&&<Btn3 sm v="warning">اقتراح بديل</Btn3>}
        </>}/>
      </Card3>
      <Drawer3 open={!!drawer} onClose={()=>setDrawer(null)} title={`سلة الطلب: ${drawer?.id}`} width={500}>
        {drawer&&<div>
          <div style={{background:C.s2,borderRadius:10,padding:14,marginBottom:18}}>
            {[["المريض",drawer.patient],["الصيدلية",drawer.pharmacy],["الوقت",drawer.time]].map(([k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.border}`}}>
                <span style={{color:C.muted,fontSize:12}}>{k}</span><span style={{color:C.text,fontSize:13,fontWeight:600}}>{v}</span>
              </div>
            ))}
          </div>
          <h4 style={{color:C.muted,fontSize:12,marginBottom:10}}>الأصناف:</h4>
          {drawer.items.map((item,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 12px",background:C.s2,borderRadius:8,marginBottom:8}}>
              <div>
                <div style={{color:C.text,fontSize:13,fontWeight:600}}>{item.name}</div>
                <div style={{display:"flex",gap:4,marginTop:3}}>
                  {item.rx&&<Bd color={C.red}>🔒 RX</Bd>}
                  {item.shortage&&<Bd color={C.red}>⚠️ ناقص بالسوق</Bd>}
                  <Bd color={item.found?C.green:C.red}>{item.found?"موجود ✅":"غير موجود ❌"}</Bd>
                </div>
              </div>
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                <span style={{color:C.green,fontFamily:"monospace",fontSize:12}}>{item.price>0?`${item.price} ر`:"—"}</span>
                <input type="number" defaultValue={item.qty} style={{width:55,background:C.bg,border:`1px solid ${C.border}`,color:C.text,borderRadius:6,padding:"3px 8px",fontSize:12,fontFamily:"monospace",textAlign:"center",outline:"none"}}/>
              </div>
            </div>
          ))}
          <Divider3/>
          <div style={{display:"flex",gap:8}}>
            <Btn3 v="success" style={{flex:1,justifyContent:"center"}} icon="✅">تأكيد وإرسال للدفع</Btn3>
            <Btn3 v="warning" icon="🔄">تعديل السلة</Btn3>
          </div>
        </div>}
      </Drawer3>
    </div>
  );
};

// ── 12. LAB RESULTS MONITOR ──────────────────────────────────
const LabResultsMonitor = () => {
  const results=[
    {id:"LR001",patient:"أحمد الزهراني",lab:"مختبر الدقة",tests:["CBC","Lipid Profile"],status:"uploaded",uploaded_at:"2025-05-28 10:15",notified:true,doctor_forwarded:false},
    {id:"LR002",patient:"فاطمة الدوسري",lab:"مختبر الدقة",tests:["HbA1c"],status:"processing",uploaded_at:null,notified:false,doctor_forwarded:false},
    {id:"LR003",patient:"سارة العتيبي",lab:"مختبر الرياض",tests:["Vitamin D","TSH"],status:"uploaded",uploaded_at:"2025-05-28 09:30",notified:true,doctor_forwarded:true},
  ];
  return (
    <div>
      <SH title="🔬 مراقبة نتائج التحاليل" sub="تتبع رفع النتائج وإرسالها للمرضى والأطباء" actions={[<Btn3 key="r" v="primary" icon="🔄">تحديث</Btn3>]}/>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"patient",label:"المريض"},{key:"lab",label:"المختبر"},
          {key:"tests",label:"التحاليل",render:r=><div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{r.tests.map(t=><Bd key={t} color={C.accent}>{t}</Bd>)}</div>},
          {key:"status",label:"الحالة",render:r=><Bd color={r.status==="uploaded"?C.green:C.orange}>{r.status==="uploaded"?"مرفوع ✅":"قيد المعالجة"}</Bd>},
          {key:"uploaded_at",label:"وقت الرفع",render:r=><span style={{color:C.muted,fontSize:11}}>{r.uploaded_at||"—"}</span>},
          {key:"notified",label:"أُشعر المريض",render:r=><Bd color={r.notified?C.green:C.red}>{r.notified?"نعم ✅":"لا ❌"}</Bd>},
          {key:"doctor_forwarded",label:"أُرسل للطبيب",render:r=><Bd color={r.doctor_forwarded?C.green:C.muted}>{r.doctor_forwarded?"نعم ✅":"لا"}</Bd>},
        ]} data={results} onRowAction={r=><>
          {!r.notified&&r.status==="uploaded"&&<Btn3 sm v="success">إشعار المريض</Btn3>}
          {!r.doctor_forwarded&&r.status==="uploaded"&&<Btn3 sm v="primary">إرسال للطبيب</Btn3>}
          <Btn3 sm v="ghost">عرض النتيجة</Btn3>
        </>}/>
      </Card3>
    </div>
  );
};

// ── 13. COMPLAINTS & DISPUTES ────────────────────────────────
const ComplaintsPage = () => {
  const [drawer,setDrawer]=useState(null);
  const data=[
    {id:"CMP001",patient:"أحمد الزهراني",provider:"مستشفى الرحمة",subject:"تأخر في الاستجابة — 45 دقيقة",status:"open",priority:"high",date:"2025-05-27",type:"service_quality"},
    {id:"CMP002",patient:"سارة العتيبي",provider:"عيادة الشفاء",subject:"خطأ في الفاتورة — مبلغ مضاعف",status:"resolved",priority:"medium",date:"2025-05-25",type:"billing"},
    {id:"CMP003",patient:"فاطمة الدوسري",provider:"صيدلية الأمل",subject:"دواء خاطئ في الطلب",status:"open",priority:"urgent",date:"2025-05-28",type:"wrong_item"},
  ];
  const pC={urgent:C.red,high:C.orange,medium:C.gold,low:C.muted};
  return (
    <div>
      <SH title="⚖️ الشكاوى والنزاعات" sub={`${data.filter(c=>c.status==="open").length} مفتوحة`} actions={[
        <Btn3 key="a" v="success" icon="＋">شكوى جديدة</Btn3>,
        <Btn3 key="e" v="ghost" icon="📤">تصدير</Btn3>,
      ]}/>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"patient",label:"المريض"},{key:"provider",label:"المزود"},
          {key:"subject",label:"الموضوع",render:r=><span style={{color:C.text,fontSize:12}}>{r.subject}</span>},
          {key:"type",label:"النوع",render:r=><Bd color={C.accent}>{r.type}</Bd>},
          {key:"priority",label:"الأولوية",render:r=><Bd color={pC[r.priority]}>{r.priority}</Bd>},
          {key:"status",label:"الحالة",render:r=><Bd color={r.status==="open"?C.red:C.green}>{r.status==="open"?"مفتوح":"محلول ✅"}</Bd>},
          {key:"date",label:"التاريخ"},
        ]} data={data} onRowAction={r=><>
          <Btn3 sm v="primary" onClick={()=>setDrawer(r)}>معالجة</Btn3>
          {r.status==="open"&&<Btn3 sm v="success">حل</Btn3>}
        </>}/>
      </Card3>
      <Drawer3 open={!!drawer} onClose={()=>setDrawer(null)} title={`شكوى: ${drawer?.id}`}>
        {drawer&&<div>
          <div style={{background:C.s2,borderRadius:10,padding:14,marginBottom:18}}>
            {[["المريض",drawer.patient],["المزود",drawer.provider],["الموضوع",drawer.subject],["التاريخ",drawer.date],["النوع",drawer.type]].map(([k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${C.border}`}}>
                <span style={{color:C.muted,fontSize:12}}>{k}</span><span style={{color:C.text,fontSize:13,fontWeight:600}}>{v}</span>
              </div>
            ))}
          </div>
          <FR label="قرار الأدمن" req><Sel3 options={["اختر القرار","خطأ المزود","خطأ المريض","خطأ النظام","خلاف مشترك"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
          <FR label="الإجراء" req><Sel3 options={["اختر","رد المبلغ للمريض","تحذير للمزود","غرامة مالية","إغلاق فقط"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
          <FR label="ملاحظة للمستخدم">
            <textarea rows={3} placeholder="رسالة للمستخدم..." style={{width:"100%",background:C.s2,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",resize:"none",boxSizing:"border-box"}}/>
          </FR>
          <Divider3/>
          <div style={{display:"flex",gap:8}}>
            <Btn3 v="success" style={{flex:1,justifyContent:"center"}} icon="✅">حل الشكوى</Btn3>
            <Btn3 v="danger">رفض</Btn3>
          </div>
        </div>}
      </Drawer3>
    </div>
  );
};

// ── 14. TASK MANAGER ─────────────────────────────────────────
const TaskManager = () => {
  const [modal,setModal]=useState(false);
  const tasks=[
    {id:"T001",title:"مراجعة وثائق مركز الطب التخصصي",assigned:"منى العتيبي",priority:"high",status:"pending",due:"2025-05-29",tags:["KYC","موافقة"]},
    {id:"T002",title:"معالجة شكوى CMP003 — دواء خاطئ",assigned:"خالد الغامدي",priority:"urgent",status:"in_progress",due:"2025-05-28",tags:["شكوى","عاجل"]},
    {id:"T003",title:"تحديث عمولات الصيدليات",assigned:"سارة الدوسري",priority:"medium",status:"done",due:"2025-05-27",tags:["مالية"]},
    {id:"T004",title:"إنشاء تقرير الأداء الشهري",assigned:"أحمد الحربي",priority:"low",status:"pending",due:"2025-05-31",tags:["تقارير"]},
  ];
  const pC={urgent:C.red,high:C.orange,medium:C.gold,low:C.muted};
  const cols=["pending","in_progress","done"];
  const colL={pending:"⏳ انتظار",in_progress:"🔄 جاري",done:"✅ منجز"};
  const colC={pending:C.orange,in_progress:C.accent,done:C.green};
  return (
    <div>
      <SH title="✔️ مدير المهام الإداري" sub="مهام فريق الإدارة" actions={[<Btn3 key="a" v="success" onClick={()=>setModal(true)} icon="＋">مهمة جديدة</Btn3>]}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
        {cols.map(status=>(
          <div key={status}>
            <div style={{color:colC[status],fontSize:13,fontWeight:700,marginBottom:12,padding:"8px 0",borderBottom:`2px solid ${colC[status]}`}}>{colL[status]} ({tasks.filter(t=>t.status===status).length})</div>
            {tasks.filter(t=>t.status===status).map(t=>(
              <Card3 key={t.id} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                  <span style={{color:C.text,fontSize:13,fontWeight:700,flex:1,lineHeight:1.4}}>{t.title}</span>
                  <Bd color={pC[t.priority]}>{t.priority}</Bd>
                </div>
                <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:8}}>
                  {t.tags.map(tag=><Bd key={tag} color={C.teal}>{tag}</Bd>)}
                </div>
                <div style={{color:C.muted,fontSize:12,marginBottom:4}}>👤 {t.assigned}</div>
                <div style={{color:C.muted,fontSize:11}}>📅 {t.due}</div>
                <div style={{display:"flex",gap:6,marginTop:10}}>
                  {status!=="done"&&<Btn3 sm v="success">إتمام</Btn3>}
                  <Btn3 sm v="primary">تعديل</Btn3>
                  <Btn3 sm v="danger">حذف</Btn3>
                </div>
              </Card3>
            ))}
          </div>
        ))}
      </div>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="مهمة جديدة" width={480}>
        <FR label="عنوان المهمة" req><Inp placeholder="وصف المهمة" value="" onChange={()=>{}} full/></FR>
        <FR label="المسؤول" req><Sel3 options={["اختر","أحمد الحربي","منى العتيبي","سارة الدوسري","خالد الغامدي"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <FR label="الأولوية"><Sel3 options={["urgent","high","medium","low"].map(o=>({v:o,l:o}))} value="medium" onChange={()=>{}}/></FR>
        <FR label="تاريخ الاستحقاق"><Inp type="date" value="" onChange={()=>{}} full/></FR>
        <FR label="الوسوم (مفصولة بفاصلة)"><Inp placeholder="KYC، مالية، شكوى..." value="" onChange={()=>{}} full/></FR>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="success" icon="✅">إنشاء المهمة</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 15. SERVICES CATALOG ─────────────────────────────────────
const ServicesCatalog = () => {
  const [modal,setModal]=useState(false);
  const data=[
    {id:"SV001",name:"استشارة طبية أونلاين",category:"Consultation",price_min:80,price_max:300,active:true,providers:124},
    {id:"SV002",name:"كشف عيادة حضوري",category:"Clinic",price_min:100,price_max:500,active:true,providers:89},
    {id:"SV003",name:"زيارة طبية منزلية",category:"Home Visit",price_min:200,price_max:800,active:true,providers:45},
    {id:"SV004",name:"سحب تحاليل منزلي",category:"Lab Home",price_min:80,price_max:200,active:true,providers:28},
    {id:"SV005",name:"أشعة تشخيصية",category:"Imaging",price_min:200,price_max:2000,active:false,providers:12},
    {id:"SV006",name:"رعاية تمريضية منزلية",category:"Nursing",price_min:60,price_max:500,active:true,providers:67},
  ];
  return (
    <div>
      <SH title="⚕️ كتالوج الخدمات" sub={`${data.length} خدمات مسجلة`} actions={[
        <Btn3 key="a" v="success" onClick={()=>setModal(true)} icon="＋">إضافة خدمة</Btn3>,
        <Btn3 key="b" v="primary" icon="📤">رفع Excel</Btn3>,
      ]}/>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"name",label:"الخدمة",render:r=><span style={{color:C.text,fontWeight:700}}>{r.name}</span>},
          {key:"category",label:"الفئة",render:r=><Bd color={C.accent}>{r.category}</Bd>},
          {key:"price_range",label:"نطاق السعر",render:r=><span style={{color:C.green,fontFamily:"monospace"}}>{r.price_min}—{r.price_max} ر</span>},
          {key:"providers",label:"المزودون",render:r=><Bd color={C.purple}>{r.providers}</Bd>},
          {key:"active",label:"الحالة",render:r=><Tog value={r.active} onChange={()=>{}}/>},
        ]} data={data} onRowAction={()=><><Btn3 sm v="primary">تعديل</Btn3><Btn3 sm v="danger">حذف</Btn3></>}/>
      </Card3>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="إضافة خدمة جديدة" width={520}>
        <FR label="اسم الخدمة" req><Inp placeholder="استشارة طبية أونلاين" value="" onChange={()=>{}} full/></FR>
        <FR label="الفئة" req><Sel3 options={["Consultation","Clinic","Home Visit","Lab","Lab Home","Imaging","Nursing","Pharmacy"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <FR label="أدنى سعر (ر)" req><Inp type="number" value="" onChange={()=>{}} full/></FR>
          <FR label="أعلى سعر (ر)" req><Inp type="number" value="" onChange={()=>{}} full/></FR>
        </div>
        <FR label="الوصف"><textarea rows={3} placeholder="وصف الخدمة..." style={{width:"100%",background:C.s2,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",resize:"none",boxSizing:"border-box"}}/></FR>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="success" icon="✅">إضافة</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 16. IMAGING SERVICES ─────────────────────────────────────
const ImagingServices = () => {
  const [modal,setModal]=useState(false);
  const data=[
    {id:"IMG001",name:"X-Ray — أشعة سينية",requirements:"إزالة المعادن والمجوهرات",price_ref:120,turnaround:"فوري",home_available:false,active:true},
    {id:"IMG002",name:"CT Scan — أشعة مقطعية",requirements:"صيام 4 ساعات",price_ref:800,turnaround:"2 ساعة",home_available:false,active:true},
    {id:"IMG003",name:"MRI — رنين مغناطيسي",requirements:"إزالة كل المعادن · لا pacemaker",price_ref:1500,turnaround:"3 ساعات",home_available:false,active:true},
    {id:"IMG004",name:"Ultrasound — سونار",requirements:"مثانة ممتلئة (فحص البطن)",price_ref:350,turnaround:"فوري",home_available:true,active:true},
    {id:"IMG005",name:"ECG — تخطيط القلب",requirements:"لا تحضيرات خاصة",price_ref:180,turnaround:"فوري",home_available:true,active:true},
  ];
  return (
    <div>
      <SH title="📡 خدمات الأشعة التشخيصية" sub={`${data.length} أنواع أشعة`} actions={[
        <Btn3 key="a" v="success" onClick={()=>setModal(true)} icon="＋">إضافة نوع أشعة</Btn3>,
      ]}/>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"name",label:"نوع الأشعة",render:r=><span style={{color:C.text,fontWeight:700}}>{r.name}</span>},
          {key:"requirements",label:"المتطلبات",render:r=><span style={{color:C.muted,fontSize:12}}>{r.requirements}</span>},
          {key:"price_ref",label:"السعر المرجعي",render:r=><span style={{color:C.green,fontFamily:"monospace"}}>{r.price_ref} ر</span>},
          {key:"turnaround",label:"وقت النتيجة",render:r=><Bd color={C.teal}>{r.turnaround}</Bd>},
          {key:"home_available",label:"منزلي",render:r=>r.home_available?<Bd color={C.green}>🏠 متاح</Bd>:<Bd color={C.muted}>مركز فقط</Bd>},
          {key:"active",label:"الحالة",render:r=><Tog value={r.active} onChange={()=>{}}/>},
        ]} data={data} onRowAction={()=><><Btn3 sm v="primary">تعديل</Btn3><Btn3 sm v="danger">حذف</Btn3></>}/>
      </Card3>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="إضافة نوع أشعة جديد" width={520}>
        <FR label="نوع الأشعة" req><Inp placeholder="مثال: PET Scan" value="" onChange={()=>{}} full/></FR>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <FR label="السعر المرجعي (ر)" req><Inp type="number" value="" onChange={()=>{}} full/></FR>
          <FR label="وقت إصدار النتيجة" req><Inp placeholder="فوري / ساعة / يوم" value="" onChange={()=>{}} full/></FR>
        </div>
        <FR label="متطلبات التحضير"><textarea rows={2} placeholder="تعليمات التحضير للمريض..." style={{width:"100%",background:C.s2,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",resize:"none",boxSizing:"border-box"}}/></FR>
        <label style={{display:"flex",gap:8,alignItems:"center",cursor:"pointer",marginBottom:16}}><input type="checkbox"/><span style={{color:C.text,fontSize:13}}>🏠 متاح كخدمة منزلية</span></label>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="success" icon="✅">إضافة</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 17. BULK UPLOAD ──────────────────────────────────────────
const BulkUpload = () => {
  const [step,setStep]=useState(1);
  const [type,setType]=useState("medicines");
  const [uploaded,setUploaded]=useState(false);
  const [dragging,setDragging]=useState(false);
  const types=[{v:"medicines",l:"الأدوية",i:"💊"},{v:"lab_tests",l:"التحاليل",i:"🧪"},{v:"providers",l:"المزودون",i:"🏥"},{v:"insurance",l:"التأمين",i:"🛡️"},{v:"imaging",l:"الأشعة",i:"📡"},{v:"services",l:"الخدمات",i:"⚕️"},{v:"doctors",l:"الأطباء",i:"👨‍⚕️"},{v:"specialties",l:"التخصصات",i:"🩺"},{v:"nursing",l:"التمريض",i:"💉"},{v:"coupons",l:"الكوبونات",i:"🎟️"}];
  return (
    <div>
      <SH title="📤 رفع البيانات بالجملة (Excel)" sub="رفع آلاف السجلات دفعة واحدة"/>
      {/* Steps */}
      <div style={{display:"flex",marginBottom:32,position:"relative"}}>
        {["اختر النوع","حمّل Template","ارفع الملف","مراجعة وتأكيد"].map((s,i)=>(
          <div key={s} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",position:"relative"}}>
            <div style={{width:38,height:38,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",background:step>i+1?C.green:step===i+1?C.accent:"#1e1f2e",color:step>=i+1?"#000":"#555",fontWeight:900,fontSize:14,zIndex:1}}>{step>i+1?"✓":i+1}</div>
            <div style={{color:step===i+1?C.text:C.muted,fontSize:12,marginTop:8,textAlign:"center"}}>{s}</div>
            {i<3&&<div style={{position:"absolute",top:19,left:"50%",width:"100%",height:2,background:step>i+1?C.green:"#1e1f2e",zIndex:0}}/>}
          </div>
        ))}
      </div>
      {step===1&&<Card3>
        <h3 style={{color:C.text,marginBottom:20}}>ما الذي تريد رفعه؟</h3>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:12}}>
          {types.map(t=>(
            <div key={t.v} onClick={()=>setType(t.v)} style={{padding:16,borderRadius:12,border:`2px solid ${type===t.v?C.accent:C.border}`,background:type===t.v?`${C.accent}08`:"transparent",cursor:"pointer",textAlign:"center",transition:"all .2s"}}>
              <div style={{fontSize:28,marginBottom:8}}>{t.i}</div>
              <div style={{color:type===t.v?C.accent:C.muted,fontSize:12}}>{t.l}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop:24,display:"flex",justifyContent:"flex-end"}}><Btn3 v="primary" onClick={()=>setStep(2)}>التالي ←</Btn3></div>
      </Card3>}
      {step===2&&<Card3>
        <h3 style={{color:C.text,marginBottom:16}}>تحميل قالب Excel</h3>
        <div style={{background:C.s2,border:`1px solid ${C.border}`,borderRadius:10,padding:20,marginBottom:20}}>
          <p style={{color:C.muted,fontSize:13,lineHeight:1.8,margin:0}}>حمّل القالب الجاهز واملأ بياناتك. لا تغيّر أسماء الأعمدة ولا تحذف الصفوف الأولى.</p>
        </div>
        <Btn3 v="success" icon="⬇️">تحميل قالب Excel</Btn3>
        <div style={{marginTop:24,display:"flex",gap:8,justifyContent:"flex-end"}}>
          <Btn3 v="ghost" onClick={()=>setStep(1)}>السابق</Btn3>
          <Btn3 v="primary" onClick={()=>setStep(3)}>لقد ملأت القالب ←</Btn3>
        </div>
      </Card3>}
      {step===3&&<Card3>
        <h3 style={{color:C.text,marginBottom:16}}>رفع الملف</h3>
        <div onDragOver={e=>{e.preventDefault();setDragging(true)}} onDragLeave={()=>setDragging(false)} onDrop={e=>{e.preventDefault();setDragging(false);setUploaded(true)}} onClick={()=>setUploaded(true)}
          style={{border:`2px dashed ${dragging?C.accent:uploaded?C.green:C.border}`,borderRadius:16,padding:60,textAlign:"center",background:dragging?`${C.accent}08`:uploaded?`${C.green}08`:"transparent",cursor:"pointer",transition:"all .3s"}}>
          <div style={{fontSize:48,marginBottom:12}}>{uploaded?"✅":"📂"}</div>
          <div style={{color:uploaded?C.green:C.muted,fontSize:15}}>{uploaded?"تم رفع الملف بنجاح":"اسحب وأفلت أو اضغط للاختيار"}</div>
          {uploaded&&<div style={{color:C.muted,fontSize:12,marginTop:8}}>data_file.xlsx — 1,240 سجل</div>}
        </div>
        <div style={{marginTop:24,display:"flex",gap:8,justifyContent:"flex-end"}}>
          <Btn3 v="ghost" onClick={()=>setStep(2)}>السابق</Btn3>
          {uploaded&&<Btn3 v="primary" onClick={()=>setStep(4)}>مراجعة ←</Btn3>}
        </div>
      </Card3>}
      {step===4&&<Card3>
        <h3 style={{color:C.text,marginBottom:16}}>مراجعة وتأكيد الاستيراد</h3>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:20}}>
          {[["✅ صالح","1,198",C.green],["⚠️ تحذيرات","32",C.orange],["❌ أخطاء","10",C.red]].map(([l,v,co])=>(
            <div key={l} style={{background:C.s2,borderRadius:10,padding:16,textAlign:"center",border:`1px solid ${co}33`}}>
              <div style={{color:co,fontSize:22,fontWeight:900,fontFamily:"monospace"}}>{v}</div>
              <div style={{color:C.muted,fontSize:12,marginTop:4}}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{background:`${C.red}0a`,border:`1px solid ${C.red}33`,borderRadius:10,padding:12,marginBottom:8}}>
          <div style={{color:C.red,fontSize:12}}>❌ صف 45: حقل "الاسم العلمي" فارغ</div>
          <div style={{color:C.red,fontSize:12}}>❌ صف 112: سعر غير صالح "-50"</div>
        </div>
        <div style={{background:`${C.orange}0a`,border:`1px solid ${C.orange}33`,borderRadius:10,padding:12,marginBottom:20}}>
          <div style={{color:C.orange,fontSize:12}}>⚠️ صف 78: بديل غير موجود في النظام</div>
        </div>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
          <Btn3 v="ghost" onClick={()=>{setStep(1);setUploaded(false);}}>إلغاء</Btn3>
          <Btn3 v="warning">استيراد الصالح فقط (1,198)</Btn3>
          <Btn3 v="success">استيراد الكل مع تجاوز الأخطاء</Btn3>
        </div>
      </Card3>}
    </div>
  );
};

// ── 18. INSURANCE COMPANIES ──────────────────────────────────
const InsuranceCompanies = () => {
  const [modal,setModal]=useState(false);
  const data=[
    {id:"I001",name:"بوبا العربية",plans:4,providers:89,claims_pending:12,active:true,license:"SAMA-INS-001"},
    {id:"I002",name:"ميدنت",plans:6,providers:134,claims_pending:3,active:true,license:"SAMA-INS-002"},
    {id:"I003",name:"تكافل الراجحي",plans:3,providers:56,claims_pending:8,active:true,license:"SAMA-INS-003"},
    {id:"I004",name:"ميدغلف",plans:5,providers:78,claims_pending:1,active:true,license:"SAMA-INS-004"},
    {id:"I005",name:"ملاذ",plans:2,providers:23,claims_pending:0,active:false,license:"SAMA-INS-005"},
  ];
  return (
    <div>
      <SH title="🛡️ إدارة شركات التأمين" sub={`${data.length} شركات`} actions={[
        <Btn3 key="a" v="success" onClick={()=>setModal(true)} icon="＋">إضافة شركة</Btn3>,
        <Btn3 key="c" v="warning" icon="📋">المطالبات المعلقة</Btn3>,
      ]}/>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"name",label:"الشركة",render:r=><span style={{color:C.text,fontWeight:700}}>{r.name}</span>},
          {key:"license",label:"رقم الترخيص",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.license}</span>},
          {key:"plans",label:"الخطط",render:r=><Bd color={C.accent}>{r.plans} خطط</Bd>},
          {key:"providers",label:"المزودون",render:r=><Bd color={C.purple}>{r.providers}</Bd>},
          {key:"claims_pending",label:"مطالبات معلقة",render:r=><Bd color={r.claims_pending>5?C.red:r.claims_pending>0?C.orange:C.green}>{r.claims_pending}</Bd>},
          {key:"active",label:"الحالة",render:r=><Tog value={r.active} onChange={()=>{}}/>},
        ]} data={data} onRowAction={()=><>
          <Btn3 sm v="primary">الخطط</Btn3>
          <Btn3 sm v="purple">ربط مزودين</Btn3>
          <Btn3 sm v="warning">المطالبات</Btn3>
        </>}/>
      </Card3>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="إضافة شركة تأمين جديدة" width={480}>
        <FR label="اسم الشركة" req><Inp placeholder="بوبا العربية" value="" onChange={()=>{}} full/></FR>
        <FR label="رقم ترخيص SAMA" req><Inp placeholder="SAMA-INS-XXX" value="" onChange={()=>{}} full/></FR>
        <FR label="نوع التغطية"><Sel3 options={["أساسي","معزز","بريميوم","VIP"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="success" icon="✅">إضافة</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 19. COMMISSIONS ──────────────────────────────────────────
const CommissionsPage = () => {
  const providers=[
    {id:"P001",name:"مستشفى الرحمة",type:"Hospital",commission:12,revenue:184200,earnings:22104},
    {id:"P002",name:"مختبر الدقة",type:"Lab",commission:8,revenue:67800,earnings:5424},
    {id:"P003",name:"صيدلية النهدي",type:"Pharmacy",commission:5,revenue:98400,earnings:4920},
    {id:"P004",name:"مركز النبض للتمريض",type:"Nursing",commission:15,revenue:42000,earnings:6300},
    {id:"P005",name:"مركز الأشعة",type:"Imaging",commission:10,revenue:28000,earnings:2800},
  ];
  return (
    <div>
      <SH title="📊 إدارة العمولات" sub="تعديل نسب العمولة لكل مزود" actions={[<Btn3 key="s" v="success" icon="💾">حفظ جميع التغييرات</Btn3>]}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:20}}>
        <StatCard3 label="إجمالي العمولات (شهري)" value="41,548 ر" color={C.green} icon="💰"/>
        <StatCard3 label="متوسط نسبة العمولة" value="9.2%" color={C.accent} icon="📊"/>
        <StatCard3 label="أعلى عمولة" value="مركز النبض 15%" color={C.purple} icon="🏆"/>
      </div>
      <Card3>
        <Tbl cols={[
          {key:"name",label:"المزود",render:r=><span style={{color:C.text,fontWeight:700}}>{r.name}</span>},
          {key:"type",label:"النوع",render:r=><Bd color={C.orange}>{r.type}</Bd>},
          {key:"revenue",label:"الإيرادات (شهري)",render:r=><span style={{color:C.text,fontFamily:"monospace"}}>{r.revenue.toLocaleString()} ر</span>},
          {key:"commission",label:"العمولة (%)",render:r=>(
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <input type="number" defaultValue={r.commission} style={{width:70,background:C.s2,border:`1px solid ${C.border}`,color:C.green,borderRadius:6,padding:"4px 8px",fontSize:13,fontFamily:"monospace",textAlign:"center",outline:"none"}}/>
              <span style={{color:C.muted}}>%</span>
            </div>
          )},
          {key:"earnings",label:"أرباح المنصة",render:r=><span style={{color:C.green,fontFamily:"monospace",fontWeight:700}}>{r.earnings.toLocaleString()} ر</span>},
        ]} data={providers} onRowAction={()=><Btn3 sm v="success" icon="💾">حفظ</Btn3>}/>
      </Card3>
    </div>
  );
};

// ── 20. REFUNDS ──────────────────────────────────────────────
const RefundsPage = () => {
  const [modal,setModal]=useState(false);
  const data=[
    {id:"RF001",patient:"أحمد الزهراني",order:"ORD-8800",amount:180,reason:"إلغاء قبل الموعد",status:"pending",date:"2025-05-27",method:"wallet"},
    {id:"RF002",patient:"سارة العتيبي",order:"ORD-8790",amount:95,reason:"خطأ في الفاتورة",status:"approved",date:"2025-05-26",method:"visa"},
    {id:"RF003",patient:"فاطمة الدوسري",order:"ORD-8750",amount:320,reason:"جودة الخدمة",status:"rejected",date:"2025-05-25",method:"mada"},
  ];
  return (
    <div>
      <SH title="↩️ المبالغ المستردة" sub={`${data.length} طلبات`} actions={[
        <Btn3 key="n" v="warning" onClick={()=>setModal(true)} icon="＋">رد مبلغ جديد</Btn3>,
        <Btn3 key="e" v="ghost" icon="📤">تصدير</Btn3>,
      ]}/>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"patient",label:"المريض"},{key:"order",label:"الطلب",render:r=><Bd color={C.accent}>{r.order}</Bd>},
          {key:"amount",label:"المبلغ",render:r=><span style={{color:C.orange,fontFamily:"monospace",fontWeight:700}}>{r.amount} ر</span>},
          {key:"reason",label:"السبب",render:r=><span style={{color:C.muted,fontSize:12}}>{r.reason}</span>},
          {key:"method",label:"طريقة الرد",render:r=><Bd color={C.teal}>{r.method}</Bd>},
          {key:"status",label:"الحالة",render:r=><Bd color={r.status==="approved"?C.green:r.status==="pending"?C.orange:C.red}>{r.status==="approved"?"موافق ✅":r.status==="pending"?"انتظار":"مرفوض ❌"}</Bd>},
          {key:"date",label:"التاريخ"},
        ]} data={data} onRowAction={r=><>
          {r.status==="pending"&&<><Btn3 sm v="success">موافقة</Btn3><Btn3 sm v="danger">رفض</Btn3></>}
          <Btn3 sm v="ghost">تفاصيل</Btn3>
        </>}/>
      </Card3>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="إصدار رد مبلغ جديد" width={460}>
        <FR label="المريض / رقم الطلب" req><Inp placeholder="ابحث بالاسم أو رقم الطلب" value="" onChange={()=>{}} full/></FR>
        <FR label="المبلغ (ر)" req><Inp type="number" placeholder="0.00" value="" onChange={()=>{}} full/></FR>
        <FR label="سبب الرد" req><Sel3 options={["اختر السبب","إلغاء المريض","خطأ في الفاتورة","جودة الخدمة","قرار إداري","خطأ في الطلب"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <FR label="وجهة الرد" req><Sel3 options={["المحفظة الرقمية","البطاقة الأصلية","تحويل بنكي"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <FR label="ملاحظة"><Inp placeholder="ملاحظة اختيارية" value="" onChange={()=>{}} full/></FR>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="warning" icon="↩️">إصدار الرد</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 21. COUPONS & OFFERS ─────────────────────────────────────
const CouponsPage = () => {
  const [modal,setModal]=useState(false);
  const data=[
    {id:"CPN001",code:"NABDAH20",discount:20,type:"percent",min_order:100,uses:142,max_uses:500,expiry:"2025-12-31",active:true,applicable:"all"},
    {id:"CPN002",code:"LAB50",discount:50,type:"fixed",min_order:150,uses:89,max_uses:200,expiry:"2025-08-01",active:true,applicable:"lab_only"},
    {id:"CPN003",code:"NURSE30",discount:30,type:"percent",min_order:200,uses:201,max_uses:200,expiry:"2025-06-30",active:false,applicable:"nursing_only"},
    {id:"CPN004",code:"WELCOME100",discount:100,type:"fixed",min_order:300,uses:0,max_uses:1000,expiry:"2025-12-31",active:true,applicable:"new_users"},
  ];
  return (
    <div>
      <SH title="🎟️ الكوبونات والعروض" sub={`${data.length} كوبونات`} actions={[
        <Btn3 key="a" v="success" onClick={()=>setModal(true)} icon="＋">كوبون جديد</Btn3>,
        <Btn3 key="r" v="ghost" icon="📊">تقرير الاستخدام</Btn3>,
      ]}/>
      <Card3>
        <Tbl cols={[
          {key:"code",label:"الكود",render:r=><span style={{color:C.accent,fontFamily:"monospace",fontWeight:700,fontSize:14}}>{r.code}</span>},
          {key:"discount",label:"الخصم",render:r=><Bd color={C.green}>{r.discount}{r.type==="percent"?"%":" ر"}</Bd>},
          {key:"min_order",label:"أدنى طلب",render:r=><span style={{color:C.muted,fontFamily:"monospace"}}>{r.min_order} ر</span>},
          {key:"uses",label:"الاستخدام",render:r=>(
            <div>
              <div style={{fontSize:12,fontFamily:"monospace",color:C.text}}>{r.uses}/{r.max_uses}</div>
              <div style={{width:80,height:5,background:C.border,borderRadius:3,marginTop:3}}>
                <div style={{width:`${Math.min(r.uses/r.max_uses*100,100)}%`,height:"100%",background:r.uses>=r.max_uses?C.red:C.green,borderRadius:3}}/>
              </div>
            </div>
          )},
          {key:"applicable",label:"يُطبَّق على",render:r=><Bd color={C.purple}>{r.applicable}</Bd>},
          {key:"expiry",label:"الانتهاء",render:r=><Bd color={new Date(r.expiry)<new Date()?C.red:C.muted}>{r.expiry}</Bd>},
          {key:"active",label:"الحالة",render:r=><Tog value={r.active} onChange={()=>{}}/>},
        ]} data={data} onRowAction={()=><><Btn3 sm v="primary">تعديل</Btn3><Btn3 sm v="ghost">المستخدمون</Btn3><Btn3 sm v="danger">حذف</Btn3></>}/>
      </Card3>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="كوبون خصم جديد" width={520}>
        <FR label="كود الكوبون" req><Inp placeholder="WELCOME20" value="" onChange={()=>{}} full/></FR>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <FR label="قيمة الخصم" req><Inp type="number" placeholder="20" value="" onChange={()=>{}} full/></FR>
          <FR label="نوع الخصم" req><Sel3 options={["نسبة مئوية %","مبلغ ثابت ر"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
          <FR label="أدنى قيمة طلب (ر)"><Inp type="number" placeholder="100" value="" onChange={()=>{}} full/></FR>
          <FR label="أقصى عدد استخدامات"><Inp type="number" placeholder="500" value="" onChange={()=>{}} full/></FR>
          <FR label="تاريخ الانتهاء" req><Inp type="date" value="" onChange={()=>{}} full/></FR>
          <FR label="يُطبَّق على"><Sel3 options={["الكل","مرضى جدد","Lab فقط","Nursing فقط","Pharmacy فقط"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        </div>
        <FR label="شروط الاستخدام"><textarea rows={2} placeholder="شروط وقيود الكوبون..." style={{width:"100%",background:C.s2,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",resize:"none",boxSizing:"border-box"}}/></FR>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="success" icon="🎟️">إنشاء الكوبون</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 22. CONTRACTS ────────────────────────────────────────────
const ContractsPage = () => {
  const [modal,setModal]=useState(false);
  const data=[
    {id:"CT001",provider:"مستشفى الرحمة",start:"2025-01-01",end:"2026-01-01",value:500000,status:"active",commission:12,days_left:215},
    {id:"CT002",provider:"عيادة الشفاء",start:"2024-09-15",end:"2025-09-15",value:120000,status:"expiring",commission:10,days_left:108},
    {id:"CT003",provider:"صيدلية الأمل",start:"2024-07-01",end:"2025-07-01",value:60000,status:"expiring",commission:5,days_left:32},
    {id:"CT004",provider:"مركز الأشعة",start:"2024-01-01",end:"2025-01-01",value:80000,status:"expired",commission:10,days_left:-148},
  ];
  return (
    <div>
      <SH title="📄 إدارة العقود" sub={`${data.length} عقود`} actions={[
        <Btn3 key="a" v="success" onClick={()=>setModal(true)} icon="＋">عقد جديد</Btn3>,
        <Btn3 key="e" v="ghost" icon="📤">تصدير</Btn3>,
      ]}/>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"provider",label:"المزود",render:r=><span style={{color:C.text,fontWeight:700}}>{r.provider}</span>},
          {key:"start",label:"البداية",render:r=><Bd color={C.accent}>{r.start}</Bd>},
          {key:"end",label:"النهاية",render:r=><Bd color={r.status==="expired"?C.red:r.status==="expiring"?C.orange:C.muted}>{r.end}</Bd>},
          {key:"value",label:"القيمة",render:r=><span style={{color:C.green,fontFamily:"monospace"}}>{r.value.toLocaleString()} ر</span>},
          {key:"commission",label:"العمولة",render:r=><Bd color={C.purple}>{r.commission}%</Bd>},
          {key:"days_left",label:"الأيام المتبقية",render:r=><span style={{color:r.days_left<0?C.red:r.days_left<60?C.orange:C.green,fontFamily:"monospace",fontWeight:700}}>{r.days_left<0?`منتهي منذ ${Math.abs(r.days_left)}د`:`${r.days_left} يوم`}</span>},
          {key:"status",label:"الحالة",render:r=><Bd color={r.status==="active"?C.green:r.status==="expiring"?C.orange:C.red}>{r.status==="active"?"ساري":r.status==="expiring"?"ينتهي قريباً":"منتهي ❌"}</Bd>},
        ]} data={data} onRowAction={r=><>
          <Btn3 sm v="primary">تجديد</Btn3>
          <Btn3 sm v="ghost">PDF</Btn3>
          {r.status!=="expired"&&<Btn3 sm v="danger">إنهاء</Btn3>}
        </>}/>
      </Card3>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="عقد جديد" width={520}>
        <FR label="المزود" req><Sel3 options={["اختر مزوداً","مستشفى الرحمة","مختبر الدقة","صيدلية النهدي","مركز النبض"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <FR label="تاريخ البداية" req><Inp type="date" value="" onChange={()=>{}} full/></FR>
          <FR label="تاريخ الانتهاء" req><Inp type="date" value="" onChange={()=>{}} full/></FR>
          <FR label="قيمة العقد (ر)" req><Inp type="number" value="" onChange={()=>{}} full/></FR>
          <FR label="نسبة العمولة %" req><Inp type="number" value="" onChange={()=>{}} full/></FR>
        </div>
        <FR label="شروط خاصة"><textarea rows={3} placeholder="أي شروط إضافية..." style={{width:"100%",background:C.s2,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",resize:"none",boxSizing:"border-box"}}/></FR>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="success" icon="📄">إنشاء العقد</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 23. PROVIDER DOCS / KYC ──────────────────────────────────
const ProviderDocs = () => {
  const data=[
    {id:"P001",name:"مستشفى الرحمة",type:"Hospital",docs:{cr:"approved",scfhs:null,license:"approved",iban:"approved",photos:"approved"},missing:0},
    {id:"P002",name:"د. سارة العمري",type:"Doctor",docs:{cr:null,scfhs:"approved",license:"approved",iban:"approved",photos:"approved"},missing:1},
    {id:"P003",name:"مختبر الدقة",type:"Lab",docs:{cr:"approved",scfhs:null,license:"approved",iban:"pending",photos:"approved"},missing:2},
    {id:"P004",name:"صيدلية النهدي",type:"Pharmacy",docs:{cr:"approved",scfhs:null,license:"approved",iban:"approved",photos:"approved"},missing:0},
  ];
  const dL={cr:"السجل التجاري CR",scfhs:"ترخيص SCFHS",license:"الترخيص الطبي",iban:"IBAN البنكي",photos:"صور المنشأة"};
  const dC={approved:C.green,pending:C.orange,rejected:C.red,null:C.red};
  return (
    <div>
      <SH title="🗂️ وثائق وشهادات المزودين (KYC)" sub="مراجعة الوثائق الرسمية لجميع المزودين" actions={[<Btn3 key="r" v="primary" icon="🔄">تحديث</Btn3>]}/>
      <Card3>
        {data.map(p=>(
          <div key={p.id} style={{padding:"16px 0",borderBottom:`1px solid ${C.border}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
              <div>
                <div style={{color:C.text,fontWeight:700,fontSize:14}}>{p.name}</div>
                <div style={{color:C.muted,fontSize:12,marginTop:2}}>{p.type}</div>
              </div>
              {p.missing>0
                ? <Bd color={C.red}>⚠️ {p.missing} وثيقة ناقصة</Bd>
                : <Bd color={C.green}>✅ مكتمل</Bd>
              }
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10}}>
              {Object.entries(p.docs).map(([key,status])=>(
                <div key={key} style={{display:"flex",gap:4,alignItems:"center",background:C.s2,borderRadius:8,padding:"5px 10px"}}>
                  <span style={{color:C.muted,fontSize:11}}>{dL[key]}:</span>
                  <Bd color={status?dC[status]:C.red}>{status==="approved"?"✅":status==="pending"?"⏳ انتظار":status===null?"❌ مفقود":"مرفوض"}</Bd>
                </div>
              ))}
            </div>
            <div style={{display:"flex",gap:6}}>
              <Btn3 sm v="primary">عرض الوثائق</Btn3>
              {p.missing>0&&<Btn3 sm v="warning">طلب الوثائق الناقصة</Btn3>}
            </div>
          </div>
        ))}
      </Card3>
    </div>
  );
};

// ── 24. SLA MONITOR ──────────────────────────────────────────
const SLAMonitor = () => {
  const providers=[
    {id:"P001",name:"مستشفى الرحمة",type:"Hospital",sla:98,response_time:"3.2 د",completion_rate:99,cancellations:12,orders:1240},
    {id:"P003",name:"مختبر الدقة",type:"Lab",sla:96,response_time:"4.1 د",completion_rate:97,cancellations:28,orders:920},
    {id:"P004",name:"صيدلية النهدي",type:"Pharmacy",sla:92,response_time:"5.8 د",completion_rate:94,cancellations:45,orders:2100},
    {id:"P005",name:"مركز النبض",type:"Nursing",sla:99,response_time:"2.8 د",completion_rate:100,cancellations:4,orders:340},
    {id:"P006",name:"مركز الأشعة",type:"Imaging",sla:71,response_time:"12.4 د",completion_rate:78,cancellations:89,orders:180},
  ];
  return (
    <div>
      <SH title="📊 مراقبة مستوى الخدمة (SLA)" sub="تتبع أداء والتزام المزودين" actions={[<Btn3 key="e" v="ghost" icon="📊">تصدير تقرير</Btn3>]}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:20}}>
        <StatCard3 label="مزودون SLA > 95%" value={providers.filter(p=>p.sla>=95).length} color={C.green} icon="✅"/>
        <StatCard3 label="SLA بين 80-95%" value={providers.filter(p=>p.sla>=80&&p.sla<95).length} color={C.orange} icon="⚠️"/>
        <StatCard3 label="SLA < 80% (خطر)" value={providers.filter(p=>p.sla<80).length} color={C.red} icon="❌"/>
      </div>
      <Card3>
        <Tbl cols={[
          {key:"name",label:"المزود",render:r=><span style={{color:C.text,fontWeight:700}}>{r.name}</span>},
          {key:"type",label:"النوع",render:r=><Bd color={C.orange}>{r.type}</Bd>},
          {key:"sla",label:"نسبة SLA",render:r=>(
            <div style={{display:"flex",gap:10,alignItems:"center"}}>
              <div style={{width:80,height:8,background:C.border,borderRadius:4}}>
                <div style={{width:`${r.sla}%`,height:"100%",background:r.sla>=95?C.green:r.sla>=80?C.orange:C.red,borderRadius:4}}/>
              </div>
              <span style={{color:r.sla>=95?C.green:r.sla>=80?C.orange:C.red,fontFamily:"monospace",fontWeight:700}}>{r.sla}%</span>
            </div>
          )},
          {key:"response_time",label:"وقت الاستجابة",render:r=><Bd color={C.teal}>{r.response_time}</Bd>},
          {key:"completion_rate",label:"معدل الإتمام",render:r=><span style={{color:C.text,fontFamily:"monospace"}}>{r.completion_rate}%</span>},
          {key:"cancellations",label:"الإلغاءات",render:r=><Bd color={r.cancellations>50?C.red:C.muted}>{r.cancellations}</Bd>},
          {key:"orders",label:"الطلبات",render:r=><Bd color={C.accent}>{r.orders}</Bd>},
        ]} data={providers} onRowAction={r=><>
          <Btn3 sm v="primary">تفاصيل</Btn3>
          {r.sla<80&&<Btn3 sm v="warning">تحذير رسمي</Btn3>}
          {r.sla<70&&<Btn3 sm v="danger">إجراء تأديبي</Btn3>}
        </>}/>
      </Card3>
    </div>
  );
};

// ── 25. SHIFTS & SCHEDULES ───────────────────────────────────
const ShiftsSchedules = () => {
  const [modal,setModal]=useState(false);
  const data=[
    {id:"SH001",provider:"مستشفى الرحمة",day:"السبت",start:"08:00",end:"20:00",capacity:30,booked:24,service_type:"Clinic"},
    {id:"SH002",provider:"مستشفى الرحمة",day:"الأحد",start:"08:00",end:"20:00",capacity:30,booked:18,service_type:"Clinic"},
    {id:"SH003",provider:"عيادة الشفاء",day:"السبت",start:"09:00",end:"18:00",capacity:15,booked:15,service_type:"Clinic"},
    {id:"SH004",provider:"مختبر الدقة",day:"السبت",start:"07:00",end:"22:00",capacity:50,booked:31,service_type:"Lab"},
    {id:"SH005",provider:"مركز النبض",day:"الأحد",start:"00:00",end:"23:59",capacity:20,booked:8,service_type:"Nursing"},
  ];
  return (
    <div>
      <SH title="🗓️ الجداول والمناوبات" sub="إدارة جداول عمل المزودين" actions={[
        <Btn3 key="a" v="success" onClick={()=>setModal(true)} icon="＋">إضافة مناوبة</Btn3>,
      ]}/>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"provider",label:"المزود",render:r=><span style={{color:C.text,fontWeight:700}}>{r.provider}</span>},
          {key:"service_type",label:"الخدمة",render:r=><Bd color={C.accent}>{r.service_type}</Bd>},
          {key:"day",label:"اليوم"},{key:"start",label:"البداية",render:r=><Bd color={C.green}>{r.start}</Bd>},
          {key:"end",label:"النهاية",render:r=><Bd color={C.orange}>{r.end}</Bd>},
          {key:"capacity",label:"الطاقة",render:r=>(
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <span style={{fontFamily:"monospace",color:C.text}}>{r.booked}/{r.capacity}</span>
              <div style={{width:60,height:6,background:C.border,borderRadius:3}}>
                <div style={{width:`${Math.min(r.booked/r.capacity*100,100)}%`,height:"100%",background:r.booked>=r.capacity?C.red:r.booked/r.capacity>=0.8?C.orange:C.green,borderRadius:3}}/>
              </div>
            </div>
          )},
        ]} data={data} onRowAction={()=><><Btn3 sm v="primary">تعديل</Btn3><Btn3 sm v="danger">حذف</Btn3></>}/>
      </Card3>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="إضافة مناوبة جديدة" width={480}>
        <FR label="المزود" req><Sel3 options={["اختر","مستشفى الرحمة","عيادة الشفاء","مختبر الدقة","مركز النبض"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <FR label="نوع الخدمة"><Sel3 options={["Clinic","Lab","Nursing","Pharmacy","Imaging"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <FR label="اليوم"><Sel3 options={["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <FR label="وقت البداية"><Inp type="time" value="" onChange={()=>{}} full/></FR>
          <FR label="وقت النهاية"><Inp type="time" value="" onChange={()=>{}} full/></FR>
          <FR label="الطاقة الاستيعابية"><Inp type="number" placeholder="30" value="" onChange={()=>{}} full/></FR>
        </div>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="success" icon="✅">إضافة المناوبة</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 26. PROVIDER SCORECARD ───────────────────────────────────
const ProviderScorecard = () => {
  const providers=[
    {id:"P001",name:"مستشفى الرحمة",type:"Hospital",rating:4.8,sla:98,orders:1240,revenue:184200,completion:99,cancellations:12,response:"3.2 د",score:96},
    {id:"P003",name:"مختبر الدقة",type:"Lab",rating:4.7,sla:96,orders:920,revenue:67800,completion:97,cancellations:28,response:"4.1 د",score:91},
    {id:"P004",name:"صيدلية النهدي",type:"Pharmacy",rating:4.5,sla:92,orders:2100,revenue:98400,completion:94,cancellations:45,response:"5.8 د",score:85},
    {id:"P005",name:"مركز النبض",type:"Nursing",rating:4.9,sla:99,orders:340,revenue:42000,completion:100,cancellations:4,response:"2.8 د",score:98},
    {id:"P006",name:"مركز الأشعة",type:"Imaging",rating:3.8,sla:71,orders:180,revenue:28000,completion:78,cancellations:89,response:"12.4 د",score:54},
  ];
  const scoreColor = (s) => s>=90?C.green:s>=70?C.orange:C.red;
  return (
    <div>
      <SH title="🏆 تقييم أداء المزودين" sub="تقرير شامل للأداء الكلي لكل مزود" actions={[<Btn3 key="e" v="ghost" icon="📊">تصدير</Btn3>]}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16}}>
        {providers.sort((a,b)=>b.score-a.score).map((p,rank)=>(
          <Card3 key={p.id} accent={scoreColor(p.score)}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
              <div>
                <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:4}}>
                  <span style={{color:rank===0?C.gold:rank===1?C.muted:rank===2?C.orange:C.dim,fontSize:20}}>
                    {rank===0?"🥇":rank===1?"🥈":rank===2?"🥉":`#${rank+1}`}
                  </span>
                  <span style={{color:C.text,fontWeight:700,fontSize:14}}>{p.name}</span>
                </div>
                <Bd color={C.orange}>{p.type}</Bd>
              </div>
              <div style={{textAlign:"center"}}>
                <div style={{color:scoreColor(p.score),fontSize:28,fontWeight:900,fontFamily:"monospace"}}>{p.score}</div>
                <div style={{color:C.muted,fontSize:10}}>نقاط الأداء</div>
              </div>
            </div>
            {[["⭐ التقييم",`${p.rating}/5`,C.gold],["📊 SLA",`${p.sla}%`,p.sla>=95?C.green:C.orange],["📦 الطلبات",p.orders,C.accent],["💰 الإيرادات",`${(p.revenue/1000).toFixed(0)}k ر`,C.green],["⚡ الاستجابة",p.response,C.teal],["❌ الإلغاءات",p.cancellations,p.cancellations>50?C.red:C.muted]].map(([l,v,co])=>(
              <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${C.border}`}}>
                <span style={{color:C.muted,fontSize:12}}>{l}</span>
                <span style={{color:co,fontFamily:"monospace",fontWeight:700,fontSize:12}}>{v}</span>
              </div>
            ))}
            <div style={{display:"flex",gap:8,marginTop:14}}>
              <Btn3 sm v="primary" style={{flex:1,justifyContent:"center"}}>تقرير كامل</Btn3>
              {p.score<70&&<Btn3 sm v="warning">تحذير</Btn3>}
            </div>
          </Card3>
        ))}
      </div>
    </div>
  );
};

// ── 27. BANNERS & ADS ────────────────────────────────────────
const BannersAds = () => {
  const [modal,setModal]=useState(false);
  const [banners,setBanners]=useState([
    {id:"BN001",title:"عروض رمضان 30%",position:"home_top",status:true,clicks:1420,impressions:28400,ctr:"5%",start:"2025-05-01",end:"2025-06-01",emoji:"🎉"},
    {id:"BN002",title:"خدمة منزلية جديدة",position:"home_middle",status:true,clicks:890,impressions:18200,ctr:"4.9%",start:"2025-05-15",end:"2025-07-01",emoji:"🏠"},
    {id:"BN003",title:"تحاليل بسعر خاص",position:"lab_page",status:false,clicks:320,impressions:9800,ctr:"3.3%",start:"2025-04-01",end:"2025-05-01",emoji:"🧪"},
    {id:"BN004",title:"استشارة أونلاين مجانية",position:"doctor_page",status:true,clicks:2100,impressions:42000,ctr:"5%",start:"2025-05-20",end:"2025-06-30",emoji:"🎥"},
  ]);
  const posL={home_top:"الرئيسية — أعلى",home_middle:"الرئيسية — وسط",lab_page:"صفحة التحاليل",doctor_page:"صفحة الأطباء",pharmacy_page:"صفحة الصيدلية"};
  return (
    <div>
      <SH title="🖼️ البانرات والإعلانات" sub={`${banners.length} بانرات`} actions={[
        <Btn3 key="a" v="success" onClick={()=>setModal(true)} icon="＋">بانر جديد</Btn3>,
        <Btn3 key="e" v="ghost" icon="📊">تقرير الأداء</Btn3>,
      ]}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16,marginBottom:20}}>
        {banners.map(b=>(
          <Card3 key={b.id} accent={b.status?C.green:C.border}>
            <div style={{height:80,background:`linear-gradient(135deg,${C.bg},${C.s2})`,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:40,marginBottom:12}}>{b.emoji}</div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
              <span style={{color:C.text,fontWeight:700,fontSize:14}}>{b.title}</span>
              <Tog value={b.status} onChange={v=>setBanners(prev=>prev.map(bn=>bn.id===b.id?{...bn,status:v}:bn))}/>
            </div>
            <div style={{color:C.muted,fontSize:12,marginBottom:6}}>📍 {posL[b.position]||b.position}</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:12}}>
              {[["👆 نقرات",b.clicks,C.accent],["👁️ مشاهدات",b.impressions,C.purple],["📊 CTR",b.ctr,C.green]].map(([l,v,co])=>(
                <div key={l} style={{background:C.s2,borderRadius:6,padding:"6px 8px",textAlign:"center"}}>
                  <div style={{color:co,fontSize:13,fontWeight:700,fontFamily:"monospace"}}>{typeof v==="number"?v.toLocaleString():v}</div>
                  <div style={{color:C.muted,fontSize:10,marginTop:2}}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{color:C.muted,fontSize:11,marginBottom:10}}>{b.start} → {b.end}</div>
            <div style={{display:"flex",gap:6}}>
              <Btn3 sm v="primary" style={{flex:1,justifyContent:"center"}}>تعديل</Btn3>
              <Btn3 sm v="danger">حذف</Btn3>
            </div>
          </Card3>
        ))}
      </div>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="بانر إعلاني جديد" width={520}>
        <FR label="عنوان البانر" req><Inp placeholder="عروض رمضان 30%" value="" onChange={()=>{}} full/></FR>
        <FR label="الموقع" req><Sel3 options={Object.entries(posL).map(([v,l])=>({v,l}))} value="" onChange={()=>{}}/></FR>
        <FR label="رابط الصورة" req><Inp placeholder="https://..." value="" onChange={()=>{}} full/></FR>
        <FR label="الرابط عند الضغط"><Inp placeholder="https://... (اختياري)" value="" onChange={()=>{}} full/></FR>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <FR label="تاريخ البداية" req><Inp type="date" value="" onChange={()=>{}} full/></FR>
          <FR label="تاريخ الانتهاء" req><Inp type="date" value="" onChange={()=>{}} full/></FR>
        </div>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="success" icon="🖼️">نشر البانر</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 28. REVIEWS & RATINGS ────────────────────────────────────
const ReviewsRatings = () => {
  const [filter,setFilter]=useState("all");
  const reviews=[
    {id:"R001",patient:"أحمد الزهراني",provider:"مستشفى الرحمة",rating:5,comment:"خدمة ممتازة وسريعة جداً — أنصح بها",status:"published",date:"2025-05-26",flagged:false},
    {id:"R002",patient:"سارة العتيبي",provider:"عيادة الشفاء",rating:2,comment:"تأخر كبير في الوصول ولم يُعتذر",status:"published",date:"2025-05-25",flagged:false},
    {id:"R003",patient:"مجهول",provider:"صيدلية الأمل",rating:1,comment:"محتوى مسيء وكلام غير لائق ####",status:"flagged",date:"2025-05-24",flagged:true},
    {id:"R004",patient:"فاطمة الدوسري",provider:"مختبر الدقة",rating:4,comment:"نتائج دقيقة وسريعة",status:"published",date:"2025-05-23",flagged:false},
    {id:"R005",patient:"خالد المطيري",provider:"مركز النبض",rating:5,comment:"ممرضة محترفة ومتعاونة جداً",status:"published",date:"2025-05-22",flagged:false},
  ];
  const filtered=filter==="all"?reviews:filter==="flagged"?reviews.filter(r=>r.flagged):reviews.filter(r=>!r.flagged);
  return (
    <div>
      <SH title="⭐ التقييمات والمراجعات" sub={`${reviews.length} تقييم — ${reviews.filter(r=>r.flagged).length} مُبلَّغ عنها`} actions={[
        <Btn3 key="f" v="warning" icon="🚩">المُبلَّغ عنها ({reviews.filter(r=>r.flagged).length})</Btn3>,
        <Btn3 key="e" v="ghost" icon="📤">تصدير</Btn3>,
      ]}/>
      <div style={{display:"flex",gap:8,marginBottom:20}}>
        {[{v:"all",l:"الكل"},{v:"clean",l:"✅ نظيفة"},{v:"flagged",l:"🚩 مُبلَّغ عنها"}].map(f=>(
          <button key={f.v} onClick={()=>setFilter(f.v)} style={{padding:"7px 18px",borderRadius:8,fontSize:13,fontFamily:"'Cairo',sans-serif",cursor:"pointer",background:filter===f.v?`${C.accent}22`:"transparent",color:filter===f.v?C.accent:C.muted,border:`1px solid ${filter===f.v?`${C.accent}44`:C.border}`}}>{f.l}</button>
        ))}
      </div>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"patient",label:"المريض"},{key:"provider",label:"المزود"},
          {key:"rating",label:"التقييم",render:r=><span style={{color:C.gold}}>{"⭐".repeat(r.rating)} {r.rating}/5</span>},
          {key:"comment",label:"التعليق",render:r=><span style={{color:r.flagged?C.red:C.text,fontSize:12,maxWidth:240,display:"block",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.comment}</span>},
          {key:"status",label:"الحالة",render:r=><Bd color={r.flagged?C.red:C.green}>{r.flagged?"🚩 مُبلَّغ":"منشور ✅"}</Bd>},
          {key:"date",label:"التاريخ"},
        ]} data={filtered} onRowAction={r=><>
          {r.flagged&&<Btn3 sm v="danger">🗑️ حذف</Btn3>}
          <Btn3 sm v="warning">إخفاء</Btn3>
          {r.flagged&&<Btn3 sm v="success">قبول</Btn3>}
          {!r.flagged&&<Btn3 sm v="ghost">تفاصيل</Btn3>}
        </>}/>
      </Card3>
    </div>
  );
};

// ── 29. ALERT RULES ENGINE ───────────────────────────────────
const AlertRulesEngine = () => {
  const [modal,setModal]=useState(false);
  const [rules,setRules]=useState([
    {id:"AR001",name:"تنبيه عدم الإسناد",condition:"order_unassigned > 10min",action:"notify_ops + expand_broadcast",active:true,triggered_today:8},
    {id:"AR002",name:"تقييم منخفض",condition:"provider_rating < 3.5",action:"flag_provider + notify_admin",active:true,triggered_today:2},
    {id:"AR003",name:"إلغاءات متكررة",condition:"patient_cancels > 3/day",action:"flag_patient + notify_ops",active:false,triggered_today:0},
    {id:"AR004",name:"إيراد منخفض",condition:"daily_revenue < 20000",action:"alert_finance",active:true,triggered_today:0},
    {id:"AR005",name:"SLA منخفض",condition:"provider_sla < 80%",action:"warning_email + create_task",active:true,triggered_today:1},
    {id:"AR006",name:"نشاط احتيالي",condition:"fraud_score > 0.8",action:"block_user + alert_security",active:true,triggered_today:3},
  ]);
  return (
    <div>
      <SH title="🔔 محرك قواعد التنبيه" sub="أتمتة التنبيهات بناءً على شروط محددة" actions={[
        <Btn3 key="a" v="success" onClick={()=>setModal(true)} icon="＋">قاعدة جديدة</Btn3>,
      ]}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:20}}>
        <StatCard3 label="قواعد نشطة" value={rules.filter(r=>r.active).length} color={C.green} icon="✅"/>
        <StatCard3 label="تنبيهات اليوم" value={rules.reduce((a,r)=>a+r.triggered_today,0)} color={C.accent} icon="🔔"/>
        <StatCard3 label="قواعد موقوفة" value={rules.filter(r=>!r.active).length} color={C.muted} icon="⏸️"/>
      </div>
      <Card3>
        <Tbl cols={[
          {key:"id",label:"ID",render:r=><span style={{color:C.muted,fontFamily:"monospace",fontSize:11}}>{r.id}</span>},
          {key:"name",label:"اسم القاعدة",render:r=><span style={{color:C.text,fontWeight:700}}>{r.name}</span>},
          {key:"condition",label:"الشرط",render:r=><span style={{color:C.teal,fontFamily:"monospace",fontSize:12}}>{r.condition}</span>},
          {key:"action",label:"الإجراء",render:r=><span style={{color:C.purple,fontSize:12}}>{r.action}</span>},
          {key:"triggered_today",label:"أُطلق اليوم",render:r=><Bd color={r.triggered_today>0?C.orange:C.muted}>{r.triggered_today}</Bd>},
          {key:"active",label:"مفعّل",render:r=><Tog value={r.active} onChange={v=>setRules(prev=>prev.map(rl=>rl.id===r.id?{...rl,active:v}:rl))}/>},
        ]} data={rules} onRowAction={()=><><Btn3 sm v="primary">تعديل</Btn3><Btn3 sm v="danger">حذف</Btn3></>}/>
      </Card3>
      <Modal3 open={modal} onClose={()=>setModal(false)} title="قاعدة تنبيه جديدة" width={520}>
        <FR label="اسم القاعدة" req><Inp placeholder="تنبيه عدم الإسناد" value="" onChange={()=>{}} full/></FR>
        <FR label="حدث التشغيل" req><Sel3 options={["order_unassigned","provider_low_sla","patient_cancels","fraud_detected","revenue_low","provider_low_rating","contract_expiry","license_expiry"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          <FR label="المشغّل (قيمة)"><Inp type="number" placeholder="10" value="" onChange={()=>{}} full/></FR>
          <FR label="الوحدة"><Sel3 options={["دقائق","عدد","نسبة مئوية","ريال","أيام"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        </div>
        <FR label="الإجراء عند التشغيل" req><Sel3 options={["notify_ops","notify_admin","notify_finance","flag_provider","flag_patient","block_user","create_task","send_email","expand_broadcast"].map(o=>({v:o,l:o}))} value="" onChange={()=>{}}/></FR>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:16}}>
          <Btn3 v="ghost" onClick={()=>setModal(false)}>إلغاء</Btn3>
          <Btn3 v="success" icon="✅">حفظ القاعدة</Btn3>
        </div>
      </Modal3>
    </div>
  );
};

// ── 30. MAP & HEATMAP ────────────────────────────────────────
const MapHeatmap = () => {
  const [filter,setFilter]=useState("all");
  const providers=[
    {id:"P001",name:"مستشفى الرحمة",type:"Hospital",area:"الرياض - الياسمين",available:true,active_orders:12,emoji:"🏥"},
    {id:"P003",name:"مختبر الدقة",type:"Lab",area:"الدمام - الشاطئ",available:true,active_orders:8,emoji:"🧪"},
    {id:"P004",name:"صيدلية النهدي",type:"Pharmacy",area:"الرياض - الياسمين",available:true,active_orders:24,emoji:"💊"},
    {id:"P005",name:"مركز النبض",type:"Nursing",area:"الرياض",available:true,active_orders:3,emoji:"💉"},
    {id:"P002",name:"د. سارة العمري",type:"Doctor",area:"جدة - الحمراء",available:false,active_orders:0,emoji:"👨‍⚕️"},
    {id:"P006",name:"مركز الأشعة",type:"Imaging",area:"جدة - النزهة",available:false,active_orders:0,emoji:"📡"},
  ];
  const cities=[{name:"الرياض",orders:617,providers:180,lat:"24.7",lng:"46.6"},{name:"جدة",orders:360,providers:98,lat:"21.5",lng:"39.2"},{name:"الدمام",orders:154,providers:42,lat:"26.4",lng:"50.1"},{name:"مكة",orders:103,providers:28,lat:"21.4",lng:"39.8"},{name:"المدينة",orders:51,providers:14,lat:"24.5",lng:"39.6"}];
  return (
    <div>
      <SH title="🗺️ الخريطة الحرارية والتوزيع الجغرافي" sub="عرض المزودين والطلبات على الخريطة" actions={[
        <Btn3 key="r" v="primary" icon="🔄">تحديث</Btn3>,
        <Btn3 key="e" v="ghost" icon="📊">تصدير</Btn3>,
      ]}/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 320px",gap:20}}>
        {/* Map Simulation */}
        <Card3 style={{minHeight:480}}>
          <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
            {["all","Hospital","Lab","Pharmacy","Nursing","Doctor","Imaging"].map(f=>(
              <button key={f} onClick={()=>setFilter(f)} style={{padding:"5px 14px",borderRadius:8,fontSize:12,fontFamily:"'Cairo',sans-serif",cursor:"pointer",background:filter===f?`${C.accent}22`:"transparent",color:filter===f?C.accent:C.muted,border:`1px solid ${filter===f?`${C.accent}44`:C.border}`}}>{f==="all"?"الكل":f}</button>
            ))}
          </div>
          <div style={{background:`repeating-linear-gradient(0deg,${C.bg} 0,${C.bg} 39px,${C.border} 40px),repeating-linear-gradient(90deg,${C.bg} 0,${C.bg} 39px,${C.border} 40px)`,borderRadius:10,minHeight:380,position:"relative",display:"flex",alignItems:"center",justifyContent:"center",flexWrap:"wrap",gap:20,padding:20}}>
            <style>{`@keyframes mapPulse{0%,100%{box-shadow:0 0 0 0 rgba(0,184,230,.6)}70%{box-shadow:0 0 0 16px transparent}}`}</style>
            {providers.filter(p=>filter==="all"||p.type===filter).map(p=>(
              <div key={p.id} style={{position:"relative",display:"inline-flex",flexDirection:"column",alignItems:"center",gap:4}}>
                <div style={{width:50,height:50,borderRadius:"50%",background:p.available?`${C.accent}33`:`${C.red}33`,border:`2px solid ${p.available?C.accent:C.red}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,cursor:"pointer",animation:p.available&&p.active_orders>0?"mapPulse 2s infinite":undefined}}>
                  {p.emoji}
                </div>
                {p.active_orders>0&&<div style={{position:"absolute",top:-4,right:-4,background:C.accent,color:"#000",borderRadius:"50%",width:18,height:18,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:900}}>{p.active_orders}</div>}
                <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:6,padding:"2px 8px",fontSize:10,color:C.text,whiteSpace:"nowrap",maxWidth:120,overflow:"hidden",textOverflow:"ellipsis"}}>{p.name}</div>
                <Bd color={p.available?C.green:C.red}>{p.available?"متاح":"غير متاح"}</Bd>
              </div>
            ))}
            <div style={{position:"absolute",bottom:10,left:10,color:C.muted,fontSize:11}}>🗺️ خريطة تفاعلية — يتطلب Google Maps API للإنتاج</div>
          </div>
        </Card3>
        {/* City Stats */}
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <Card3>
            <h3 style={{color:C.text,margin:"0 0 14px",fontSize:14,fontWeight:700}}>📊 توزيع الطلبات بالمدن</h3>
            {cities.map(city=>(
              <div key={city.name} style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{color:C.text,fontSize:13,fontWeight:600}}>{city.name}</span>
                  <div style={{display:"flex",gap:8}}>
                    <Bd color={C.accent}>{city.orders} طلب</Bd>
                    <Bd color={C.purple}>{city.providers} مزود</Bd>
                  </div>
                </div>
                <div style={{width:"100%",height:6,background:C.border,borderRadius:3}}>
                  <div style={{width:`${city.orders/617*100}%`,height:"100%",background:`linear-gradient(90deg,${C.accent},${C.purple})`,borderRadius:3}}/>
                </div>
              </div>
            ))}
          </Card3>
          <Card3 accent={C.green}>
            <h3 style={{color:C.green,margin:"0 0 12px",fontSize:14,fontWeight:700}}>🟢 متاحون الآن</h3>
            {providers.filter(p=>p.available).map(p=>(
              <div key={p.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:`1px solid ${C.border}`}}>
                <div style={{display:"flex",gap:6,alignItems:"center"}}>
                  <span style={{fontSize:16}}>{p.emoji}</span>
                  <span style={{color:C.text,fontSize:12}}>{p.name}</span>
                </div>
                <Bd color={p.active_orders>0?C.accent:C.muted}>{p.active_orders} طلب نشط</Bd>
              </div>
            ))}
          </Card3>
          <Card3 accent={C.red}>
            <h3 style={{color:C.red,margin:"0 0 12px",fontSize:14,fontWeight:700}}>🔴 غير متاحين</h3>
            {providers.filter(p=>!p.available).map(p=>(
              <div key={p.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:`1px solid ${C.border}`}}>
                <div style={{display:"flex",gap:6,alignItems:"center"}}>
                  <span style={{fontSize:16}}>{p.emoji}</span>
                  <span style={{color:C.text,fontSize:12}}>{p.name}</span>
                </div>
                <Btn3 sm v="primary">تفعيل قسري</Btn3>
              </div>
            ))}
          </Card3>
        </div>
      </div>
    </div>
  );
};

// ── 31. BROADCAST CONFIG ─────────────────────────────────────
const BroadcastConfig = () => {
  const [config,setConfig]=useState({radius_1:4,wait_1:3,radius_2:6,wait_2:3,radius_3:8,wait_3:5,admin_notify_on_fail:true,auto_assign_on_timeout:false,max_attempts:3});
  return (
    <div>
      <SH title="📡 إعدادات نظام البرودكاست" sub="تحكم في قواعد وحدود البرودكاست الجغرافي" actions={[<Btn3 key="s" v="success" icon="💾">حفظ الإعدادات</Btn3>]}/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        <Card3>
          <h3 style={{color:C.teal,margin:"0 0 18px",fontSize:15,fontWeight:700}}>📍 مراحل التوسع الجغرافي</h3>
          <div style={{marginBottom:20,padding:14,background:`${C.teal}0a`,border:`1px solid ${C.teal}33`,borderRadius:10}}>
            <div style={{color:C.teal,fontSize:12,fontWeight:700,marginBottom:4}}>كيف يعمل البرودكاست:</div>
            <div style={{color:C.muted,fontSize:12,lineHeight:1.8}}>
              عند إنشاء طلب ← يُرسل للمزودين في النطاق الأول ← إذا لم يقبل أحد خلال المدة ← يتوسع للنطاق الثاني ← وهكذا
            </div>
          </div>
          {[{n:"المرحلة الأولى",r:"radius_1",w:"wait_1"},{n:"المرحلة الثانية",r:"radius_2",w:"wait_2"},{n:"المرحلة الثالثة",r:"radius_3",w:"wait_3"}].map((stage,i)=>(
            <div key={stage.n} style={{display:"flex",gap:12,alignItems:"center",marginBottom:14,padding:12,background:C.s2,borderRadius:10}}>
              <div style={{width:32,height:32,borderRadius:"50%",background:`${[C.green,C.orange,C.red][i]}22`,border:`2px solid ${[C.green,C.orange,C.red][i]}`,display:"flex",alignItems:"center",justifyContent:"center",color:[C.green,C.orange,C.red][i],fontWeight:900,fontSize:14,flexShrink:0}}>{i+1}</div>
              <div style={{flex:1}}>
                <div style={{color:C.text,fontSize:13,fontWeight:600,marginBottom:8}}>{stage.n}</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                  <div>
                    <label style={{display:"block",color:C.muted,fontSize:10,marginBottom:4}}>النطاق (كم)</label>
                    <input type="number" value={config[stage.r]} onChange={e=>setConfig(prev=>({...prev,[stage.r]:e.target.value}))} style={{width:"100%",background:C.bg,border:`1px solid ${C.border}`,color:C.teal,borderRadius:6,padding:"5px 8px",fontSize:13,fontFamily:"monospace",outline:"none"}}/>
                  </div>
                  <div>
                    <label style={{display:"block",color:C.muted,fontSize:10,marginBottom:4}}>مدة الانتظار (دقيقة)</label>
                    <input type="number" value={config[stage.w]} onChange={e=>setConfig(prev=>({...prev,[stage.w]:e.target.value}))} style={{width:"100%",background:C.bg,border:`1px solid ${C.border}`,color:C.orange,borderRadius:6,padding:"5px 8px",fontSize:13,fontFamily:"monospace",outline:"none"}}/>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Card3>
        <Card3>
          <h3 style={{color:C.text,margin:"0 0 18px",fontSize:15,fontWeight:700}}>⚙️ إعدادات متقدمة</h3>
          {[{label:"أقصى عدد محاولات برودكاست",key:"max_attempts",type:"number"}].map(f=>(
            <div key={f.key} style={{marginBottom:16}}>
              <label style={{display:"block",color:C.muted,fontSize:11,fontWeight:700,marginBottom:6}}>{f.label}</label>
              <input type={f.type} value={config[f.key]} onChange={e=>setConfig(prev=>({...prev,[f.key]:e.target.value}))} style={{width:"100%",background:C.s2,border:`1px solid ${C.border}`,color:C.text,borderRadius:8,padding:"10px 14px",fontSize:13,fontFamily:"'Cairo',sans-serif",outline:"none",boxSizing:"border-box"}}/>
            </div>
          ))}
          <Divider3/>
          {[{key:"admin_notify_on_fail",label:"إشعار الأدمن عند فشل البرودكاست",desc:"يُرسل تنبيهاً للأدمن عند وصول النطاق الأقصى بدون قبول"},{key:"auto_assign_on_timeout",label:"إسناد تلقائي عند انتهاء المدة",desc:"يُسند الطلب تلقائياً لأقرب مزود حتى لو لم يقبل"}].map(opt=>(
            <div key={opt.key} style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",padding:"12px 0",borderBottom:`1px solid ${C.border}`}}>
              <div>
                <div style={{color:C.text,fontSize:13,fontWeight:600,marginBottom:4}}>{opt.label}</div>
                <div style={{color:C.muted,fontSize:12,lineHeight:1.5}}>{opt.desc}</div>
              </div>
              <Tog value={config[opt.key]} onChange={v=>setConfig(prev=>({...prev,[opt.key]:v}))}/>
            </div>
          ))}
          <div style={{background:`${C.orange}0a`,border:`1px solid ${C.orange}33`,borderRadius:10,padding:14,marginTop:16}}>
            <div style={{color:C.orange,fontSize:13,fontWeight:700,marginBottom:6}}>📊 إحصائيات البرودكاست اليوم</div>
            {[["طلبات قُبلت في النطاق الأول","84%"],["طلبات احتاجت توسعاً","14%"],["طلبات فشلت","2%"]].map(([l,v])=>(
              <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"4px 0"}}>
                <span style={{color:C.muted,fontSize:12}}>{l}</span>
                <span style={{color:C.orange,fontFamily:"monospace",fontWeight:700}}>{v}</span>
              </div>
            ))}
          </div>
        </Card3>
      </div>
    </div>
  );
};

// ============================================================
// COMPLETE RENDER MAP — أضف هذا لـ renderPage() في Part1
// ============================================================
// استبدل PlaceholderPage في Part1 بهذه الصفحات:
//
// "doctors":           <DoctorsPage />,
// "family-cards":      <FamilyCards />,
// "wallet-tx":         <WalletTx />,
// "blacklist":         <BlacklistPage />,
// "fraud":             <FraudDetection />,
// "orders":            <OrdersPage />,
// "appointments":      <AppointmentsPage />,
// "waitlist":          <WaitlistPage />,
// "referrals":         <ReferralsPage />,
// "chat":              <ChatControl />,
// "pharmacy-orders":   <PharmacyOrders />,
// "lab-results":       <LabResultsMonitor />,
// "complaints":        <ComplaintsPage />,
// "task-manager":      <TaskManager />,
// "services":          <ServicesCatalog />,
// "imaging":           <ImagingServices />,
// "bulk-upload":       <BulkUpload />,
// "insurance":         <InsuranceCompanies />,
// "commissions":       <CommissionsPage />,
// "refunds":           <RefundsPage />,
// "coupons":           <CouponsPage />,
// "contracts":         <ContractsPage />,
// "provider-docs":     <ProviderDocs />,
// "sla-monitor":       <SLAMonitor />,
// "shifts":            <ShiftsSchedules />,
// "scorecard":         <ProviderScorecard />,
// "banners":           <BannersAds />,
// "reviews":           <ReviewsRatings />,
// "alert-rules":       <AlertRulesEngine />,
// "map-heatmap":       <MapHeatmap />,
// "broadcast-config":  <BroadcastConfig />,
// ============================================================
// LOYALTY & DISCOUNTS — Admin Control (3 شاشات)
// ============================================================

// ── 1. LOYALTY POINTS ─────────────────────────────────────────
const LoyaltyPointsPage = () => {
  const [cfg, setCfg] = useState(MOCK.loyalty_config);
  const [editRuleId, setEditRuleId] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [manualOpen, setManualOpen] = useState(false);
  const [manualForm, setManualForm] = useState({ user_id:"", points:"", reason:"" });
  const [filter, setFilter] = useState("all"); // all|earn|redeem|expire|manual

  const setRule = (id, patch) => setCfg(c => ({ ...c, earn_rules: c.earn_rules.map(r => r.id===id ? { ...r, ...patch } : r) }));
  const filteredTx = MOCK.points_transactions.filter(t => filter==="all" || (filter==="manual" ? t.source==="admin" : t.type===filter));

  return (
    <div>
      <SectionHeader icon="✨" title="نظام النبضات (الولاء)" subtitle="تحكم كامل في كسب واستبدال النقاط — كل تغيير يُسجَّل في Audit Log" />

      {/* Master toggle */}
      <Card style={{ marginBottom:18, borderColor: cfg.enabled ? T.green+"66" : T.red+"66" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:14 }}>
          <div>
            <div style={{ fontSize:14, fontWeight:900, color: cfg.enabled ? T.green : T.red, marginBottom:4 }}>
              {cfg.enabled ? "✅ النظام نشط" : "⛔ النظام موقوف"}
            </div>
            <div style={{ fontSize:12, color:T.textMuted }}>
              عند الإيقاف: لن يكسب العملاء نقاطاً ولن يستطيعوا استبدال نقاطهم — الرصيد محفوظ.
            </div>
          </div>
          <Toggle value={cfg.enabled} onChange={v=>setCfg(c=>({...c, enabled:v}))} label={cfg.enabled?"إيقاف النظام":"تفعيل النظام"} />
        </div>
      </Card>

      {/* KPIs */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))", gap:14, marginBottom:18 }}>
        <StatCard icon="💎" label="نقاط مُصدرة كلياً" value={cfg.issued_total.toLocaleString("ar-SA")} color={T.accent} />
        <StatCard icon="🔄" label="نقاط مُستبدلة"     value={cfg.redeemed_total.toLocaleString("ar-SA")} color={T.green} />
        <StatCard icon="👥" label="عملاء نشطون"       value={cfg.active_users.toLocaleString("ar-SA")} color={T.purple} />
        <StatCard icon="📊" label="متوسط الرصيد"      value={`${cfg.avg_balance} نبضة`} color={T.gold} />
      </div>

      {/* Earn rules */}
      <Card style={{ marginBottom:18 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <div>
            <div style={{ fontSize:14, fontWeight:800, color:T.text }}>قواعد الكسب — كم نقطة لكل ريال؟</div>
            <div style={{ fontSize:11, color:T.textMuted, marginTop:3 }}>مثال: 2 نقطة/ريال على الكشف العيادي = طلب بـ 250 ر يكسب 500 نبضة</div>
          </div>
        </div>
        <Table headers={["الخدمة","نقاط/ريال","النشاط","ملاحظات","إجراء"]}>
          {cfg.earn_rules.map(r => (
            <tr key={r.id}>
              <td style={{ padding:14, fontSize:12, color:T.text, fontWeight:700 }}>{r.service}</td>
              <td style={{ padding:14 }}>
                {editRuleId===r.id ? (
                  <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                    <input type="number" step="0.1" value={editValue} onChange={e=>setEditValue(e.target.value)} style={{ width:80, background:T.surface2, border:`1px solid ${T.accent}`, color:T.text, borderRadius:6, padding:"4px 8px", fontFamily:"'Cairo',sans-serif", fontSize:12 }} />
                    <Btn variant="success" small onClick={()=>{ setRule(r.id, { points_per_sar: parseFloat(editValue) || 0 }); setEditRuleId(null); }} icon="✓" />
                    <Btn variant="ghost" small onClick={()=>setEditRuleId(null)} icon="✕" />
                  </div>
                ) : (
                  <span style={{ color:T.accent, fontWeight:900, fontFamily:"monospace", fontSize:14, cursor:"pointer" }} onClick={()=>{ setEditRuleId(r.id); setEditValue(String(r.points_per_sar)); }}>
                    {r.points_per_sar} ✎
                  </span>
                )}
              </td>
              <td style={{ padding:14 }}><Toggle value={r.active} onChange={v=>setRule(r.id, { active:v })} /></td>
              <td style={{ padding:14, fontSize:12, color:T.textMuted }}>{r.note}</td>
              <td style={{ padding:14 }}>
                <Btn variant="ghost" small onClick={()=>{ setEditRuleId(r.id); setEditValue(String(r.points_per_sar)); }} icon="✎">تعديل</Btn>
              </td>
            </tr>
          ))}
        </Table>
      </Card>

      {/* Redemption */}
      <Card style={{ marginBottom:18 }}>
        <div style={{ fontSize:14, fontWeight:800, color:T.text, marginBottom:14 }}>قيمة الاستبدال — كم ريال تساوي النقطة الواحدة؟</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap:14 }}>
          <FormRow label="قيمة النقطة (ريال)">
            <Input type="number" step="0.001" value={cfg.redemption_rate_sar_per_point} onChange={v=>setCfg(c=>({...c, redemption_rate_sar_per_point: parseFloat(v) || 0}))} />
            <div style={{ fontSize:11, color:T.gold, marginTop:6 }}>مثال: 200 نبضة × {cfg.redemption_rate_sar_per_point} = <b>{(200 * cfg.redemption_rate_sar_per_point).toFixed(2)} ر</b></div>
          </FormRow>
          <FormRow label="الحد الأدنى للاستبدال (نقطة)">
            <Input type="number" value={cfg.min_points_to_redeem} onChange={v=>setCfg(c=>({...c, min_points_to_redeem: parseInt(v) || 0}))} />
            <div style={{ fontSize:11, color:T.textMuted, marginTop:6 }}>لا يمكن استبدال أقل من هذا</div>
          </FormRow>
          <FormRow label="أقصى نسبة استبدال/طلب (%)">
            <Input type="number" value={cfg.max_redemption_percent_per_order} onChange={v=>setCfg(c=>({...c, max_redemption_percent_per_order: parseInt(v) || 0}))} />
            <div style={{ fontSize:11, color:T.textMuted, marginTop:6 }}>أقصى خصم من النقاط = نسبة من قيمة الطلب</div>
          </FormRow>
          <FormRow label="انتهاء النقاط (شهور)">
            <Input type="number" value={cfg.points_expiry_months} onChange={v=>setCfg(c=>({...c, points_expiry_months: parseInt(v) || 0}))} />
            <div style={{ fontSize:11, color:T.textMuted, marginTop:6 }}>0 = لا تنتهي أبداً</div>
          </FormRow>
        </div>
      </Card>

      {/* Bonuses */}
      <Card style={{ marginBottom:18 }}>
        <div style={{ fontSize:14, fontWeight:800, color:T.text, marginBottom:14 }}>المكافآت الخاصة (Bonus Points)</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))", gap:14 }}>
          <FormRow label="🎉 مكافأة أول طلب">
            <Input type="number" value={cfg.first_order_bonus_points} onChange={v=>setCfg(c=>({...c, first_order_bonus_points: parseInt(v) || 0}))} />
          </FormRow>
          <FormRow label="🤝 دعوة صديق (Referral)">
            <Input type="number" value={cfg.referral_bonus_points} onChange={v=>setCfg(c=>({...c, referral_bonus_points: parseInt(v) || 0}))} />
          </FormRow>
          <FormRow label="⭐ تقييم 5 نجوم">
            <Input type="number" value={cfg.review_bonus_points} onChange={v=>setCfg(c=>({...c, review_bonus_points: parseInt(v) || 0}))} />
          </FormRow>
          <FormRow label="🎂 عيد ميلاد العميل">
            <Input type="number" value={cfg.birthday_bonus_points} onChange={v=>setCfg(c=>({...c, birthday_bonus_points: parseInt(v) || 0}))} />
          </FormRow>
        </div>
      </Card>

      {/* Transactions log */}
      <Card>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14, flexWrap:"wrap", gap:10 }}>
          <div>
            <div style={{ fontSize:14, fontWeight:800, color:T.text }}>سجل حركات النقاط</div>
            <div style={{ fontSize:11, color:T.textMuted, marginTop:3 }}>كل عملية كسب/استبدال/إنتهاء + إجراءات Admin اليدوية</div>
          </div>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            {[{k:"all",l:"الكل"},{k:"earn",l:"كسب"},{k:"redeem",l:"استبدال"},{k:"expire",l:"انتهاء"},{k:"manual",l:"Admin"}].map(x=>(
              <Btn key={x.k} variant={filter===x.k?"accent":"ghost"} small onClick={()=>setFilter(x.k)}>{x.l}</Btn>
            ))}
            <Btn variant="purple" small onClick={()=>setManualOpen(true)} icon="➕">إضافة/خصم يدوي</Btn>
          </div>
        </div>
        <Table headers={["المستخدم","النوع","النقاط","الرصيد بعد","السبب","الوقت"]}>
          {filteredTx.map(t => {
            const color = t.type==="earn" ? T.green : t.type==="redeem" ? T.gold : t.type==="expire" ? T.red : T.purple;
            const sign = t.points > 0 ? "+" : "";
            const label = { earn:"كسب", redeem:"استبدال", expire:"انتهاء", manual_credit:"يدوي" }[t.type] || t.type;
            return (
              <tr key={t.id}>
                <td style={{ padding:14, fontSize:12, color:T.text, fontWeight:700 }}>{t.user_name}</td>
                <td style={{ padding:14 }}><Badge color={color}>{label}</Badge></td>
                <td style={{ padding:14, fontSize:13, fontWeight:900, color, fontFamily:"monospace" }}>{sign}{t.points}</td>
                <td style={{ padding:14, fontSize:12, color:T.textMuted, fontFamily:"monospace" }}>{t.balance_after}</td>
                <td style={{ padding:14, fontSize:11, color:T.textMuted }}>{t.reason}{t.admin ? <span style={{ color:T.purple, marginRight:6 }}> · بواسطة {t.admin}</span> : null}</td>
                <td style={{ padding:14, fontSize:11, color:T.textMuted, fontFamily:"monospace" }}>{new Date(t.created_at).toLocaleString("ar-SA")}</td>
              </tr>
            );
          })}
        </Table>
      </Card>

      {/* Manual credit/debit modal */}
      <Modal open={manualOpen} onClose={()=>setManualOpen(false)} title="➕ إضافة / خصم نقاط يدوياً" width={560}>
        <div style={{ background:`${T.gold}11`, border:`1px solid ${T.gold}33`, borderRadius:10, padding:"10px 14px", marginBottom:14, fontSize:12, color:T.gold }}>
          ⚠️ هذه عملية حساسة — ستُسجَّل في Audit Log باسمك وسبب التعديل.
        </div>
        <FormRow label="ID المستخدم (مثال: U001)">
          <Input value={manualForm.user_id} onChange={v=>setManualForm(f=>({...f, user_id:v}))} placeholder="U001" full />
        </FormRow>
        <FormRow label="عدد النقاط (موجب=إضافة، سالب=خصم)">
          <Input type="number" value={manualForm.points} onChange={v=>setManualForm(f=>({...f, points:v}))} placeholder="+200 أو -100" full />
        </FormRow>
        <FormRow label="السبب (إجباري)">
          <Textarea value={manualForm.reason} onChange={v=>setManualForm(f=>({...f, reason:v}))} rows={3} placeholder="تعويض عن مشكلة في الخدمة..." full />
        </FormRow>
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end", marginTop:18 }}>
          <Btn variant="ghost" onClick={()=>setManualOpen(false)}>إلغاء</Btn>
          <Btn variant="success" onClick={()=>{ if(!manualForm.user_id || !manualForm.points || !manualForm.reason) return; alert(`تم: ${manualForm.user_id} ${manualForm.points} نبضة`); setManualOpen(false); setManualForm({ user_id:"", points:"", reason:"" }); }} icon="✓">تنفيذ</Btn>
        </div>
      </Modal>
    </div>
  );
};

// ── 2. FREE DELIVERY RULES ────────────────────────────────────
const DeliveryRulesPage = () => {
  const [data, setData] = useState(MOCK.delivery_rules);
  const [editOpen, setEditOpen] = useState(false);
  const [editRule, setEditRule] = useState(null);

  const toggleRule = (id) => setData(d => ({ ...d, rules: d.rules.map(r => r.id===id ? { ...r, active: !r.active } : r) }));
  const saveRule = () => {
    setData(d => ({ ...d, rules: d.rules.map(r => r.id===editRule.id ? editRule : r) }));
    setEditOpen(false);
    setEditRule(null);
  };
  const addRule = () => {
    const newR = { id:`DR${Math.random().toString(36).slice(2,7).toUpperCase()}`, name:"قاعدة جديدة", target_type:"order_amount", active:false, min_order_sar:100, service_types:["all"], cities:["all"], note:"" };
    setEditRule(newR);
    setData(d => ({ ...d, rules: [...d.rules, newR] }));
    setEditOpen(true);
  };
  const deleteRule = (id) => { if(window.confirm("حذف القاعدة؟")) setData(d => ({ ...d, rules: d.rules.filter(r => r.id!==id) })); };

  const targetLabel = (t) => ({ first_order:"أول طلب", order_amount:"بناءً على المبلغ", city_service:"مدينة + خدمة", vip_users:"عملاء VIP", seasonal:"موسمي" }[t] || t);

  return (
    <div>
      <SectionHeader icon="🚚" title="قواعد التوصيل المجاني" subtitle="تحكم بمتى وكيف يحصل العميل على توصيل مجاني" />

      {/* Master toggle + base fees */}
      <Card style={{ marginBottom:18, borderColor: data.free_delivery_enabled ? T.green+"66" : T.red+"66" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:14, marginBottom:14 }}>
          <div>
            <div style={{ fontSize:14, fontWeight:900, color: data.free_delivery_enabled ? T.green : T.red }}>
              {data.free_delivery_enabled ? "✅ التوصيل المجاني نشط" : "⛔ التوصيل المجاني موقوف"}
            </div>
            <div style={{ fontSize:12, color:T.textMuted, marginTop:4 }}>كل القواعد أدناه تُتجاهَل عند الإيقاف</div>
          </div>
          <Toggle value={data.free_delivery_enabled} onChange={v=>setData(d=>({...d, free_delivery_enabled:v}))} label={data.free_delivery_enabled?"إيقاف":"تفعيل"} />
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap:14 }}>
          <FormRow label="رسوم التوصيل العادية (ر)">
            <Input type="number" value={data.base_delivery_fee_sar} onChange={v=>setData(d=>({...d, base_delivery_fee_sar: parseFloat(v) || 0}))} />
          </FormRow>
          <FormRow label="رسوم التوصيل السريع/Rush (ر)">
            <Input type="number" value={data.rush_delivery_fee_sar} onChange={v=>setData(d=>({...d, rush_delivery_fee_sar: parseFloat(v) || 0}))} />
          </FormRow>
          <FormRow label="الحد الأدنى لأي طلب (ر)">
            <Input type="number" value={data.global_min_order_sar} onChange={v=>setData(d=>({...d, global_min_order_sar: parseFloat(v) || 0}))} />
          </FormRow>
        </div>
      </Card>

      {/* Rules table */}
      <Card>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <div style={{ fontSize:14, fontWeight:800, color:T.text }}>قواعد التوصيل المجاني ({data.rules.length})</div>
          <Btn variant="accent" onClick={addRule} icon="➕">قاعدة جديدة</Btn>
        </div>
        <Table headers={["القاعدة","النوع","الحد الأدنى","الخدمات","المدن","النشاط","إجراءات"]}>
          {data.rules.map(r => (
            <tr key={r.id}>
              <td style={{ padding:14, fontSize:12, color:T.text, fontWeight:700 }}>
                {r.name}
                {r.note && <div style={{ fontSize:11, color:T.textMuted, marginTop:2 }}>{r.note}</div>}
              </td>
              <td style={{ padding:14 }}><Badge color={T.purple}>{targetLabel(r.target_type)}</Badge></td>
              <td style={{ padding:14, fontSize:12, color:T.gold, fontFamily:"monospace" }}>{r.min_order_sar} ر</td>
              <td style={{ padding:14, fontSize:11, color:T.textMuted }}>{r.service_types.join("، ")}</td>
              <td style={{ padding:14, fontSize:11, color:T.textMuted }}>{r.cities.join("، ")}</td>
              <td style={{ padding:14 }}><Toggle value={r.active} onChange={()=>toggleRule(r.id)} /></td>
              <td style={{ padding:14 }}>
                <div style={{ display:"flex", gap:6 }}>
                  <Btn variant="ghost" small onClick={()=>{ setEditRule({...r}); setEditOpen(true); }} icon="✎" />
                  <Btn variant="danger" small onClick={()=>deleteRule(r.id)} icon="🗑️" />
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Card>

      {/* Edit modal */}
      <Modal open={editOpen && editRule} onClose={()=>{setEditOpen(false); setEditRule(null);}} title="✎ تعديل قاعدة التوصيل" width={620}>
        {editRule && (
          <>
            <FormRow label="اسم القاعدة"><Input value={editRule.name} onChange={v=>setEditRule({...editRule, name:v})} full /></FormRow>
            <FormRow label="نوع القاعدة">
              <Sel value={editRule.target_type} onChange={v=>setEditRule({...editRule, target_type:v})} options={[
                { value:"first_order",  label:"أول طلب" },
                { value:"order_amount", label:"بناءً على المبلغ" },
                { value:"city_service", label:"مدينة + خدمة معينة" },
                { value:"vip_users",    label:"عملاء VIP" },
                { value:"seasonal",     label:"موسمي (له تاريخ بداية ونهاية)" },
              ]} full />
            </FormRow>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
              <FormRow label="الحد الأدنى للطلب (ر)"><Input type="number" value={editRule.min_order_sar} onChange={v=>setEditRule({...editRule, min_order_sar: parseFloat(v) || 0})} /></FormRow>
              <FormRow label="الخدمات (مفصولة بفاصلة، أو all)"><Input value={editRule.service_types.join(",")} onChange={v=>setEditRule({...editRule, service_types: v.split(",").map(x=>x.trim())})} /></FormRow>
            </div>
            <FormRow label="المدن (مفصولة بفاصلة، أو all)"><Input value={editRule.cities.join(",")} onChange={v=>setEditRule({...editRule, cities: v.split(",").map(x=>x.trim())})} full /></FormRow>
            {editRule.target_type==="seasonal" && (
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <FormRow label="من تاريخ"><Input type="date" value={editRule.valid_from||""} onChange={v=>setEditRule({...editRule, valid_from:v})} /></FormRow>
                <FormRow label="إلى تاريخ"><Input type="date" value={editRule.valid_to||""} onChange={v=>setEditRule({...editRule, valid_to:v})} /></FormRow>
              </div>
            )}
            <FormRow label="ملاحظة"><Textarea value={editRule.note} onChange={v=>setEditRule({...editRule, note:v})} rows={2} full /></FormRow>
            <div style={{ display:"flex", gap:10, justifyContent:"flex-end", marginTop:18 }}>
              <Btn variant="ghost" onClick={()=>{setEditOpen(false); setEditRule(null);}}>إلغاء</Btn>
              <Btn variant="success" onClick={saveRule} icon="✓">حفظ</Btn>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
};

// ── 3. PROMOTIONS & DISCOUNTS ─────────────────────────────────
const PromotionsPage = () => {
  const [data, setData] = useState(MOCK.promotions);
  const [editOpen, setEditOpen] = useState(false);
  const [editP, setEditP] = useState(null);
  const [filter, setFilter] = useState("all"); // all|active|inactive

  const filtered = data.filter(p => filter==="all" || (filter==="active" ? p.active : !p.active));

  const togglePromo = (id) => setData(d => d.map(p => p.id===id ? { ...p, active: !p.active } : p));
  const savePromo = () => { setData(d => d.map(p => p.id===editP.id ? editP : p)); setEditOpen(false); setEditP(null); };
  const addPromo = () => {
    const newP = { id:`PR${Math.random().toString(36).slice(2,7).toUpperCase()}`, name:"عرض جديد", type:"percent", value:10, scope_type:"all", scope:["all"], min_order_sar:100, max_discount_sar:50, applies_to_users:"all", valid_from:new Date().toISOString().slice(0,10), valid_to:"", active:false, banner_id:null, uses:0, savings_total_sar:0, stackable_with_coupons:false, auto_apply:true };
    setEditP(newP);
    setData(d => [...d, newP]);
    setEditOpen(true);
  };
  const deletePromo = (id) => { if(window.confirm("حذف العرض؟")) setData(d => d.filter(p => p.id!==id)); };

  return (
    <div>
      <SectionHeader icon="🎁" title="العروض والخصومات العامة" subtitle="خصومات تلقائية على خدمات/فئات/مدن — تختلف عن الكوبونات (لا تحتاج كود من العميل)" />

      {/* KPIs */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))", gap:14, marginBottom:18 }}>
        <StatCard icon="🎁" label="عروض إجمالاً"   value={data.length} color={T.purple} />
        <StatCard icon="✅" label="نشطة الآن"      value={data.filter(p=>p.active).length} color={T.green} />
        <StatCard icon="🛒" label="مرات الاستخدام" value={data.reduce((s,p)=>s+p.uses,0).toLocaleString("ar-SA")} color={T.accent} />
        <StatCard icon="💰" label="إجمالي التوفير" value={`${data.reduce((s,p)=>s+p.savings_total_sar,0).toLocaleString("ar-SA")} ر`} color={T.gold} />
      </div>

      <Card>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14, flexWrap:"wrap", gap:10 }}>
          <div style={{ display:"flex", gap:6 }}>
            {[{k:"all",l:"الكل"},{k:"active",l:"نشطة"},{k:"inactive",l:"موقوفة"}].map(x=>(
              <Btn key={x.k} variant={filter===x.k?"accent":"ghost"} small onClick={()=>setFilter(x.k)}>{x.l}</Btn>
            ))}
          </div>
          <Btn variant="accent" onClick={addPromo} icon="➕">عرض جديد</Btn>
        </div>
        <Table headers={["العرض","النوع","القيمة","النطاق","الفئة","الفترة","الاستخدامات","النشاط","إجراءات"]}>
          {filtered.map(p => {
            const isExpired = p.valid_to && new Date(p.valid_to) < new Date();
            return (
              <tr key={p.id} style={{ opacity: isExpired ? 0.6 : 1 }}>
                <td style={{ padding:14, fontSize:12, color:T.text, fontWeight:700 }}>
                  {p.name}
                  {p.auto_apply && <div style={{ fontSize:10, color:T.green, marginTop:3 }}>⚡ تطبيق تلقائي</div>}
                  {p.stackable_with_coupons && <div style={{ fontSize:10, color:T.purple, marginTop:2 }}>🔗 يجمع مع كوبون</div>}
                </td>
                <td style={{ padding:14 }}><Badge color={p.type==="percent"?T.accent:T.gold}>{p.type==="percent"?"%":"ر ثابت"}</Badge></td>
                <td style={{ padding:14, fontSize:14, fontWeight:900, color:T.green, fontFamily:"monospace" }}>{p.type==="percent"?`${p.value}%`:`${p.value} ر`}</td>
                <td style={{ padding:14, fontSize:11, color:T.textMuted }}>{p.scope_type === "all" ? "كل الخدمات" : p.scope.join("، ")}</td>
                <td style={{ padding:14, fontSize:11, color:T.textMuted }}>{p.applies_to_users === "all" ? "الكل" : p.applies_to_users === "first_order" ? "أول طلب" : p.applies_to_users === "female" ? "إناث" : p.applies_to_users}</td>
                <td style={{ padding:14, fontSize:11, color:T.textMuted, fontFamily:"monospace" }}>
                  {p.valid_from} <br /> → {p.valid_to||"دائم"}
                  {isExpired && <div style={{ color:T.red, fontWeight:700, marginTop:2 }}>منتهي</div>}
                </td>
                <td style={{ padding:14, fontSize:12 }}>
                  <div style={{ color:T.accent, fontWeight:700 }}>{p.uses.toLocaleString("ar-SA")}</div>
                  <div style={{ color:T.textMuted, fontSize:10, marginTop:2 }}>{p.savings_total_sar.toLocaleString("ar-SA")} ر</div>
                </td>
                <td style={{ padding:14 }}><Toggle value={p.active} onChange={()=>togglePromo(p.id)} /></td>
                <td style={{ padding:14 }}>
                  <div style={{ display:"flex", gap:6 }}>
                    <Btn variant="ghost" small onClick={()=>{ setEditP({...p}); setEditOpen(true); }} icon="✎" />
                    <Btn variant="danger" small onClick={()=>deletePromo(p.id)} icon="🗑️" />
                  </div>
                </td>
              </tr>
            );
          })}
        </Table>
      </Card>

      {/* Edit modal */}
      <Modal open={editOpen && editP} onClose={()=>{setEditOpen(false); setEditP(null);}} title="✎ تعديل عرض" width={680}>
        {editP && (
          <>
            <FormRow label="اسم العرض"><Input value={editP.name} onChange={v=>setEditP({...editP, name:v})} full /></FormRow>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14 }}>
              <FormRow label="نوع الخصم">
                <Sel value={editP.type} onChange={v=>setEditP({...editP, type:v})} options={[
                  { value:"percent", label:"نسبة %" },
                  { value:"fixed",   label:"مبلغ ثابت (ر)" },
                ]} />
              </FormRow>
              <FormRow label="القيمة"><Input type="number" value={editP.value} onChange={v=>setEditP({...editP, value: parseFloat(v) || 0})} /></FormRow>
              <FormRow label="حد أقصى للخصم (ر)"><Input type="number" value={editP.max_discount_sar} onChange={v=>setEditP({...editP, max_discount_sar: parseFloat(v) || 0})} /></FormRow>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
              <FormRow label="حد أدنى للطلب (ر)"><Input type="number" value={editP.min_order_sar} onChange={v=>setEditP({...editP, min_order_sar: parseFloat(v) || 0})} /></FormRow>
              <FormRow label="ينطبق على">
                <Sel value={editP.applies_to_users} onChange={v=>setEditP({...editP, applies_to_users:v})} options={[
                  { value:"all",         label:"كل العملاء" },
                  { value:"first_order", label:"أول طلب فقط" },
                  { value:"vip",         label:"VIP" },
                  { value:"female",      label:"إناث" },
                  { value:"male",        label:"ذكور" },
                ]} />
              </FormRow>
            </div>
            <FormRow label="نطاق العرض">
              <Sel value={editP.scope_type} onChange={v=>setEditP({...editP, scope_type:v})} options={[
                { value:"all",      label:"كل الخدمات" },
                { value:"service",  label:"خدمات محددة" },
                { value:"category", label:"فئات محددة" },
                { value:"city",     label:"مدن محددة" },
              ]} full />
            </FormRow>
            {editP.scope_type !== "all" && (
              <FormRow label={editP.scope_type==="service"?"الخدمات (Doctor,Pharmacy,Lab,Nursing,Imaging)":editP.scope_type==="category"?"الفئات":"المدن"}>
                <Input value={editP.scope.join(",")} onChange={v=>setEditP({...editP, scope: v.split(",").map(x=>x.trim())})} full />
              </FormRow>
            )}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
              <FormRow label="من تاريخ"><Input type="date" value={editP.valid_from} onChange={v=>setEditP({...editP, valid_from:v})} /></FormRow>
              <FormRow label="إلى تاريخ"><Input type="date" value={editP.valid_to} onChange={v=>setEditP({...editP, valid_to:v})} /></FormRow>
            </div>
            <div style={{ display:"flex", gap:18, marginTop:10 }}>
              <Toggle value={editP.auto_apply} onChange={v=>setEditP({...editP, auto_apply:v})} label="تطبيق تلقائي" />
              <Toggle value={editP.stackable_with_coupons} onChange={v=>setEditP({...editP, stackable_with_coupons:v})} label="يقبل الجمع مع كوبون" />
            </div>
            <div style={{ display:"flex", gap:10, justifyContent:"flex-end", marginTop:18 }}>
              <Btn variant="ghost" onClick={()=>{setEditOpen(false); setEditP(null);}}>إلغاء</Btn>
              <Btn variant="success" onClick={savePromo} icon="✓">حفظ</Btn>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
};
// ── PLACEHOLDER ──────────────────────────────────────────────
const PlaceholderPage = ({ title, icon, desc }) => (
  <div>
    <SectionHeader title={`${icon} ${title}`} subtitle={desc} />
    <Card style={{ textAlign:"center", padding:70 }}>
      <div style={{ fontSize:64, marginBottom:18, opacity:.7 }}>{icon}</div>
      <div style={{ color:T.text, fontSize:18, fontWeight:700, marginBottom:8 }}>{title}</div>
      <div style={{ color:T.textMuted, fontSize:14 }}>هذه الصفحة معدّة — الجزء الثاني يكملها</div>
    </Card>
  </div>
);

// ============================================================
// PAGE ROUTER
// ============================================================
const renderPage = (page, setPage) => {
  const map = {
    dashboard:           <Dashboard setPage={setPage} />,
    live:                <LiveOperations setPage={setPage} />,
    broadcast:           <BroadcastMonitor />,
    "map-heatmap":       <MapHeatmap />,
    "emergency-live":    <EmergencyLive />,
    "kill-switches":     <KillSwitches />,
    analytics:           <AnalyticsPage />,
    "custom-reports":    <CustomReports />,
    "alert-rules":       <AlertRulesEngine />,
    providers:           <ProvidersPage />,
    "provider-approval": <ProviderApproval />,
    doctors:             <DoctorsPage />,
    "sub-accounts":      <SubAccounts />,
    contracts:           <ContractsPage />,
    "provider-docs":     <ProviderDocs />,
    "sla-monitor":       <SLAMonitor />,
    shifts:              <ShiftsSchedules />,
    scorecard:           <ProviderScorecard />,
    compliance:          <Compliance />,
    transport:           <Transport />,
    patients:            <PatientsPage />,
    "family-cards":      <FamilyCards />,
    "wallet-tx":         <WalletTx />,
    blacklist:           <BlacklistPage />,
    fraud:               <FraudDetection />,
    admins:              <PermissionsPage />,
    orders:              <OrdersPage />,
    "broadcast-orders":  <OrdersPage />,
    appointments:        <AppointmentsPage />,
    waitlist:            <WaitlistPage />,
    referrals:           <ReferralsPage />,
    "emergency-orders":  <PlaceholderPage icon="🚨" title="طلبات الطوارئ" desc="الجزء الثاني" />,
    chat:                <ChatControl />,
    "pharmacy-orders":   <PharmacyOrders />,
    "b2b-supply":        <B2BSupply />,
    "lab-results":       <LabResultsMonitor />,
    complaints:          <ComplaintsPage />,
    "task-manager":      <TaskManager />,
    specialties:         <Specialties />,
    services:            <ServicesCatalog />,
    medicines:           <Medicines />,
    "market-shortage":   <MarketShortage />,
    labtests:            <LabTests />,
    imaging:             <ImagingServices />,
    "nursing-services":  <NursingServices />,
    "bulk-upload":       <BulkUpload />,
    insurance:           <InsuranceCompanies />,
    "insurance-claims":  <InsuranceClaims />,
    financial:           <FinancialControl />,
    commissions:         <CommissionsPage />,
    refunds:             <RefundsPage />,
    coupons:             <CouponsPage />,
    "loyalty-points":    <LoyaltyPointsPage />,
    "delivery-rules":    <DeliveryRulesPage />,
    promotions:          <PromotionsPage />,
    "notifications-mgr": <NotificationsManager />,
    "auto-notifications": <AutoNotifications />,
    cms:                 <CMSPage />,
    banners:             <BannersAds />,
    reviews:             <ReviewsRatings />,
    "theme-builder":     <ThemeBuilder />,
    "system-config":     <SystemConfig />,
    "broadcast-config":  <BroadcastConfig />,
    permissions:         <PermissionsPage />,
    "audit-logs":        <AuditLogs />,
    workflow:            <WorkflowPage />,
    "ai-config":         <AIConfig />,
  };
  return map[page] || <Dashboard setPage={setPage} />;
};

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [impersonating, setImpersonating] = useState(null); // {type:'provider'|'patient', id, name, meta}
  const [impModalOpen, setImpModalOpen] = useState(false);
  const [impTab, setImpTab] = useState("provider"); // 'provider' | 'patient'
  const [impSearch, setImpSearch] = useState("");
  const role = "SUPER_ADMIN";
  const groups = [...new Set(NAV.map(n=>n.group))];

  const startImpersonation = (target) => {
    setImpersonating(target);
    setImpModalOpen(false);
    setImpSearch("");
  };
  const stopImpersonation = () => setImpersonating(null);

  const impList = impTab === "provider"
    ? MOCK.providers.filter(p => !impSearch || p.name.includes(impSearch) || p.area.includes(impSearch))
    : MOCK.patients.filter(p => !impSearch || p.name.includes(impSearch) || p.phone.includes(impSearch) || p.city.includes(impSearch));

  useEffect(()=>{
    const h = e => { if((e.ctrlKey||e.metaKey)&&e.key==="k"){ e.preventDefault(); setSearchOpen(true); } };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  return (
    <div style={{ display:"flex", height:"100vh", background:T.bg, fontFamily:"'Cairo',sans-serif", direction:"rtl", overflow:"hidden", color:T.text }}>
      <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:.5}} @keyframes pulse{0%{box-shadow:0 0 0 0 rgba(255,23,68,.7)}70%{box-shadow:0 0 0 14px transparent}100%{box-shadow:0 0 0 0 transparent}} * { box-sizing: border-box; }`}</style>

      {/* SIDEBAR */}
      <div style={{ width:collapsed?62:240, flexShrink:0, background:T.surface, borderLeft:`1px solid ${T.border}`, overflowY:"auto", overflowX:"hidden", transition:"width .32s cubic-bezier(.4,0,.2,1)", display:"flex", flexDirection:"column" }}>
        {/* Logo */}
        <div style={{ padding:collapsed?"14px 10px":"14px 16px", borderBottom:`1px solid ${T.border}`, display:"flex", alignItems:"center", gap:10, flexShrink:0, minHeight:60 }}>
          <div style={{ width:38, height:38, borderRadius:11, background:`linear-gradient(135deg,${T.red},${T.purple})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0, boxShadow:`0 0 24px ${T.red}44` }}>❤️</div>
          {!collapsed&&<div>
            <div style={{ color:T.text, fontWeight:900, fontSize:15, letterSpacing:.5 }}>نبض بلس</div>
            <div style={{ color:T.textMuted, fontSize:10 }}>Admin Control Center</div>
          </div>}
        </div>

        {/* Nav Items */}
        <div style={{ flex:1, paddingTop:8, paddingBottom:8 }}>
          {groups.map(group=>(
            <div key={group}>
              {!collapsed&&<div style={{ padding:"10px 16px 4px", color:T.textDim, fontSize:9, fontWeight:800, letterSpacing:2, textTransform:"uppercase" }}>{group}</div>}
              {NAV.filter(n=>n.group===group).map(item=>(
                <div key={item.id} onClick={()=>setPage(item.id)} title={collapsed?item.label:""}
                  style={{ display:"flex", alignItems:"center", gap:10, padding:collapsed?"10px 14px":"9px 14px", cursor:"pointer", borderRadius:9, margin:"1px 6px", background:page===item.id?`${T.accent}1a`:"transparent", borderRight:page===item.id?`3px solid ${T.accent}`:"3px solid transparent", transition:"all .15s", position:"relative" }}
                  onMouseEnter={e=>{ if(page!==item.id) e.currentTarget.style.background="#ffffff05"; }}
                  onMouseLeave={e=>{ if(page!==item.id) e.currentTarget.style.background="transparent"; }}>
                  <span style={{ fontSize:14, flexShrink:0 }}>{item.icon}</span>
                  {!collapsed&&<>
                    <span style={{ color:page===item.id?T.accent:T.textMuted, fontSize:12, fontWeight:page===item.id?700:400, flex:1, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{item.label}</span>
                    {item.badge&&<div style={{ background:T.red, color:"#fff", borderRadius:10, padding:"1px 7px", fontSize:10, fontWeight:900, flexShrink:0 }}>{item.badge}</div>}
                  </>}
                  {collapsed&&item.badge&&<div style={{ position:"absolute", top:4, right:4, width:7, height:7, borderRadius:"50%", background:T.red, boxShadow:`0 0 6px ${T.red}` }} />}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* User */}
        {!collapsed&&<div style={{ padding:"12px 16px", borderTop:`1px solid ${T.border}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:34, height:34, borderRadius:9, background:`${ROLES[role].color}22`, border:`1px solid ${ROLES[role].color}44`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>{ROLES[role].icon}</div>
            <div>
              <div style={{ color:T.text, fontSize:12, fontWeight:700 }}>أحمد الحربي</div>
              <div style={{ color:ROLES[role].color, fontSize:10, fontWeight:700 }}>{ROLES[role].label}</div>
            </div>
          </div>
        </div>}
      </div>

      {/* MAIN */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* TOP BAR */}
        <div style={{ height:56, background:T.surface, borderBottom:`1px solid ${T.border}`, display:"flex", alignItems:"center", padding:"0 20px", gap:12, flexShrink:0 }}>
          <button onClick={()=>setCollapsed(c=>!c)} style={{ background:"none", border:"none", color:T.textMuted, cursor:"pointer", fontSize:20, padding:4, flexShrink:0 }}>☰</button>
          <div style={{ flex:1, maxWidth:440 }}>
            <div onClick={()=>setSearchOpen(true)} style={{ display:"flex", alignItems:"center", background:T.surface2, border:`1px solid ${T.border}`, borderRadius:10, padding:"7px 14px", gap:8, cursor:"text" }}>
              <span style={{ color:T.textDim }}>🔍</span>
              <span style={{ color:T.textDim, fontSize:12 }}>بحث عالمي... (Ctrl+K)</span>
            </div>
          </div>
          <div style={{ flex:1 }} />
          <button onClick={()=>setPage("emergency-live")} style={{ background:`${T.red}1a`, border:`1px solid ${T.red}44`, color:T.red, borderRadius:8, padding:"5px 14px", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"'Cairo',sans-serif", animation:"blink 1.5s infinite" }}>
            🚨 طوارئ (2)
          </button>
          <button onClick={()=>setPage("kill-switches")} style={{ background:`${T.orange}1a`, border:`1px solid ${T.orange}44`, color:T.orange, borderRadius:8, padding:"5px 14px", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"'Cairo',sans-serif" }}>
            🔌 Kill Switches
          </button>
          <button onClick={()=>setImpModalOpen(true)} title="وضع المحاكاة — شاهد ما يراه أي مستخدم" style={{ background:`${T.purple}1a`, border:`1px solid ${T.purple}44`, color:T.purple, borderRadius:8, padding:"5px 14px", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"'Cairo',sans-serif" }}>
            👁️ محاكاة مستخدم
          </button>
          <div style={{ position:"relative", cursor:"pointer", flexShrink:0 }} onClick={()=>setPage("notifications-mgr")}>
            <span style={{ fontSize:22 }}>🔔</span>
            <div style={{ position:"absolute", top:-2, right:-2, width:9, height:9, borderRadius:"50%", background:T.red, boxShadow:`0 0 8px ${T.red}` }} />
          </div>
          <div style={{ background:`${ROLES[role].color}22`, color:ROLES[role].color, border:`1px solid ${ROLES[role].color}44`, borderRadius:6, padding:"2px 10px", fontSize:11, fontWeight:700, fontFamily:"monospace", whiteSpace:"nowrap" }}>
            {ROLES[role].icon} {ROLES[role].label}
          </div>
        </div>

        {/* PAGE CONTENT */}
        <div style={{ flex:1, overflowY:"auto", padding:26 }}>
          {impersonating && (
            <div style={{ background:`linear-gradient(90deg, ${T.gold}22, ${T.purple}22)`, border:`1px solid ${T.gold}66`, borderRadius:12, padding:"12px 20px", marginBottom:18, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12, animation:"pulse 2s infinite" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <span style={{ fontSize:22 }}>👁️</span>
                <div>
                  <div style={{ color:T.gold, fontSize:13, fontWeight:900 }}>
                    وضع المحاكاة نشط — أنت تشاهد كـ {impersonating.type==="provider"?"مزود":"مريض"}: <span style={{ color:T.text }}>{impersonating.name}</span>
                  </div>
                  <div style={{ color:T.textMuted, fontSize:11, marginTop:2 }}>
                    {impersonating.type==="provider"
                      ? `${impersonating.meta?.type||""} · ${impersonating.meta?.area||""} · جميع الإجراءات للقراءة فقط`
                      : `${impersonating.meta?.phone||""} · ${impersonating.meta?.city||""} · جميع الإجراءات للقراءة فقط`}
                  </div>
                </div>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <Btn variant="ghost" small onClick={()=>setImpModalOpen(true)}>تبديل</Btn>
                <Btn variant="danger" small onClick={stopImpersonation} icon="✕">إنهاء المحاكاة</Btn>
              </div>
            </div>
          )}
          {renderPage(page, setPage)}
        </div>
      </div>

      {/* GLOBAL SEARCH */}
      {searchOpen&&(
        <div onClick={()=>{ setSearchOpen(false); setSearchQuery(""); }} style={{ position:"fixed", inset:0, background:"#000d", zIndex:2000, backdropFilter:"blur(6px)" }}>
          <div onClick={e=>e.stopPropagation()} style={{ position:"absolute", top:70, left:"50%", transform:"translateX(-50%)", width:680, background:T.surface, border:`1px solid ${T.border}`, borderRadius:18, padding:24, maxWidth:"95vw", boxShadow:"0 40px 100px #0008" }}>
            <Input placeholder="🔍 ابحث عن مريض، مزود، دواء، طلب، تحليل..." value={searchQuery} onChange={setSearchQuery} full />
            {searchQuery.length>1?(
              <div style={{ marginTop:14 }}>
                {MOCK.providers.filter(p=>p.name.includes(searchQuery)).map(p=>(
                  <div key={p.id} onClick={()=>{ setPage("providers"); setSearchOpen(false); setSearchQuery(""); }} style={{ padding:"12px 14px", borderRadius:10, cursor:"pointer", marginBottom:4, background:T.surface2, display:"flex", gap:12, alignItems:"center" }}>
                    <span style={{ fontSize:20 }}>🏥</span>
                    <div>
                      <div style={{ color:T.text, fontSize:13, fontWeight:700 }}>{p.name}</div>
                      <div style={{ color:T.textMuted, fontSize:11 }}>{p.type} · {p.area}</div>
                    </div>
                    <div style={{ background:`${T.accent}22`, color:T.accent, borderRadius:6, padding:"2px 8px", fontSize:11, fontFamily:"monospace", marginRight:"auto" }}>مزود</div>
                  </div>
                ))}
                {MOCK.patients.filter(p=>p.name.includes(searchQuery)).map(p=>(
                  <div key={p.id} onClick={()=>{ setPage("patients"); setSearchOpen(false); setSearchQuery(""); }} style={{ padding:"12px 14px", borderRadius:10, cursor:"pointer", marginBottom:4, background:T.surface2, display:"flex", gap:12, alignItems:"center" }}>
                    <span style={{ fontSize:20 }}>👤</span>
                    <div>
                      <div style={{ color:T.text, fontSize:13, fontWeight:700 }}>{p.name}</div>
                      <div style={{ color:T.textMuted, fontSize:11 }}>مريض · {p.phone} · {p.city}</div>
                    </div>
                    <div style={{ background:`${T.purple}22`, color:T.purple, borderRadius:6, padding:"2px 8px", fontSize:11, fontFamily:"monospace", marginRight:"auto" }}>مريض</div>
                  </div>
                ))}
                {MOCK.medicines.filter(m=>m.name_ar.includes(searchQuery)||m.generic.toLowerCase().includes(searchQuery.toLowerCase())).map(m=>(
                  <div key={m.id} onClick={()=>{ setPage("medicines"); setSearchOpen(false); setSearchQuery(""); }} style={{ padding:"12px 14px", borderRadius:10, cursor:"pointer", marginBottom:4, background:T.surface2, display:"flex", gap:12, alignItems:"center" }}>
                    <span style={{ fontSize:20 }}>💊</span>
                    <div>
                      <div style={{ color:T.text, fontSize:13, fontWeight:700 }}>{m.name_ar}</div>
                      <div style={{ color:T.textMuted, fontSize:11 }}>{m.generic} · {m.brand} · {m.active_ingredient}</div>
                    </div>
                    <div style={{ background:`${T.gold}22`, color:T.gold, borderRadius:6, padding:"2px 8px", fontSize:11, fontFamily:"monospace", marginRight:"auto" }}>دواء</div>
                  </div>
                ))}
                {[...MOCK.providers,...MOCK.patients,...MOCK.medicines].filter(x=>(x.name||x.name_ar||"").includes(searchQuery)).length===0&&(
                  <div style={{ color:T.textMuted, textAlign:"center", padding:24, fontSize:14 }}>لا توجد نتائج لـ "{searchQuery}"</div>
                )}
              </div>
            ):(
              <div>
                <div style={{ color:T.textMuted, fontSize:12, margin:"14px 0 10px" }}>⚡ وصول سريع للصفحات الحرجة:</div>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  {["emergency-live","broadcast","kill-switches","provider-approval","compliance","market-shortage","b2b-supply","insurance-claims","auto-notifications","audit-logs","sub-accounts","transport"].map(p=>(
                    <button key={p} onClick={()=>{ setPage(p); setSearchOpen(false); }} style={{ padding:"6px 14px", borderRadius:8, fontSize:11, cursor:"pointer", background:T.surface2, color:T.textMuted, border:`1px solid ${T.border}`, fontFamily:"'Cairo',sans-serif" }}>
                      {NAV.find(n=>n.id===p)?.icon} {NAV.find(n=>n.id===p)?.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* IMPERSONATION MODAL */}
      <Modal open={impModalOpen} onClose={()=>{setImpModalOpen(false); setImpSearch("");}} title="👁️ وضع المحاكاة — اختر مستخدماً" width={680}>
        <div style={{ background:`${T.gold}11`, border:`1px solid ${T.gold}33`, borderRadius:10, padding:"12px 16px", marginBottom:18, fontSize:12, color:T.gold, lineHeight:1.7 }}>
          ⚠️ <b>للقراءة فقط</b>: ستشاهد الواجهة من منظور المستخدم المختار. كل الإجراءات (موافقة، حذف، إصدار...) ستكون معطّلة. يُسجَّل دخولك في Audit Log.
        </div>
        <div style={{ display:"flex", gap:8, marginBottom:14 }}>
          <Btn variant={impTab==="provider"?"purple":"ghost"} onClick={()=>setImpTab("provider")} icon="🏥">مزودي الخدمة ({MOCK.providers.length})</Btn>
          <Btn variant={impTab==="patient"?"purple":"ghost"} onClick={()=>setImpTab("patient")} icon="👤">المرضى ({MOCK.patients.length})</Btn>
        </div>
        <Input placeholder={impTab==="provider"?"ابحث باسم المزود أو المنطقة...":"ابحث باسم المريض، الجوال، أو المدينة..."} value={impSearch} onChange={setImpSearch} full />
        <div style={{ marginTop:14, maxHeight:360, overflowY:"auto" }}>
          {impList.length===0 && (
            <div style={{ color:T.textMuted, textAlign:"center", padding:30, fontSize:13 }}>لا توجد نتائج</div>
          )}
          {impList.map(item=>{
            const target = impTab==="provider"
              ? { type:"provider", id:item.id, name:item.name, meta:{type:item.type, area:item.area, status:item.status} }
              : { type:"patient",  id:item.id, name:item.name, meta:{phone:item.phone, city:item.city, status:item.status} };
            return (
              <div key={item.id} onClick={()=>startImpersonation(target)}
                style={{ padding:"12px 14px", borderRadius:10, cursor:"pointer", marginBottom:6, background:T.surface2, display:"flex", gap:12, alignItems:"center", border:`1px solid ${T.border}`, transition:"all .15s" }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor = T.purple+"66"; e.currentTarget.style.background = T.purple+"0d"; }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = T.surface2; }}>
                <span style={{ fontSize:22 }}>{impTab==="provider"?"🏥":"👤"}</span>
                <div style={{ flex:1 }}>
                  <div style={{ color:T.text, fontSize:13, fontWeight:700 }}>{item.name}</div>
                  <div style={{ color:T.textMuted, fontSize:11, marginTop:2 }}>
                    {impTab==="provider"
                      ? `${item.type} · ${item.area} · ${item.orders} طلب`
                      : `${item.phone} · ${item.city} · ${item.orders} طلب · محفظة ${item.wallet} ر`}
                  </div>
                </div>
                <StatusBadge status={item.status} />
                <span style={{ color:T.purple, fontSize:18 }}>←</span>
              </div>
            );
          })}
        </div>
      </Modal>
    </div>
  );
}
