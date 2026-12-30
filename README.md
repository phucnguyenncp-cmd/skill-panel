# Bảng Skill cho Claude

Một bảng nằm cạnh khung chat, gom tất cả skill bạn đang có thành các nút bấm, chia theo mục và có hình minh họa. Bấm một nút là Claude làm việc theo skill đó ngay trong đoạn chat đang mở.

By Phúc Nguyễn (N C P)

## Cài đặt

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

## Cách dùng

1. Gõ việc cần làm vào ô trên cùng.
2. Bấm **Gợi ý skill**, hoặc tự chọn một mục.
3. Bấm **Dùng**.

Để trống ô trên cùng thì skill áp dụng cho yêu cầu gần nhất trong đoạn chat.

- Bấm ☆ để ghim skill hay dùng.
- Bấm **Đổi tên** cạnh tiêu đề để đổi tên của bạn.
- Lỡ đóng bảng thì gõ `/bang-skill`.

## Cần biết

- Bảng chỉ hiện các skill đã có trên máy hoặc tài khoản của bạn, không kèm skill nào.
- Skill cài thêm sau này tự hiện trong bảng.
- Hình minh họa chỉ có trên app máy tính. Ở terminal, bảng hiện dạng danh sách.
- Tên bạn nhập, skill đã ghim và ngày thấy skill lần đầu chỉ lưu trên máy bạn. Bảng không gửi gì ra ngoài.
- Mới thử trên Windows, Claude Code 2.1.358.
