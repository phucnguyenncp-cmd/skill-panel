# Skill Panel for Claude | Bảng Skill cho Claude

**Guide | Hướng dẫn:** [English](#english) | [Tiếng Việt](#tiếng-việt)

<p align="center">
  <img src="assets/skill-panel-chat.png" width="900" alt="Khung chat của Claude bên trái, Bảng Skill bên phải: chọn skill logo-design, Claude giới thiệu, hỏi và làm logo">
  <br>
  <em>Illustration | Ảnh minh họa</em>
</p>

<p align="center">
  <img src="assets/skill-panel.png" width="760" alt="Bảng Skill cạnh khung chat của Claude: các mục có biểu tượng, mỗi skill là một thẻ có hình và hai nút Dùng, Gắn lệnh">
  <br>
  <em>Real screenshot | Ảnh chụp thật</em>
</p>

## English

A panel beside the chat that turns every skill you have into a button, sorted into categories with illustrations. Press a button to use a skill in the chat you have open.

By Phúc Nguyễn (N C P)

### Install

Install once and the panel is on your computer for good: it works in every new Code session, whichever folder you open. A session that was already open may not have it until you start a new one.

**Claude desktop app, Code tab**

1. Click **+** next to the prompt box, choose **Plugins**, then **Add marketplace**.
2. Paste `phucnguyenncp-cmd/skill-panel`.
3. Click **Add plugin** on `skill-panel`.
4. Start a new Code session. The panel opens by itself and asks for your name.

**Inside a Claude Code session in the terminal**

```
/plugin install skill-panel --marketplace phucnguyenncp-cmd/skill-panel
```

**From your computer's command line**

```
claude plugin install skill-panel --marketplace phucnguyenncp-cmd/skill-panel
```

### Use

Each skill has two buttons:

- **Dùng** (Use): Claude introduces the skill, suggests what it can do in this chat, then asks what you want.
- **Gắn lệnh** (Insert command): writes `/skill-name` where your cursor is in the chat box, so you can finish the sentence yourself.

Already know what you need? Type it in the box at the top of the panel, then press **Dùng** and the skill starts right away. Press **Gợi ý skill** (Suggest skills) to see which ones fit.

- Press ☆ to pin a skill you use often.
- Press **Đổi tên** (Change name) beside the heading to change your name.
- If you close the panel, type `/bang-skill` in any Code session to open it again.

### Good to know

- The panel's own text is in Vietnamese.
- It lists only the skills already on your computer or account. It ships with none.
- Skills you install later appear by themselves.
- Illustrations show in the desktop app only. In the terminal the panel is a list.
- Your name, your pinned skills and the date each skill was first seen stay on your computer. The panel sends nothing out.
- Tested only on Windows, with Claude Code 2.1.358.

## Tiếng Việt

Một bảng nằm cạnh khung chat, gom tất cả skill bạn đang có thành các nút bấm, chia theo mục và có hình minh họa. Bấm một nút là dùng được skill ngay trong đoạn chat đang mở.

By Phúc Nguyễn (N C P)

### Cài đặt

Chỉ cần cài một lần, bảng nằm luôn trên máy bạn: mở phiên Code mới nào, ở thư mục nào cũng dùng được. Phiên đã mở từ trước có thể chưa có bảng, bạn mở phiên mới là được.

**App Claude trên máy tính, tab Code**

1. Bấm dấu **+** cạnh ô chat, chọn **Plugins**, rồi **Add marketplace**.
2. Dán `phucnguyenncp-cmd/skill-panel`.
3. Bấm **Add plugin** ở mục `skill-panel`.
4. Mở một phiên Code mới. Bảng tự hiện và hỏi tên bạn.

**Trong phiên Claude Code ở terminal**

```
/plugin install skill-panel --marketplace phucnguyenncp-cmd/skill-panel
```

**Từ dòng lệnh của máy**

```
claude plugin install skill-panel --marketplace phucnguyenncp-cmd/skill-panel
```

### Cách dùng

Mỗi skill có hai nút:

- **Dùng**: Claude giới thiệu skill, gợi ý việc làm được trong đoạn chat này, rồi hỏi bạn muốn làm gì.
- **Gắn lệnh**: viết `/tên-skill` vào đúng chỗ con trỏ trong ô chat để bạn gõ tiếp.

Đã biết cần làm gì thì gõ vào ô trên cùng của bảng rồi bấm **Dùng**, skill chạy ngay. Bấm **Gợi ý skill** để xem skill nào hợp.

- Bấm ☆ để ghim skill hay dùng.
- Bấm **Đổi tên** cạnh tiêu đề để đổi tên của bạn.
- Lỡ đóng bảng thì gõ `/bang-skill` ở bất kỳ phiên Code nào để mở lại.

### Cần biết

- Bảng chỉ hiện các skill đã có trên máy hoặc tài khoản của bạn, không kèm skill nào.
- Skill cài thêm sau này tự hiện trong bảng.
- Hình minh họa chỉ có trên app máy tính. Ở terminal, bảng hiện dạng danh sách.
- Tên bạn nhập, skill đã ghim và ngày thấy skill lần đầu chỉ lưu trên máy bạn. Bảng không gửi gì ra ngoài.
- Mới thử trên Windows, Claude Code 2.1.358.
