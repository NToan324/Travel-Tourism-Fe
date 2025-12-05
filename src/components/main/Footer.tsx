'use client'

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 pt-16 pb-8 relative overflow-hidden gap-10 flex justify-center items-center flex-col">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h3 className="text-white font-bold text-xl mb-4">TRIPLY</h3>
          <p className="text-sm leading-relaxed text-gray-400">
            Trợ lý du lịch thông minh — giúp bạn khám phá, lên lịch và trải nghiệm Việt Nam theo cách dễ dàng nhất.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Liên kết nhanh</h4>
          <ul className="space-y-2 text-sm">
            <li>Trang chủ</li>
            <li>Địa điểm nổi bật</li>
            <li>Chat với Triply AI</li>
            <li>Lên lịch trình</li>
            <li>Lịch trình của tôi</li>
          </ul>
        </div>

        {/* Destinations */}
        <div>
          <h4 className="text-white font-semibold mb-4">Địa điểm phổ biến</h4>
          <ul className="space-y-2 text-sm">
            <li>Hồ Chí Minh</li>
            <li>Hà Nội</li>
            <li>Đà Nẵng</li>
            <li>Nha Trang</li>
            <li>Sa Pa</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-semibold mb-4">Hỗ trợ</h4>
          <ul className="space-y-2 text-sm">
            <li>Trung tâm trợ giúp</li>
            <li>Liên hệ hỗ trợ</li>
            <li>Góp ý & phản hồi</li>
            <li>Điều khoản sử dụng</li>
            <li>Chính sách bảo mật</li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl w-full bg-white/40 h-[0.3px] block"></div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6 sm:flex-row justify-between items-center text-sm text-gray-500">
        <p>© 2025 Triply — Đồng hành cùng hành trình khám phá Việt Nam.</p>

        <div className="flex flex-wrap gap-4 mt-3 sm:mt-0 items-center justify-center">
          <span className="hover:text-white transition">Chính sách bảo mật</span>
          <span className="text-gray-600">|</span>
          <span className="hover:text-white transition">Điều khoản</span>
          <span className="text-gray-600">|</span>
          <span className="hover:text-white transition">Góp ý</span>
        </div>
      </div>
    </footer>
  )
}
