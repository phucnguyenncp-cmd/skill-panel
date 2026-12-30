// Vietnamese one-liners and shelves for the skills known today. A skill that is
// not here still shows, with its own description, on its plugin's shelf or on
// "Khác".

export const GROUPS: readonly (readonly [id: string, title: string])[] = [
  ['web', 'Thiết kế web'],
  ['brand', 'Logo & banner'],
  ['motion', 'Video'],
  ['3d', '3D & in 3D'],
  ['idea', 'Ý tưởng'],
  ['docs', 'Văn phòng'],
  ['canva', 'Canva'],
  ['figma', 'Figma'],
  ['seo', 'SEO'],
  ['code', 'Lập trình'],
  ['vercel', 'Vercel'],
  ['claude', 'Claude'],
  ['other', 'Khác'],
]

export const DEFAULT_PINS: readonly string[] = [
  'apple-design',
  'frontend-design',
  'improve-animations',
  'logo-design',
  'cad',
]

const PLUGIN_GROUP: Readonly<Record<string, string>> = {
  canva: 'canva',
  vercel: 'vercel',
  'seo-aeo-geo-ultimate': 'seo',
  superpowers: 'code',
  design: 'web',
  'ui-ux-pro-max': 'web',
}

// `$.command.list()` calls these `builtin`, as it does /compact or /clear.
export const BUILTIN_SKILLS: ReadonlySet<string> = new Set([
  'dataviz', 'code-review', 'simplify', 'security-review', 'claude-api', 'run',
  'init', 'update-config', 'keybindings-help', 'fewer-permission-prompts',
  'loop', 'schedule', 'plugin-authoring',
])

const KNOWN: Readonly<Record<string, readonly [group: string, about: string]>> = {
  '21st': ['web', 'Tìm và tạo giao diện từ kho 21st.dev'],
  '21st-ai': ['web', 'Tạo giao diện bằng AI của 21st'],
  '21st-design-sync': ['web', 'Đồng bộ phong cách dự án với 21st'],
  '21st-registry': ['web', 'Đăng và quản lý mẫu của bạn trên 21st'],
  '21st-video': ['motion', 'Video giới thiệu sản phẩm bằng 21st'],
  'apple-design': ['web', 'Giao diện web mượt, tự nhiên kiểu Apple'],
  'frontend-design': ['web', 'Thiết kế trang mới có phong cách riêng'],
  'liquid-glass': ['web', 'Giao diện kính cho ứng dụng iPhone, Mac'],
  hallmark: ['web', 'Trang web mới, không giống AI làm'],
  impeccable: ['web', 'Thiết kế, góp ý và trau chuốt giao diện'],
  'lucian-uxui': ['web', 'Dựng trang và khối giao diện Lucian'],
  'ui-ux-pro-max': ['web', 'Kho màu, chữ, bố cục để làm giao diện'],
  'ui-styling': ['web', 'Làm đẹp giao diện bằng Tailwind, shadcn'],
  'high-end-visual-design': ['web', 'Phong cách sang, nhiều khoảng trống'],
  'design-taste-frontend-v1': ['web', 'Bản cũ của bộ gu thiết kế'],
  'accessibility-review': ['web', 'Kiểm tra trang có dễ dùng cho mọi người'],
  'design-critique': ['web', 'Góp ý cho một bản thiết kế'],
  'design-handoff': ['web', 'Viết thông số để bàn giao cho lập trình'],
  'design:design-system': ['web', 'Kiểm tra và ghi lại hệ thống thiết kế'],
  'ui-ux-pro-max:design-system': ['web', 'Bộ quy ước màu, chữ, khoảng cách'],
  'ux-copy': ['idea', 'Viết chữ trên nút, thông báo, màn hình'],
  'user-research': ['idea', 'Lên kế hoạch phỏng vấn người dùng'],
  'research-synthesis': ['idea', 'Tóm tắt kết quả nghiên cứu người dùng'],
  dataviz: ['web', 'Biểu đồ và bảng số liệu dễ đọc'],

  'logo-design': ['brand', 'Thiết kế logo từ ý tưởng đến file dùng thật'],
  brand: ['brand', 'Giọng điệu và nhận diện thương hiệu'],
  'ui-ux-pro-max:design': ['brand', 'Trọn bộ nhận diện: logo, banner, ảnh mạng xã hội'],
  'banner-design': ['brand', 'Banner mạng xã hội, quảng cáo, in ấn'],

  'improve-animations': ['motion', 'Sửa chuyển động bị giật hoặc rối'],
  'blank-page': ['motion', 'Biến một câu ý tưởng thành đề bài chi tiết'],
  gsap: ['motion', 'Chuyển động web bằng GSAP'],
  'video-shotcraft': ['motion', 'Video sản phẩm kiểu điện ảnh'],

  cad: ['3d', 'Vẽ chi tiết 3D đúng kích thước'],
  print3d: ['3d', 'Chuẩn bị file và đưa sang máy in 3D'],
  'sprite-stacking': ['3d', 'Pixel art giả 3D xoay được'],
  pixelfx: ['3d', 'Hiệu ứng pixel art'],

  antialgorithm: ['idea', 'Tránh ý tưởng an toàn, nhàm chán'],
  'grill-me': ['idea', 'Hỏi vặn để làm rõ ý tưởng của bạn'],
  grilling: ['idea', 'Hỏi vặn một kế hoạch hoặc quyết định'],
  brainstorming: ['idea', 'Bàn ý tưởng trước khi bắt tay làm'],
  unslop: ['idea', 'Sửa câu chữ cho bớt giọng AI'],
  caveman: ['idea', 'Trả lời cực ngắn gọn'],
  'deep-research': ['idea', 'Nghiên cứu sâu nhiều nguồn'],

  docs: ['docs', 'Tài liệu soạn chung trên Claude'],
  docx: ['docs', 'Tạo và sửa file Word'],
  pdf: ['docs', 'Làm việc với file PDF'],
  pptx: ['docs', 'Tạo và sửa PowerPoint'],
  xlsx: ['docs', 'Tạo và sửa Excel'],
  slides: ['docs', 'Bài thuyết trình dạng web'],
  'google-workspace': ['docs', 'Google Drive, Docs, Sheets'],
  morning: ['docs', 'Bản tin buổi sáng của bạn'],

  'canva-agent-guide': ['canva', 'Bắt đầu mọi việc với Canva'],
  'canva-autofill': ['canva', 'Điền dữ liệu vào mẫu Canva'],
  'canva-brand-check': ['canva', 'Kiểm tra thiết kế có đúng thương hiệu'],
  'canva-bulk-create': ['canva', 'Tạo hàng loạt thiết kế từ bảng dữ liệu'],
  'canva-cli': ['canva', 'Điều khiển Canva bằng dòng lệnh'],
  'canva-create-flyer': ['canva', 'Làm tờ rơi'],
  'canva-design-feedback': ['canva', 'Góp ý cho thiết kế Canva'],
  'canva-edit-design': ['canva', 'Sửa một thiết kế Canva có sẵn'],
  'canva-implement-feedback': ['canva', 'Sửa theo góp ý trên Canva'],
  'canva-instagram-post': ['canva', 'Bài đăng, Story Instagram'],
  'canva-product-ad': ['canva', 'Quảng cáo từ ảnh sản phẩm'],
  'canva-resize-for-social-media': ['canva', 'Đổi cỡ cho từng mạng xã hội'],
  'canva-social-media-campaign': ['canva', 'Trọn bộ chiến dịch mạng xã hội'],
  'canva-template-autofill-setup': ['canva', 'Biến thiết kế thành mẫu điền sẵn'],
  'canva-thumbnail-maker': ['canva', 'Ảnh bìa YouTube'],

  seo: ['seo', 'Bắt đầu mọi việc SEO'],
  'seo-audit': ['seo', 'Kiểm tra SEO toàn trang web'],
  'seo-page': ['seo', 'Kiểm tra SEO một trang'],
  'seo-content': ['seo', 'Viết và sửa nội dung chuẩn SEO'],
  'seo-research': ['seo', 'Tìm từ khóa và nhu cầu tìm kiếm'],
  'seo-local': ['seo', 'SEO cho cửa hàng ở địa phương'],
  'seo-technical': ['seo', 'Lỗi kỹ thuật cản Google đọc trang'],
  'seo-schema': ['seo', 'Dữ liệu có cấu trúc cho Google'],
  'seo-images': ['seo', 'Tối ưu hình ảnh'],
  'seo-video': ['seo', 'Tối ưu video'],
  'seo-sitemap': ['seo', 'Tạo và kiểm tra sitemap'],
  'seo-architecture': ['seo', 'Cấu trúc trang và liên kết nội bộ'],
  'seo-authority': ['seo', 'Liên kết trỏ về trang'],
  'seo-commerce': ['seo', 'SEO cho trang bán hàng'],
  'seo-competitor-pages': ['seo', 'Trang so sánh với đối thủ'],
  'seo-geo': ['seo', 'Để AI hiểu và nhắc đến bạn'],
  'seo-aeo': ['seo', 'Để nội dung thành câu trả lời của AI'],
  'seo-agentic': ['seo', 'Để trợ lý AI dùng được trang web'],
  'seo-hreflang': ['seo', 'Trang nhiều ngôn ngữ'],
  'seo-news-discover': ['seo', 'Google News và Discover'],
  'seo-performance': ['seo', 'Theo dõi kết quả SEO'],
  'seo-plan': ['seo', 'Lên kế hoạch SEO'],
  'seo-action-plan': ['seo', 'Danh sách việc SEO cần làm'],
  'seo-programmatic': ['seo', 'Tạo nhiều trang theo mẫu'],
  'optimise-seo': ['seo', 'Sửa SEO trực tiếp trên trang'],
  'ai-search-research': ['seo', 'Mọi người hỏi AI điều gì'],
  'ai-visibility-monitor': ['seo', 'Đo AI có nhắc đến bạn không'],

  'code-review': ['code', 'Tìm lỗi trong phần code vừa sửa'],
  simplify: ['code', 'Làm gọn phần code vừa sửa'],
  'security-review': ['code', 'Kiểm tra bảo mật phần code vừa sửa'],
  run: ['code', 'Chạy thử ứng dụng của dự án'],
  init: ['code', 'Tạo file CLAUDE.md mô tả dự án'],
  'claude-api': ['code', 'Viết ứng dụng dùng Claude API'],
  'agent-skills': ['code', 'Bộ kỹ năng lập trình của Addy Osmani'],
  graphify: ['code', 'Hiểu cấu trúc một dự án code'],
  speckit: ['code', 'Viết đặc tả trước rồi mới code'],
  ponytail: ['code', 'Sửa code ít nhất có thể'],
  'playwright-cli': ['code', 'Tự động thử trang web trên trình duyệt'],
  'context7-mcp': ['code', 'Tra tài liệu mới nhất của thư viện'],
  'systematic-debugging': ['code', 'Tìm nguyên nhân lỗi từng bước'],
  'writing-plans': ['code', 'Viết kế hoạch trước khi làm'],
  'executing-plans': ['code', 'Làm theo kế hoạch đã viết'],
  'test-driven-development': ['code', 'Viết bài kiểm tra trước khi code'],
  'verification-before-completion': ['code', 'Kiểm tra kỹ trước khi báo xong'],
  'requesting-code-review': ['code', 'Nhờ xem lại code khi làm xong'],
  'receiving-code-review': ['code', 'Xử lý góp ý về code'],
  'dispatching-parallel-agents': ['code', 'Chia nhiều việc làm cùng lúc'],
  'subagent-driven-development': ['code', 'Giao từng phần cho trợ lý phụ'],
  'finishing-a-development-branch': ['code', 'Hoàn tất và gộp nhánh code'],
  'using-git-worktrees': ['code', 'Làm tính năng ở bản sao riêng'],

  'vercel:deploy': ['vercel', 'Đưa dự án lên mạng bằng Vercel'],
  'vercel:status': ['vercel', 'Xem trạng thái dự án Vercel'],
  'vercel:env': ['vercel', 'Quản lý biến môi trường Vercel'],
  'vercel:bootstrap': ['vercel', 'Cài đặt dự án với Vercel'],

  'skill-creator': ['claude', 'Tạo skill mới của riêng bạn'],
  'plugin-authoring': ['claude', 'Tạo bảng, nút, giao diện cho Claude'],
  'setup-claude': ['claude', 'Hướng dẫn cài đặt Claude'],
  'consolidate-memory': ['claude', 'Dọn lại ghi nhớ của Claude'],
  'import-memory': ['claude', 'Chuyển ghi nhớ từ AI khác sang'],
  'explain-usage': ['claude', 'Xem phiên này tốn bao nhiêu'],
  'computer-use': ['claude', 'Để Claude điều khiển máy tính'],
  'built-in-browser': ['claude', 'Trình duyệt có sẵn trong app'],
  'chrome-browser': ['claude', 'Điều khiển Chrome của bạn'],
  'iphone-widget-builder': ['claude', 'Widget cho iPhone'],
  'android-widget-builder': ['claude', 'Widget cho Android'],
  'update-config': ['claude', 'Đổi cài đặt của Claude Code'],
  'keybindings-help': ['claude', 'Đổi phím tắt'],
  'fewer-permission-prompts': ['claude', 'Bớt các lần hỏi xin phép'],
  loop: ['claude', 'Lặp lại một việc theo chu kỳ'],
  schedule: ['claude', 'Hẹn giờ cho Claude tự làm'],
}

const HAS_VIETNAMESE = /[ăâđêôơưàáảãạèéẻẽẹìíỉĩịòóỏõọùúủũụỳýỷỹỵ]/i

const shorten = (text: string): string => {
  const line = text.replace(/\s+/g, ' ').trim()
  const stop = line.search(/[.!?](\s|$)/)
  const first = stop > 20 ? line.slice(0, stop) : line

  return first.length > 110 ? `${first.slice(0, 107).trimEnd()}…` : first
}

export const describe = (
  id: string,
  description: string,
): { group: string; about: string } => {
  const cut = id.lastIndexOf(':')
  const bare = id.slice(cut + 1)
  const plugin = cut < 0 ? '' : id.slice(0, cut)
  const known = KNOWN[id] ?? KNOWN[bare]
  const about = shorten(description)

  if (known !== undefined) {
    // A skill the person wrote in Vietnamese keeps its own words.
    return { group: known[0], about: HAS_VIETNAMESE.test(about) ? about : known[1] }
  }

  const group =
    PLUGIN_GROUP[plugin] ??
    (bare.startsWith('figma-') ? 'figma' : bare.startsWith('canva-') ? 'canva' : 'other')

  return { group, about }
}
