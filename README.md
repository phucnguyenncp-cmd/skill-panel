# Skill Panel for Claude | Bảng Skill cho Claude

**Guide | Hướng dẫn:** [English](#english) | [Tiếng Việt](#tiếng-việt)

## English

A panel beside the chat that turns every skill you have into a button, sorted into categories with illustrations. Press a button and Claude applies that skill in the chat you have open.

By Phúc Nguyễn (N C P)

### Install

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

1. Type what you need in the box at the top.
2. Press **Gợi ý skill** (Suggest skills), or pick a category yourself.
3. Press **Dùng** (Use).

Leave the box empty and the skill applies to your latest request in the chat.

- Press ☆ to pin a skill you use often.
- Press **Đổi tên** (Change name) beside the heading to change your name.
- If you close the panel, type `/bang-skill` to open it again.

### Good to know

- The panel's own text is in Vietnamese.
- It lists only the skills already on your computer or account. It ships with none.
- Skills you install later appear by themselves.
- Illustrations show in the desktop app only. In the terminal the panel is a list.
- Your name, your pinned skills and the date each skill was first seen stay on your computer. The panel sends nothing out.
- Tested only on Windows, with Claude Code 2.1.358.

## Tiếng Việt

Một bảng nằm cạnh khung chat, gom tất cả skill bạn đang có thành các nút bấm, chia theo mục và có hình minh họa. Bấm một nút là Claude làm việc theo skill đó ngay trong đoạn chat đang mở.

By Phúc Nguyễn (N C P)

### Cài đặt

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

1. Gõ việc cần làm vào ô trên cùng.
2. Bấm **Gợi ý skill**, hoặc tự chọn một mục.
3. Bấm **Dùng**.

Để trống ô trên cùng thì skill áp dụng cho yêu cầu gần nhất trong đoạn chat.

- Bấm ☆ để ghim skill hay dùng.
- Bấm **Đổi tên** cạnh tiêu đề để đổi tên của bạn.
- Lỡ đóng bảng thì gõ `/bang-skill`.

### Cần biết

- Bảng chỉ hiện các skill đã có trên máy hoặc tài khoản của bạn, không kèm skill nào.
- Skill cài thêm sau này tự hiện trong bảng.
- Hình minh họa chỉ có trên app máy tính. Ở terminal, bảng hiện dạng danh sách.
- Tên bạn nhập, skill đã ghim và ngày thấy skill lần đầu chỉ lưu trên máy bạn. Bảng không gửi gì ra ngoài.
- Mới thử trên Windows, Claude Code 2.1.358.
