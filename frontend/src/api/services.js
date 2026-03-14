import api, { IS_MOCK } from './axios'
import {
    MOCK_STATS, MOCK_LOGS, MOCK_BRANDS, MOCK_CAFES,
    MOCK_DAWAR_BRANCHES, MOCK_BRANCH, MOCK_CAFE,
    MOCK_USER_ADMIN, MOCK_USER_DAWAR, MOCK_USER_CAFE,
    mockCheckCoupon, mockSendCoupon
} from './mockData'

// Shorthand to wrap mock values in the same { data } shape
const m = (val) => Promise.resolve({ data: val })
const mList = (arr) => Promise.resolve({ data: { data: arr } })

// ── AUTH ─────────────────────────────────────────────────────────────
export const login = (credentials) => {
    if (IS_MOCK) {
        const { username, password } = credentials
        if (password !== '1234') return Promise.reject(new Error('كلمة المرور خاطئة'))
        let user, branch = null, cafe = null
        if (username === 'admin')  { user = MOCK_USER_ADMIN }
        else if (username === 'dawar1'){ user = MOCK_USER_DAWAR; branch = MOCK_BRANCH }
        else if (username === 'cafe1') { user = MOCK_USER_CAFE; cafe = MOCK_CAFE }
        else return Promise.reject(new Error('المستخدم غير موجود'))
        return m({ token: 'mock-token-123', user, branch, cafe })
    }
    return api.post('/login', credentials)
}

export const logout = () => IS_MOCK ? m({ message: 'ok' }) : api.post('/logout')
export const getMe   = () => IS_MOCK ? m(MOCK_USER_ADMIN) : api.get('/me')

// ── DASHBOARD ────────────────────────────────────────────────────────
export const getDashboardStats = () => IS_MOCK ? m(MOCK_STATS)  : api.get('/dashboard')

// ── LOGS ─────────────────────────────────────────────────────────────
export const getLogs = (params = {}) => IS_MOCK ? m({ data: MOCK_LOGS, meta: { total: MOCK_LOGS.length } }) : api.get('/logs', { params })

// ── BRANCHES (Dawar) ─────────────────────────────────────────────────
export const getBranches    = ()        => IS_MOCK ? mList(MOCK_DAWAR_BRANCHES)         : api.get('/branches')
export const createBranch   = (data)    => IS_MOCK ? m({ id: Date.now(), ...data })     : api.post('/branches', data)
export const updateBranch   = (id, d)   => IS_MOCK ? m({ id, ...d })                   : api.put(`/branches/${id}`, d)
export const deleteBranch   = (id)      => IS_MOCK ? m({ message: 'deleted' })          : api.delete(`/branches/${id}`)

// ── CAFE BRANDS ──────────────────────────────────────────────────────
export const getCafeBrands   = ()       => IS_MOCK ? mList(MOCK_BRANDS)                 : api.get('/cafe-brands')
export const createCafeBrand = (data)   => IS_MOCK ? m({ id: Date.now(), ...data })     : api.post('/cafe-brands', data)
export const updateCafeBrand = (id, d)  => IS_MOCK ? m({ id, ...d })                   : api.put(`/cafe-brands/${id}`, d)
export const deleteCafeBrand = (id)     => IS_MOCK ? m({ message: 'deleted' })          : api.delete(`/cafe-brands/${id}`)

// ── CAFES ────────────────────────────────────────────────────────────
export const getCafes   = ()        => IS_MOCK ? mList(MOCK_CAFES)                  : api.get('/cafes')
export const createCafe = (data)    => IS_MOCK ? m({ id: Date.now(), ...data })     : api.post('/cafes', data)
export const updateCafe = (id, d)   => IS_MOCK ? m({ id, ...d })                   : api.put(`/cafes/${id}`, d)
export const deleteCafe = (id)      => IS_MOCK ? m({ message: 'deleted'})           : api.delete(`/cafes/${id}`)

// ── DISTRIBUTION ─────────────────────────────────────────────────────
export const getDistribution  = ()     => IS_MOCK ? m({ branches: MOCK_DAWAR_BRANCHES, cafes: MOCK_CAFES }) : api.get('/distribution')
export const saveDistribution = (data) => IS_MOCK ? m({ message: 'saved' })         : api.post('/distribution', data)

// ── DAWAR CASHIER ────────────────────────────────────────────────────
export const getBranchInfo    = () => IS_MOCK ? m(MOCK_BRANCH) : api.get('/dawar/branch')
export const getDawarBranches = () => IS_MOCK ? m({ data: MOCK_DAWAR_BRANCHES }) : api.get('/dawar/branches')
export const sendCoupon       = (phone, branchId) => IS_MOCK ? m(mockSendCoupon(phone)) : api.post('/dawar/send-coupon', { customer_phone: phone, branch_id: branchId })

// ── CAFE CASHIER ─────────────────────────────────────────────────────
export const getBrandInfo   = ()       => IS_MOCK ? m(MOCK_CAFE)                         : api.get('/cafe/brand')
export const checkCoupon    = (phone)  => IS_MOCK ? m(mockCheckCoupon(phone))            : api.post('/cafe/check-coupon', { customer_phone: phone })
export const redeemCoupon   = (phone)  => IS_MOCK ? m({ success: true, message: 'تم استبدال الكوبون بنجاح' }) : api.post('/cafe/redeem-coupon', { customer_phone: phone })
