export const ENDPOINTS = {
  // Auth
  login: '/users/login/',
  login2fa: '/users/login/2fa/',
  registerPatient: '/users/register/patient/',
  logout: '/users/logout/',
  tokenRefresh: '/users/token/refresh/',

  // Email Verification
  requestOtp: '/users/verify/request-otp/',
  verifyOtp: '/users/verify/verify-otp/',

  // Password
  changePassword: '/users/password/change/',
  requestPasswordReset: '/users/password/reset/request/',
  verifyPasswordReset: '/users/password/reset/verify/',
  confirmPasswordReset: '/users/password/reset/confirm/',

  // 2FA
  setup2fa: '/users/2fa/setup/',
  verifySetup2fa: '/users/2fa/verify-setup/',
  disable2fa: '/users/2fa/disable/',
  status2fa: '/users/2fa/status/',
  backupCodes2fa: '/users/2fa/backup-codes/',

  // Google OAuth
  googleAuthPatient: '/users/auth/google/patient/',

  // Tips
  dailyTip: '/tips/daily/',

  // Doctors
  topDoctors: '/doctors/top/',
  doctors: '/doctors/',
  doctorDetail: (id: string) => `/doctors/${id}/`,

  // Categories
  categories: '/categories/',

  // Profile
  profile: '/profile/',

  // Notifications
  notifications: '/notifications/',
  notificationsReadAll: '/notifications/read-all/',
  notificationRead: (id: string) => `/notifications/${id}/read/`,

  // Medical History
  medicalHistory: '/medical-history/',

  // Favorites
  favorites: '/favorites/',
  favoriteIds: '/favorites/ids/',
  favoriteToggle: (id: string) => `/favorites/${id}/toggle/`,

  // Chatbot
  chatbot: '/chatbot/',

  // Appointments
  appointments: '/appointments/',
  upcomingAppointment: '/appointments/upcoming/',
  appointmentDetail: (id: string) => `/appointments/${id}/`,
  appointmentStatus: (id: string) => `/appointments/${id}/status/`,
  appointmentReview: (id: string) => `/appointments/${id}/review/`,
} as const;
