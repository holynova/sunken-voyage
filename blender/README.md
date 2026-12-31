# 沉落宝藏之战 · Blender 空间研究版

使用 Blender 5.2.1 打开 [Voyage.blend](Voyage.blend)。模型独立于已发布的 Three.js 版本。所有布景在 Blender 中生成，没有导入旧 GLB。材质由节点生成，不依赖本机外部贴图。

时间轴是静态机位索引。第 1 帧为立体总图，第 11 帧为俯视图。从第 21 帧起每隔 10 帧切换一幕。按数字键盘 0 进出相机视图，使用渲染预览查看灯光。右上角集合按场景分组，可隐藏 00 · 航线标注，单独查看水域与实景。附图的近景关闭了标注，并将主光从 2.05 调到 0.48。

|帧|场景|帧|场景|
|---|---|---|---|
|21|[堡垒站台](renders/Harbor.png)|81|[海底宝藏](renders/Treasure.png)|
|31|[餐厅水岸](renders/Dining.png)|91|[幽灵船舱](renders/Organ.png)|
|41|[洞窟](renders/Cave.png)|101|[双舰](renders/Battle.png)|
|51|[舵轮](renders/Helm.png)|111|[炮舱](renders/Cannons.png)|
|61|[下潜](renders/Dive.png)|121|[倒退坡道](renders/Drop.png)|
|71|[沉船与触腕](renders/Kraken.png)|131|[岸边尾声](renders/Shore.png)|

参考[幕后早期平面](https://www.youtube.com/watch?v=EeT6qvrNN9A&t=50s)、[逐幕摄影](https://www.disneyphotoblography.com/2017/02/pirates-of-caribbean-battle-for-sunken.html)和[实录](https://www.youtube.com/watch?v=tddRV-HYqEs)。path.json 沿用上版手工拟合的中心线，按每段 24 份重新采样。未取得竣工平面、标高和相机标定数据，不能量化绝对尺寸误差。船舶、弧幕、场地及灯光均为解释性重建。无人物演出、原片投影、实际轨道机械和后台空间。船体停靠在站台。

在本目录执行以下命令可重新生成文件。构建会覆盖同名模型，手动编辑请先另存。

```sh
blender -b --python-exit-code 1 -P build.py
blender -b Voyage.blend -P check.py
blender -b Voyage.blend -P render.py -- Overview Plan Harbor Dining Cave Helm Dive Kraken Treasure Organ Battle Cannons Drop Shore
```

check.py 使用三条竖向采样线，横向偏移为 0、±1，检查水面上方 0.32 至 2.42 个模型单位内的布景。排除底板、标注、水道和停靠游船。此检查不包含转弯包络与真实载具动力学。
