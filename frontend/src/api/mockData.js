// ============================================================
// MOCK DATA — used when backend is offline (VITE_USE_MOCK=true)
// ============================================================

export const MOCK_USER_ADMIN  = { id: 1, name: 'المشرف العام', role: 'admin' }
export const MOCK_USER_DAWAR  = { id: 2, name: 'موظف دوار الرياض', role: 'dawar', branch_id: 1 }
export const MOCK_USER_CAFE   = { id: 3, name: 'موظف نخبة النرجس', role: 'cafe', cafe_id: 1 }

export const MOCK_BRANCH = {
    id: 1, name: 'فرع الرياض - الرفاع', city: 'الرياض', address: 'شارع الملك فهد', is_active: true
}

export const MOCK_CAFE = {
    id: 1, name: 'نخبة كافيه - النرجس', region: 'central', is_active: true,
    brand: { id: 1, name: 'نخبة كافيه', cups: 500 }
}

export const MOCK_BRANDS = [
    { id: 1, name: 'نخبة كافيه',  is_active: true, cups: 500, cafes_count: 4 },
    { id: 2, name: 'روف كافيه',   is_active: true, cups: 250, cafes_count: 3 },
    { id: 3, name: 'لوفت كافيه',  is_active: true, cups: 150, cafes_count: 2 },
]

export const MOCK_CAFES = [
    { id: 1, name: 'نخبة كافيه - النرجس', region: 'central', is_active: true, brand: MOCK_BRANDS[0], cafe_brand_id: 1 },
    { id: 2, name: 'نخبة كافيه - الملقا',  region: 'central', is_active: true, brand: MOCK_BRANDS[0], cafe_brand_id: 1 },
    { id: 3, name: 'نخبة كافيه - السليمانية', region: 'central', is_active: true, brand: MOCK_BRANDS[0], cafe_brand_id: 1 },
    { id: 4, name: 'نخبة كافيه - المروج',  region: 'central', is_active: true, brand: MOCK_BRANDS[0], cafe_brand_id: 1 },
    { id: 5, name: 'روف كافيه - العليا',   region: 'central', is_active: true, brand: MOCK_BRANDS[1], cafe_brand_id: 2 },
    { id: 6, name: 'روف كافيه - الياسمين', region: 'central', is_active: true, brand: MOCK_BRANDS[1], cafe_brand_id: 2 },
    { id: 7, name: 'روف كافيه - الدمام',   region: 'eastern', is_active: true, brand: MOCK_BRANDS[1], cafe_brand_id: 2 },
    { id: 8, name: 'لوفت كافيه - جدة',    region: 'western', is_active: true, brand: MOCK_BRANDS[2], cafe_brand_id: 3 },
    { id: 9, name: 'لوفت كافيه - الرياض', region: 'central', is_active: false, brand: MOCK_BRANDS[2], cafe_brand_id: 3 },
]

export const MOCK_DAWAR_BRANCHES = [
    { id: 1, name: 'فرع الرياض - الرفاع', city: 'الرياض', address: 'شارع الملك فهد', is_active: true, cafes: [MOCK_CAFES[0], MOCK_CAFES[4], MOCK_CAFES[7]] },
    { id: 2, name: 'فرع الرياض - الشميسي', city: 'الرياض', address: 'طريق الملك عبدالله', is_active: true, cafes: [MOCK_CAFES[1], MOCK_CAFES[5]] },
    { id: 3, name: 'فرع الدمام', city: 'الدمام', address: 'طريق الملك فيصل', is_active: true, cafes: [MOCK_CAFES[6]] },
]

export const MOCK_LOGS = [
    { id: 1, phone: '0501234567', cafe: 'نخبة كافيه - النرجس',  branch: 'فرع الرياض', coupon_code: 'DWR-2024-001', status: 'redeemed', sent_at: '2024-03-10 10:30', redeemed_at: '2024-03-10 14:22' },
    { id: 2, phone: '0559876543', cafe: 'روف كافيه - العليا',    branch: 'فرع الرياض', coupon_code: 'DWR-2024-002', status: 'sent',     sent_at: '2024-03-11 09:15', redeemed_at: null },
    { id: 3, phone: '0533445566', cafe: 'نخبة كافيه - الملقا',  branch: 'فرع الرياض', coupon_code: 'DWR-2024-003', status: 'expired',  sent_at: '2024-03-01 08:00', redeemed_at: null },
    { id: 4, phone: '0512223344', cafe: 'لوفت كافيه - جدة',     branch: 'فرع الدمام', coupon_code: 'DWR-2024-004', status: 'redeemed', sent_at: '2024-03-12 11:00', redeemed_at: '2024-03-12 13:45' },
    { id: 5, phone: '0566778899', cafe: 'روف كافيه - الياسمين', branch: 'فرع الرياض', coupon_code: 'DWR-2024-005', status: 'sent',     sent_at: '2024-03-12 12:30', redeemed_at: null },
]

export const MOCK_STATS = {
    stats: {
        total_sent:       127,
        total_redeemed:   89,
        total_pending:    26,
        total_branches:   3,
        total_cafes:      8,
        redemption_rate:  70,
    },
    recent_logs: [
        { phone: '0501234567', cafe: 'نخبة كافيه - النرجس',  branch: 'فرع الرياض', status: 'redeemed', sent_at: '2024-03-12 10:30' },
        { phone: '0559876543', cafe: 'روف كافيه - العليا',    branch: 'فرع الرياض', status: 'sent',     sent_at: '2024-03-12 11:00' },
        { phone: '0533445566', cafe: 'نخبة كافيه - الملقا',  branch: 'فرع الدمام', status: 'redeemed', sent_at: '2024-03-12 11:30' },
    ],
}

// Simulate coupon check
const MOCK_COUPONS = {
    'DWR-2024-001': { status: 'used',      cafe: 'نخبة كافيه - النرجس' },
    'DWR-2024-002': { status: 'available', cafe: 'روف كافيه - العليا' },
    'DWR-2024-003': { status: 'expired',   cafe: 'نخبة كافيه - الملقا' },
    'TEST-001':     { status: 'available', cafe: 'نخبة كافيه - النرجس' },
}

export function mockCheckCoupon(code) {
    const coupon = MOCK_COUPONS[code.toUpperCase()] || { status: 'not_found' }
    return { data: coupon }
}

export function mockSendCoupon(phone) {
    const codes = ['DWR-TEST-001', 'DWR-TEST-002', 'DWR-TEST-003']
    const code = codes[Math.floor(Math.random() * codes.length)]
    return { data: { success: true, coupon_code: code, cafe: MOCK_CAFES[Math.floor(Math.random() * 4)].name } }
}
