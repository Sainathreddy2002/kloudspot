export type MessageKey =
  | 'app.crowdSolutions'
  | 'nav.overview'
  | 'nav.crowdEntries'
  | 'nav.logout'
  | 'lang.label'
  | 'lang.notifications'
  | 'lang.socketOff'
  | 'notify.live'
  | 'notify.empty'
  | 'notify.clear'
  | 'notify.movement'
  | 'notify.alerts'
  | 'notify.close'
  | 'site.select'
  | 'site.sites'
  | 'period.today'
  | 'period.yesterday'
  | 'period.last7'
  | 'period.dateRange'
  | 'overview.title'
  | 'overview.occupancy'
  | 'overview.liveOccupancy'
  | 'overview.footfallToday'
  | 'overview.footfallYesterday'
  | 'overview.footfallLast7'
  | 'overview.avgDwell'
  | 'overview.overallOccupancy'
  | 'overview.occupancyLegend'
  | 'overview.demographicsChart'
  | 'overview.totalCrowd'
  | 'overview.males'
  | 'overview.females'
  | 'overview.demographicsAnalysis'
  | 'overview.male'
  | 'overview.female'
  | 'overview.time'
  | 'overview.count'
  | 'overview.live'
  | 'overview.noSites'
  | 'metric.more'
  | 'metric.less'
  | 'metric.vsPrevious'
  | 'metric.thanYesterday'
  | 'metric.thanDayBefore'
  | 'metric.thanPrior7'
  | 'entries.title'
  | 'entries.subtitle'
  | 'entries.visitor'
  | 'entries.gender'
  | 'entries.severity'
  | 'entries.zone'
  | 'entries.entryTime'
  | 'entries.exitTime'
  | 'entries.dwellTime'
  | 'entries.inside'
  | 'entries.empty'
  | 'entries.loadFailed'
  | 'entries.page'
  | 'entries.of'
  | 'entries.records'
  | 'entries.prev'
  | 'entries.next'
  | 'entries.jump'
  | 'entries.go'
  | 'entries.jumpPage'
  | 'login.headline1'
  | 'login.headline2'
  | 'login.login'
  | 'login.password'
  | 'login.submit'
  | 'login.showPassword'
  | 'login.hidePassword'
  | 'login.invalid'
  | 'common.user'
  | 'common.loading'

export const messages: Record<'en' | 'ar', Record<MessageKey, string>> = {
  en: {
    'app.crowdSolutions': 'Crowd Solutions',
    'nav.overview': 'Overview',
    'nav.crowdEntries': 'Crowd Entries',
    'nav.logout': 'Logout',
    'lang.label': 'Language',
    'lang.notifications': 'Notifications',
    'lang.socketOff': 'Socket disconnected',
    'notify.live': 'Live',
    'notify.empty': 'No alerts yet. Entry/exit events will show up here.',
    'notify.clear': 'Clear',
    'notify.movement': 'Zone movement',
    'notify.alerts': 'Alerts',
    'notify.close': 'Close alerts',
    'site.select': 'Select site',
    'site.sites': 'Sites',
    'period.today': 'Today',
    'period.yesterday': 'Yesterday',
    'period.last7': 'Last 7 days',
    'period.dateRange': 'Date range',
    'overview.title': 'Overview',
    'overview.occupancy': 'Occupancy',
    'overview.liveOccupancy': 'Live Occupancy',
    'overview.footfallToday': "Today's Footfall",
    'overview.footfallYesterday': "Yesterday's Footfall",
    'overview.footfallLast7': '7-day Footfall',
    'overview.avgDwell': 'Avg Dwell Time',
    'overview.overallOccupancy': 'Overall Occupancy',
    'overview.occupancyLegend': 'Occupancy',
    'overview.demographicsChart': 'Chart of Demographics',
    'overview.totalCrowd': 'Total Crowd',
    'overview.males': 'Males',
    'overview.females': 'Females',
    'overview.demographicsAnalysis': 'Demographics Analysis',
    'overview.male': 'Male',
    'overview.female': 'Female',
    'overview.time': 'Time',
    'overview.count': 'Count',
    'overview.live': 'LIVE',
    'overview.noSites': 'No sites available for this account.',
    'metric.more': 'More',
    'metric.less': 'Less',
    'metric.vsPrevious': 'vs previous period',
    'metric.thanYesterday': 'than yesterday',
    'metric.thanDayBefore': 'than day before',
    'metric.thanPrior7': 'than prior 7 days',
    'entries.title': 'Crowd Entries',
    'entries.subtitle': 'Visit-level entry and exit records',
    'entries.visitor': 'Visitor',
    'entries.gender': 'Gender',
    'entries.severity': 'Severity',
    'entries.zone': 'Zone',
    'entries.entryTime': 'Entry time',
    'entries.exitTime': 'Exit time',
    'entries.dwellTime': 'Dwell time',
    'entries.inside': 'Inside',
    'entries.empty': 'No entry/exit records for this period.',
    'entries.loadFailed': 'Failed to load entries',
    'entries.page': 'Page',
    'entries.of': 'of',
    'entries.records': 'records',
    'entries.prev': 'Previous',
    'entries.next': 'Next',
    'entries.jump': 'Jump to',
    'entries.go': 'Go',
    'entries.jumpPage': 'Page number',
    'login.headline1': 'Welcome to the',
    'login.headline2': 'Crowd Management System',
    'login.login': 'Log In',
    'login.password': 'Password',
    'login.submit': 'Login',
    'login.showPassword': 'Show password',
    'login.hidePassword': 'Hide password',
    'login.invalid': 'Invalid login credentials',
    'common.user': 'User',
    'common.loading': 'Loading',
  },
  ar: {
    'app.crowdSolutions': 'حلول الحشود',
    'nav.overview': 'نظرة عامة',
    'nav.crowdEntries': 'سجلات الدخول',
    'nav.logout': 'تسجيل الخروج',
    'lang.label': 'اللغة',
    'lang.notifications': 'الإشعارات',
    'lang.socketOff': 'انقطع الاتصال المباشر',
    'notify.live': 'مباشر',
    'notify.empty': 'لا توجد تنبيهات بعد. ستظهر أحداث الدخول والخروج هنا.',
    'notify.clear': 'مسح',
    'notify.movement': 'حركة في المنطقة',
    'notify.alerts': 'التنبيهات',
    'notify.close': 'إغلاق التنبيهات',
    'site.select': 'اختر الموقع',
    'site.sites': 'المواقع',
    'period.today': 'اليوم',
    'period.yesterday': 'أمس',
    'period.last7': 'آخر 7 أيام',
    'period.dateRange': 'الفترة الزمنية',
    'overview.title': 'نظرة عامة',
    'overview.occupancy': 'الإشغال',
    'overview.liveOccupancy': 'الإشغال المباشر',
    'overview.footfallToday': 'حركة اليوم',
    'overview.footfallYesterday': 'حركة أمس',
    'overview.footfallLast7': 'حركة 7 أيام',
    'overview.avgDwell': 'متوسط مدة البقاء',
    'overview.overallOccupancy': 'الإشغال الإجمالي',
    'overview.occupancyLegend': 'الإشغال',
    'overview.demographicsChart': 'مخطط التركيبة السكانية',
    'overview.totalCrowd': 'إجمالي الحشد',
    'overview.males': 'ذكور',
    'overview.females': 'إناث',
    'overview.demographicsAnalysis': 'تحليل التركيبة السكانية',
    'overview.male': 'ذكر',
    'overview.female': 'أنثى',
    'overview.time': 'الوقت',
    'overview.count': 'العدد',
    'overview.live': 'مباشر',
    'overview.noSites': 'لا توجد مواقع متاحة لهذا الحساب.',
    'metric.more': 'أكثر',
    'metric.less': 'أقل',
    'metric.vsPrevious': 'مقارنة بالفترة السابقة',
    'metric.thanYesterday': 'من أمس',
    'metric.thanDayBefore': 'من اليوم السابق',
    'metric.thanPrior7': 'من الـ 7 أيام السابقة',
    'entries.title': 'سجلات الدخول',
    'entries.subtitle': 'سجلات دخول وخروج الزوار',
    'entries.visitor': 'الزائر',
    'entries.gender': 'الجنس',
    'entries.severity': 'الخطورة',
    'entries.zone': 'المنطقة',
    'entries.entryTime': 'وقت الدخول',
    'entries.exitTime': 'وقت الخروج',
    'entries.dwellTime': 'مدة البقاء',
    'entries.inside': 'داخل الموقع',
    'entries.empty': 'لا توجد سجلات لهذه الفترة.',
    'entries.loadFailed': 'تعذر تحميل السجلات',
    'entries.page': 'صفحة',
    'entries.of': 'من',
    'entries.records': 'سجل',
    'entries.prev': 'السابق',
    'entries.next': 'التالي',
    'entries.jump': 'انتقال إلى',
    'entries.go': 'اذهب',
    'entries.jumpPage': 'رقم الصفحة',
    'login.headline1': 'مرحبًا بكم في',
    'login.headline2': 'نظام إدارة الحشود',
    'login.login': 'تسجيل الدخول',
    'login.password': 'كلمة المرور',
    'login.submit': 'دخول',
    'login.showPassword': 'إظهار كلمة المرور',
    'login.hidePassword': 'إخفاء كلمة المرور',
    'login.invalid': 'بيانات الدخول غير صحيحة',
    'common.user': 'مستخدم',
    'common.loading': 'جاري التحميل',
  },
}
