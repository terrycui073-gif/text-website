# 素材收集与 AI 处理流程

## 你可以怎么让客户提供图片

最简单的方式：让客户把图片发给你，然后你放进：

```text
public/client-assets/01-raw-photos/
```

如果客户给了 Logo、包装、品牌色、参考网站截图，放进：

```text
public/client-assets/02-logo-brand/
public/client-assets/03-reference-style/
```

如果后面生成了 3D 模型，放进：

```text
public/client-assets/04-3d-models/
```

AI 优化后的成品图放进：

```text
public/client-assets/05-optimized-output/
```

## 推荐客户提供的素材清单

- Logo 文件：PNG / SVG / AI / PSD 均可。
- 品牌色：如果没有，就先用当前页面色彩。
- 每个产品至少 3 张图：正面、侧面、包装。
- 产品参数表：名称、颜色、尺寸、材质、MOQ、包装方式。
- 参考网站：客户喜欢的苹果官网式页面、竞品页面、亚马逊产品链接。

## AI 图片优化步骤

1. 原图筛选：留下主体完整、角度清楚的图。
2. AI 放大：提升低清图分辨率。
3. 去噪和锐化：修复模糊边缘。
4. 去背景：输出透明或干净浅色背景。
5. 统一光影：让 15 个产品看起来像同一套拍摄。
6. 输出 WebP / AVIF：用于网页加载。
7. 生成手机和桌面裁切图。

## 3D 模型步骤

1. 先收集一个主推产品的多角度图。
2. 用 AI 生成或外包制作 `.glb` 模型。
3. 控制模型大小，目标 3-8MB。
4. 放入 `public/client-assets/04-3d-models/`。
5. 替换当前程序化 3D 展示。

## 当前已接入素材

- 原图：`public/client-assets/01-raw-photos/生成圖像：橙色Tangle玩具旋轉展示.png`
- 网页优化图：`public/client-assets/05-optimized-output/orange-tangle-product.webp`
- 备用 AVIF：`public/client-assets/05-optimized-output/orange-tangle-product.avif`
- 风格参考视频：`public/client-assets/03-reference-style/Shopify Supply  Mobbin.mp4`

这张橙色产品图目前用于：

- 第一个产品卡片。
- 首页后的深色产品剧场展示区。

参考视频目前只作为设计参考，不直接展示在客户网站中。提炼出的方向是：黑底细网格、产品悬浮、少量文字、强产品中心感、直接询盘入口。
