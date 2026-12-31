# 上海迪士尼｜加勒比海盗——沉落宝藏之战 · 3D 航线图鉴

[English](./README.md) · **版本 `v1.2.0`** · **[在线体验 ↗](https://tools.xiaosang.cc/sunken-voyage/)** · [GitHub](https://github.com/holynova/sunken-voyage)

基于公开资料推演的上海迪士尼《加勒比海盗——沉落宝藏之战》Three.js 三维空间研究模型。支持**立体全景、俯视平面、乘船视角**三种模式自由切换，按 12 幕逐段对照 4K 乘船实拍定位，并提供可直接导入 Blender 的 [`Sunken-Voyage.glb`](./Sunken-Voyage.glb)。

[下载 Blender 原生模型](blender/Voyage.blend) · [查看 14 张渲染图和机位说明](blender/README.md)

打开网页顶部的 Blender，可逐幕浏览渲染图。原生文件包含 27 个集合和 14 个静态机位，航线为公开资料推演。

![沉落宝藏之战 3D 航线图鉴](./assets/screenshot.png)

## 核心功能

- **三种视角切换**：拖拽旋转立体全景、查看完整水道走向的俯视平面，或进入第一人称乘船视角沿航线自动游览。
- **12 幕逐段索引与实拍对照**：涵盖堡垒码头、餐厅水岸、骷髅洞窟、船舵幻影、潜入深海、沉船墓场、海底宝藏、幽灵船舱、双舰海战、炮舱决斗、倒退滑落与岸边尾声，每幕附 4K 实拍时间戳直达链接。
- **图层与播放控制**：自由开关编号与布景、拖动进度条、`0.5×–4×` 变速、中英文界面切换与高清 PNG 分享卡片导出。
- **Blender 兼容模型**：根目录附带静态分组的 `Sunken-Voyage.glb`，可用 Blender glTF 2.0 直接导入拆看。

## 资料依据与还原边界

以幕后短片约 0:45–1:05 的 Preliminary 平面示意图为底稿，结合逐幕摄影、双轨原理解析与 4K 乘船实录推演而成：

| 内容 | 依据及边界 |
| --- | --- |
| 场景次序 | 根据实录分镜、逐幕摄影与文字说明交叉整理，12 幕为本次归纳。 |
| 平面布局 | 以早期示意图目测拟合闭合样条，弯道与场厅比例为推演，非竣工工程尺寸。 |
| 高差变化 | 下潜与冲出海面按视觉转场表现；离站微降、末段提升、倒退滑落和回站提升按相对高差建模。 |
| 载具转向 | 金线表示单船中心线并插值船头朝向，未模拟水下双轨机械与调度。 |

### 主要参考资料

- [上海迪士尼度假区｜项目介绍](https://www.shanghaidisneyresort.com/zh-cn/experience/attraction/pirates-of-caribbean)
- [Behind the Scenes｜早期平面和剖面](https://www.youtube.com/watch?v=EeT6qvrNN9A&t=50s)
- [Disney Photoblography｜逐幕摄影](https://www.disneyphotoblography.com/2017/02/pirates-of-caribbean-battle-for-sunken.html)
- [Dark Ride Database｜载具与投影](https://darkridedatabase.com/rides/pirates-of-the-caribbean-battle-for-the-sunken-treasure/)
- [4K POV｜全程乘船实录](https://www.youtube.com/watch?v=tddRV-HYqEs)

## 本地运行

```bash
pnpm install
pnpm run dev
pnpm run build
```

## 扫码体验

<img src="./assets/qr.png" width="160" alt="沉落宝藏之战在线体验二维码" />

在线地址：https://tools.xiaosang.cc/sunken-voyage/

## 开源许可

[MIT](./LICENSE)
