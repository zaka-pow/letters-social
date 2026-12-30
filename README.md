# Letters Social Mini

Ứng dụng React/Vite cho bảng tin lớp học, dùng JSONPlaceholder mô phỏng API bài viết và MapLibre GL JS với style Liberty từ OpenFreeMap, sử dụng dữ liệu OpenStreetMap.

## Chạy ứng dụng

```sh
npm install
npm run dev
```

Mở phần **Bản đồ cộng đồng** ở footer để xem bản đồ đường phố. Nhấn lên bản đồ để chọn tọa độ, sau đó có thể gắn vị trí đó vào bài đăng. MapLibre/OpenFreeMap không cần Mapbox access token; cần kết nối Internet để tải style và bản đồ.

Ảnh bài đăng (tối đa 5 MB), vị trí và bài viết mới chỉ được lưu trong state của trang hiện tại. JSONPlaceholder chỉ mô phỏng POST nên dữ liệu không lưu bền vững qua lần tải lại.

## Kiểm tra

```sh
npm run lint
npm run build
```
