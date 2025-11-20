const danangTours = [
  {
    title: 'Khám phá Bà Nà Hills - Cầu Vàng',
    price: '3.500.000đ',
    badge: 'Được yêu thích nhất',
    duration: '2 ngày 1 đêm',
    rating: 4.9,
    reviews: 106,
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Dạo chơi Phố Cổ Hội An về đêm',
    price: '850.000đ',
    badge: 'Ưu đãi HOT',
    duration: '1 ngày',
    rating: 4.8,
    reviews: 68,
    image:
      'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Nghỉ dưỡng tại biển Mỹ Khê',
    price: '5.200.000đ',
    badge: 'Phù hợp gia đình',
    duration: '3 ngày 2 đêm',
    rating: 5.0,
    reviews: 157,
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
  },
]

const contactCards = [
  { label: 'Địa chỉ', value: '230 Trần Đại Nghĩa, Quận Ngũ Hành Sơn, Đà Nẵng' },
  { label: 'Điện thoại', value: '0283 9300 636' },
  { label: 'Hotline 24/7', value: '1900 8888' },
  { label: 'Email', value: 'support@traveltour.com' },
]

const profileMenu = [
  'Thông tin cá nhân',
  'Lịch sử đặt tour',
  'Tour đã lưu',
  'Phương thức thanh toán',
  'Cài đặt',
  'Cài đặt bảo mật',
]

const heroBg =
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=80'

function Home() {
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900">
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
              GT
            </div>
            <div>
              <div className="text-lg font-bold text-slate-900">GoTour</div>
              <p className="text-xs text-slate-500">Chạm là đi - Đến là trải nghiệm</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <a className="hover:text-blue-600" href="#tours">
              Trang chủ
            </a>
            <a className="hover:text-blue-600" href="#detail">
              Tour trong nước
            </a>
            <a className="hover:text-blue-600" href="#checkout">
              Tours
            </a>
            <a className="hover:text-blue-600" href="#contact">
              Về chúng tôi
            </a>
            <div className="flex items-center gap-3">
              <button className="rounded-full border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50">
                Đăng ký
              </button>
              <button className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
                Đăng nhập
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="space-y-16 pb-16">
        {/* Danang tour listing */}
        <section id="tours" className="mx-auto max-w-6xl space-y-8 px-6 pt-10">
          <div className="flex flex-col gap-2">
            <div className="text-sm text-slate-500">Trang chủ / Tour Đà Nẵng</div>
            <h1 className="text-3xl font-bold text-slate-900">Tour du lịch Đà Nẵng</h1>
            <p className="text-sm text-slate-600">Tìm thấy 47 tour được đề xuất</p>
          </div>

          <div className="grid gap-6 md:grid-cols-[320px_1fr]">
            <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">Bộ lọc</h3>
                <button className="text-sm text-blue-600 hover:underline">Xóa tất cả</button>
              </div>

              <div className="mt-4 space-y-5">
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-slate-800">Lọc theo giá</p>
                  <div className="flex gap-2 text-sm text-slate-600">
                    <span>100.000</span>
                    <div className="h-[3px] flex-1 rounded-full bg-blue-100">
                      <div className="h-full w-2/3 rounded-full bg-blue-500" />
                    </div>
                    <span>10.000.000</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {['1-3 ngày', '3-5 ngày', '5-7 ngày', '7+ ngày'].map((label) => (
                    <label key={label} className="flex items-center gap-3 text-sm text-slate-700">
                      <input className="h-4 w-4 rounded border-slate-300 text-blue-600" defaultChecked={label === '1-3 ngày'} type="checkbox" />
                      {label}
                    </label>
                  ))}
                </div>

                <div className="space-y-3">
                  {['Khuyến mãi HOT', 'Phổ biến nhất', 'Liên quan nhất'].map((label, index) => (
                    <label key={label} className="flex items-center gap-3 text-sm text-slate-700">
                      <input
                        className="h-4 w-4 border-slate-300 text-blue-600"
                        defaultChecked={index === 1}
                        name="sort"
                        type="radio"
                      />
                      {label}
                    </label>
                  ))}
                </div>

                <button className="mt-2 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
                  Áp dụng
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <button className="rounded-full bg-blue-50 px-3 py-1 text-blue-600">Đà Nẵng</button>
                  <button className="rounded-full bg-blue-50 px-3 py-1 text-blue-600">Đà Nẵng</button>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <span>Sắp xếp theo:</span>
                  <button className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm hover:border-blue-200">
                    Phổ biến
                  </button>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                {danangTours.map((tour) => (
                  <article key={tour.title} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                    <div className="relative h-44 w-full overflow-hidden">
                      <img alt={tour.title} className="h-full w-full object-cover" src={tour.image} />
                      <span className="absolute left-3 top-3 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600">
                        {tour.badge}
                      </span>
                      <button className="absolute right-3 top-3 rounded-full bg-white p-2 text-slate-500 shadow hover:text-blue-600">
                        ♥
                      </button>
                    </div>
                    <div className="space-y-3 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <h3 className="text-lg font-semibold">{tour.title}</h3>
                          <p className="text-sm text-slate-600">{tour.duration}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-blue-600">{tour.price}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm text-slate-600">
                        <span className="flex items-center gap-1">
                          ⭐ <span className="font-semibold text-slate-800">{tour.rating}</span> ({tour.reviews})
                        </span>
                        <button className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700">
                          Xem chi tiết
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="flex items-center justify-center gap-2 pt-2 text-sm text-slate-700">
                <button className="rounded-lg px-3 py-2 hover:bg-slate-100">〈</button>
                {[1, 2, 3, 4].map((page) => (
                  <button
                    key={page}
                    className={`rounded-lg px-3 py-2 ${page === 2 ? 'bg-blue-600 text-white' : 'hover:bg-slate-100'}`}
                  >
                    {page}
                  </button>
                ))}
                <button className="rounded-lg px-3 py-2 hover:bg-slate-100">〉</button>
              </div>
            </div>
          </div>
        </section>

        {/* Tour detail */}
        <section
          id="detail"
          className="bg-gradient-to-b from-white to-[#eef2f7] py-12 shadow-inner"
        >
          <div className="mx-auto max-w-6xl space-y-8 px-6">
            <div className="text-sm text-slate-500">Trang chủ / Tour Việt Nam / Du thuyền Vịnh Hạ Long</div>
            <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="overflow-hidden rounded-3xl shadow-lg shadow-slate-200">
                <img
                  alt="Du thuyền Vịnh Hạ Long"
                  className="h-full w-full object-cover"
                  src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1400&q=80"
                />
              </div>

              <div className="space-y-6 rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
                    Hạ Long - Vịnh Bái Tử Long
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">Khám phá Vịnh Hạ Long: Du thuyền sang trọng 2 ngày 1 đêm</h2>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">⭐ 4.9 (125 đánh giá)</span>
                    <span>Hạ Long, Việt Nam</span>
                    <span>2 ngày 1 đêm</span>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                  <div>
                    <p className="text-sm text-slate-500 line-through">3.000.000đ</p>
                    <p className="text-3xl font-bold text-blue-700">2.550.000đ</p>
                    <p className="text-xs text-slate-500">Giá có thể thay đổi tùy theo thời gian</p>
                  </div>
                  <div className="text-right text-sm text-slate-600">
                    <p>Chỉ còn 4 chỗ</p>
                    <p className="text-green-600">Đặt ngay để giữ giá</p>
                  </div>
                </div>

                <form className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-800" htmlFor="startDate">
                      Ngày khởi hành
                    </label>
                    <input
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-blue-100 focus:border-blue-500 focus:ring"
                      defaultValue="2023-10-02"
                      id="startDate"
                      type="date"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-800" htmlFor="guests">
                      Số khách
                    </label>
                    <select
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-blue-100 focus:border-blue-500 focus:ring"
                      id="guests"
                      name="guests"
                    >
                      <option>1 khách</option>
                      <option>2 khách</option>
                      <option>3 khách</option>
                      <option>4 khách</option>
                    </select>
                  </div>
                  <button className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow hover:bg-blue-700">
                    Đặt ngay
                  </button>
                  <button className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-blue-600 hover:border-blue-300">
                    Đặt nhóm
                  </button>
                  <p className="text-center text-xs text-slate-500">Hủy miễn phí trong vòng 24 giờ</p>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Checkout */}
        <section id="checkout" className="mx-auto max-w-6xl space-y-8 px-6">
          <div className="rounded-3xl bg-white p-8 shadow-lg ring-1 ring-slate-200">
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-blue-700">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white">1</span>
              <span>Thông tin khách hàng</span>
              <span className="text-slate-400">—</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-600">2</span>
              <span className="text-slate-500">Thanh toán</span>
              <span className="text-slate-400">—</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-400">3</span>
              <span className="text-slate-500">Hoàn tất</span>
            </div>

            <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-900">Thông tin khách hàng</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Họ và tên</label>
                    <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="Nhập họ và tên" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Email</label>
                    <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="Nhập địa chỉ email" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Số điện thoại</label>
                    <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="Nhập số điện thoại" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Địa chỉ</label>
                    <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="Nhập địa chỉ" />
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl bg-slate-50 p-4">
                  <h4 className="text-sm font-semibold text-slate-800">Số lượng khách</h4>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-sm text-slate-700 ring-1 ring-slate-200">
                      <span>Người lớn</span>
                      <div className="flex items-center gap-2">
                        <button className="h-8 w-8 rounded-lg border border-slate-200">-</button>
                        <span className="font-semibold">2</span>
                        <button className="h-8 w-8 rounded-lg border border-slate-200">+</button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-sm text-slate-700 ring-1 ring-slate-200">
                      <span>Trẻ em</span>
                      <div className="flex items-center gap-2">
                        <button className="h-8 w-8 rounded-lg border border-slate-200">-</button>
                        <span className="font-semibold">1</span>
                        <button className="h-8 w-8 rounded-lg border border-slate-200">+</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
                <h3 className="text-lg font-bold text-slate-900">Tóm tắt đơn hàng</h3>
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="h-16 w-16 overflow-hidden rounded-lg">
                      <img
                        alt="Vịnh Hạ Long"
                        className="h-full w-full object-cover"
                        src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=400&q=80"
                      />
                    </div>
                    <div>
                      <p className="font-semibold">Tour khám phá Vịnh Hạ Long 2 ngày 1 đêm</p>
                      <p className="text-xs text-slate-500">Mã tour: VHL-22S888</p>
                      <p className="text-xs text-slate-500">Ngày đi: 25/12/2024</p>
                    </div>
                  </div>

                  <div className="space-y-2 rounded-lg bg-white p-3 ring-1 ring-slate-200">
                    <div className="flex justify-between"><span>2 Người lớn</span><span>3.600.000đ</span></div>
                    <div className="flex justify-between"><span>1 Trẻ em</span><span>1.200.000đ</span></div>
                    <div className="flex justify-between text-green-600"><span>Ưu đãi (Giảm 20%)</span><span>-1.050.000đ</span></div>
                    <div className="flex justify-between text-blue-600"><span>Combo đôi</span><span>2.000.000đ</span></div>
                    <div className="flex justify-between text-sm text-slate-500"><span>Thuế và phí</span><span>1.000.000đ</span></div>
                  </div>

                  <div className="flex items-center justify-between text-base font-bold">
                    <span>Tổng cộng</span>
                    <span className="text-blue-700">8.750.000đ</span>
                  </div>

                  <button className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow hover:bg-blue-700">
                    Tiếp tục thanh toán
                  </button>
                  <p className="text-center text-xs text-slate-500">Hỗ trợ khách hàng 24/7: 1900 8888</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Profile */}
        <section id="profile" className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 rounded-3xl bg-white p-8 shadow-lg ring-1 ring-slate-200 lg:grid-cols-[300px_1fr]">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-16 w-16 rounded-full bg-slate-100" />
                <div>
                  <p className="font-semibold text-slate-900">Nguyễn Văn A</p>
                  <p className="text-sm text-slate-500">nva@email.com</p>
                </div>
              </div>
              <nav className="space-y-2 text-sm font-semibold text-slate-700">
                {profileMenu.map((item, index) => (
                  <button
                    key={item}
                    className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-left hover:bg-slate-50 ${
                      index === 0 ? 'bg-blue-50 text-blue-700' : ''
                    }`}
                  >
                    <span>{item}</span>
                    {index === 0 && <span className="text-xs">›</span>}
                  </button>
                ))}
              </nav>
            </div>

            <div className="space-y-6 rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Cập nhật và quản lý thông tin tài khoản của bạn tại đây</p>
                  <h3 className="text-xl font-bold text-slate-900">Thông tin cá nhân</h3>
                </div>
                <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-blue-600 hover:border-blue-300">
                  Tải ảnh lên
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Họ và tên</label>
                  <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" defaultValue="Nguyễn Văn A" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Email</label>
                  <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" defaultValue="nva@email.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Số điện thoại</label>
                  <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="0123456789" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Ngày sinh</label>
                  <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="mm/dd/yyyy" />
                </div>
              </div>
              <button className="rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow hover:bg-blue-700">
                Lưu thay đổi
              </button>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 rounded-3xl bg-white p-10 shadow-lg ring-1 ring-slate-200 lg:grid-cols-[1fr_1.1fr]">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Liên hệ & hỗ trợ</h3>
                <p className="text-3xl font-bold text-slate-900">Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn.</p>
                <p className="text-sm text-slate-600">Liên hệ với đội ngũ chúng tôi để được giải đáp nhanh nhất.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {contactCards.map((item) => (
                  <div key={item.label} className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                    <p className="text-sm font-semibold text-slate-800">{item.label}</p>
                    <p className="text-sm text-slate-600">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="overflow-hidden rounded-2xl ring-1 ring-slate-200">
                <img
                  alt="Bản đồ"
                  className="h-56 w-full object-cover"
                  src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1200&q=80"
                />
              </div>
            </div>

            <div className="space-y-6 rounded-2xl bg-slate-50 p-8 ring-1 ring-slate-200">
              <h4 className="text-lg font-bold text-slate-900">Gửi yêu cầu cho chúng tôi</h4>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Họ và tên</label>
                  <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="Nhập họ và tên" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Email</label>
                  <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="you@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Số điện thoại</label>
                  <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="0123 456 789" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Chủ đề</label>
                  <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="Nhập chủ đề" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Nội dung</label>
                <textarea className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" rows="4" placeholder="Viết lời nhắn của bạn" />
              </div>
              <button className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow hover:bg-blue-700">
                Gửi tin nhắn
              </button>
              <details className="rounded-lg bg-white p-4 ring-1 ring-slate-200">
                <summary className="cursor-pointer text-sm font-semibold text-slate-800">Câu hỏi thường gặp (FAQ)</summary>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>Làm thế nào để hủy đơn tour?</li>
                  <li>Thanh toán có an toàn và bảo mật?</li>
                  <li>Tôi có nhận được hóa đơn VAT?</li>
                </ul>
              </details>
            </div>
          </div>
        </section>

        {/* Auth */}
        <section className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white shadow-xl">
            <img
              alt="Nền đăng nhập"
              className="absolute inset-0 h-full w-full object-cover opacity-70"
              src={heroBg}
            />
            <div className="relative space-y-6 p-10">
              <p className="text-sm uppercase tracking-[0.3em] text-blue-100">Đăng nhập</p>
              <h3 className="text-3xl font-bold">Đăng nhập vào tài khoản của bạn</h3>
              <p className="text-sm text-blue-100">Chào mừng trở lại! Vui lòng đăng nhập để tiếp tục.</p>
              <form className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Email hoặc Tên đăng nhập</label>
                  <input
                    className="w-full rounded-lg border border-white/40 bg-white/20 px-3 py-2 text-sm placeholder:text-blue-100 focus:border-white focus:outline-none"
                    placeholder="Nhập email hoặc tên đăng nhập"
                    type="email"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-semibold">
                    <label>Mật khẩu</label>
                    <button className="text-blue-100 underline-offset-4 hover:underline" type="button">
                      Quên mật khẩu?
                    </button>
                  </div>
                  <input
                    className="w-full rounded-lg border border-white/40 bg-white/20 px-3 py-2 text-sm placeholder:text-blue-100 focus:border-white focus:outline-none"
                    placeholder="Nhập mật khẩu"
                    type="password"
                  />
                </div>
                <button className="w-full rounded-lg bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow hover:bg-slate-100">
                  Đăng nhập
                </button>
                <div className="flex flex-col gap-2 text-sm">
                  <button className="w-full rounded-lg bg-red-50 px-4 py-3 font-semibold text-red-600 ring-1 ring-red-100">
                    Đăng nhập với Google
                  </button>
                  <button className="w-full rounded-lg bg-blue-50 px-4 py-3 font-semibold text-blue-700 ring-1 ring-blue-100">
                    Đăng nhập với Facebook
                  </button>
                </div>
                <p className="text-center text-sm text-blue-100">
                  Bạn chưa có tài khoản? <span className="font-semibold">Đăng ký ngay</span>
                </p>
              </form>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 md:items-stretch">
            <div className="overflow-hidden rounded-3xl bg-white p-8 shadow-lg ring-1 ring-slate-200 md:col-span-2">
              <h3 className="text-2xl font-bold text-slate-900">Tạo tài khoản mới</h3>
              <p className="text-sm text-slate-600">Khám phá hành trình dành riêng cho bạn và bắt đầu chuyến đi dễ dàng.</p>
              <form className="mt-6 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Họ và tên</label>
                    <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="Nhập họ và tên" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Địa chỉ Email</label>
                    <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="Nhập email" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Mật khẩu</label>
                    <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="••••••••" type="password" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Xác nhận mật khẩu</label>
                    <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" placeholder="••••••••" type="password" />
                  </div>
                </div>
                <button className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow hover:bg-blue-700">
                  Đăng ký
                </button>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                  <span className="font-semibold">Hoặc tiếp tục với</span>
                  <button className="rounded-full bg-slate-100 px-3 py-1">Google</button>
                  <button className="rounded-full bg-slate-100 px-3 py-1">Facebook</button>
                  <button className="rounded-full bg-slate-100 px-3 py-1">Apple</button>
                </div>
                <p className="text-sm text-slate-600">
                  Bằng việc đăng ký, bạn đồng ý với <span className="text-blue-600">Điều khoản</span> và
                  <span className="text-blue-600"> Chính sách bảo mật</span> của chúng tôi.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home
