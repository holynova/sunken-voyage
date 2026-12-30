// x,z in model units. Intermediate points constrain the channel between stops.
export const stops = [
  [
    '堡垒码头',
    [21, 17],
    [[29, 18], [34, 14]],
    '沿长站台登船。排队区穿过堡垒的物资间、地图室和牢房，模型从水上行程开始。',
    'Fortress Dock',
    'Board along the long load station. The queue winds through armory, map room, and prison cells; this model begins at water dispatch.'
  ],
  [
    '餐厅水岸',
    [34, 8],
    [[33, 2], [28, 0]],
    '水道与巴波萨烧烤的用餐区相邻。拱廊、暖灯和临水木栈道把餐厅变成港口的一部分。',
    'Barbossa’s Waterfront',
    'The flume glides past Barbossa’s Bounty dining terrace, where warm lanterns, stone arches, and boardwalks frame the harbor.'
  ],
  [
    '骷髅洞窟',
    [21, 5],
    [[16, 7], [10, 5]],
    '经过海盗遗骸与牢笼，视野从开阔的港口收窄。岩壁遮住下一幕，船沿连续弯道进入暗区。',
    'Skeleton Cavern',
    'Passing skeletal pirates and hanging cages, rock walls narrow the view and shield the show building as the boat curves into darkness.'
  ],
  [
    '船舵幻影',
    [9, -1],
    [[14, -5], [17, -10]],
    '破船的舵轮旁，骷髅变成船长。灯光切换与反射幻象让两个形象看起来占据同一位置。',
    'Helm Illusion',
    'Beside a shattered ship’s helm, a skeleton transforms into Captain Jack Sparrow via lighting crossfades and Pepper’s ghost optics.'
  ],
  [
    '潜入深海',
    [11, -14],
    [[6, -17]],
    '船转向蓝色大画面，气泡和海面向上退去，制造下沉感。这段水道按平面处理。',
    'Plunge to the Deep',
    'The boat rotates toward a towering curved screen as bubbles and the ocean surface rush upward to create the sensation of diving.'
  ],
  [
    '沉船墓场',
    [12, -24],
    [[9, -29], [1, -29]],
    '穿行于残骸和海怪触腕之间。实体船肋框住后面的影像，前后景一起构成海底纵深。',
    'Shipwreck Graveyard',
    'Weave between broken hulls and Kraken tentacles—physical ship ribs frame rear projection screens to build deep underwater parallax.'
  ],
  [
    '海底宝藏',
    [-6, -23],
    [[-6, -17]],
    '金币和宝箱在暖光中出现。近处的实物与远处蓝色海水形成对比，船向宝藏一侧转向。',
    'Sunken Treasure',
    'Overflowing chests and golden mounds glow against abyssal blue waters as the dual-track system pivots the boat toward the hoard.'
  ],
  [
    '幽灵船舱',
    [-1, -10],
    [[-2, -5], [-9, -4]],
    '进入戴维·琼斯所在的船舱，管风琴和机械人偶构成近景。舱门转场后，影像带着船队冲出海面。',
    'Davy Jones’s Cabin',
    'Inside the Flying Dutchman, the pipe organ and animatronics anchor the foreground before a theatrical surge breaches back to the surface.'
  ],
  [
    '双舰海战',
    [-16, -15],
    [[-22, -24], [-28, -24], [-32, -19]],
    '船从两艘战舰之间通过。实体船舷和远景屏幕衔接，炮火、烟雾与水花把视线引向两侧。',
    'Galleon Crossfire',
    'Sail directly between two full-scale battling hulls seamlessly stitched to panoramic projection domes with cannon blasts and water plumes.'
  ],
  [
    '炮舱决斗',
    [-30, -9],
    [[-27, -2]],
    '船驶入破损的炮舱，观看双剑交锋。炮击打破舱壁，涌水效果掩护游船倒退离场。',
    'Gun Deck Duel',
    'Enter a splintered gun deck for a swordfight; a cannon blast breaches the hull and rushing water cues the boat’s reverse retreat.'
  ],
  [
    '倒退滑落',
    [-23, 9],
    [[-18, 24], [-13, 27], [-8, 23]],
    '船尾先行，沿斜坡滑落并溅起水花。模型夸大了坡度以便看清，回升位置仅为闭环示意。',
    'Reverse Flume Drop',
    'Stern-first, the boat slides down a real splashdown ramp. The slope is exaggerated here for legibility; the return lift closes the loop.'
  ],
  [
    '岸边尾声',
    [-10, 15],
    [[-11, 11], [-6, 10], [3, 13]],
    '经过搁浅的小艇和最后的藏宝场景，水道转回站台。结尾有不同的宝藏效果。',
    'Shoreline Finale',
    'Glide past a beached skiff and the final treasure vignette before curving back to the fortress unload platform.'
  ]
]

export const refs = [
  [
    '上海迪士尼度假区｜项目介绍',
    'https://www.shanghaidisneyresort.com/zh-cn/experience/attraction/pirates-of-caribbean',
    '项目名称、堡垒排队区与海底冒险主题。',
    'Shanghai Disney Resort · Official Overview',
    'Attraction title, fortress queue lore, and sunken treasure premise.'
  ],
  [
    'Behind the Scenes｜早期平面和剖面',
    'https://www.youtube.com/watch?v=EeT6qvrNN9A&t=50s',
    '约 0:50 的 Preliminary 图是布局底稿。按图辨认站台、弯道、场厅与长回程，局部曲线为手工拟合。',
    'Behind the Scenes · Preliminary Plan & Section',
    'The preliminary layout at ~0:50 serves as spatial reference for station, bends, battle hall, and return flume.'
  ],
  [
    'Disney Photoblography｜逐幕摄影',
    'https://www.disneyphotoblography.com/2017/02/pirates-of-caribbean-battle-for-sunken.html',
    '核对船舵、沉船、宝藏、上浮、海战、倒退与尾声顺序。',
    'Disney Photoblography · Scene-by-Scene Photos',
    'Cross-checks helm, graveyard, treasure, breach, crossfire, drop, and finale sequence.'
  ],
  [
    'Analysis of Pirates｜效果拆解',
    'https://www.youtube.com/watch?v=e3XpkVMdclk',
    '通过画面核对餐厅、反射幻象、实体船肋、投影及炮舱。效果解释属于作者分析。',
    'Analysis of Pirates · Effects Breakdown',
    'Visual cross-reference for waterfront, Pepper’s ghost, ship ribs, screens, and gun deck.'
  ],
  [
    'Dark Ride Database｜载具与投影',
    'https://darkridedatabase.com/rides/pirates-of-the-caribbean-battle-for-the-sunken-treasure/',
    '水下导轨控制速度和朝向。金线仅表示船体中心轨迹。',
    'Dark Ride Database · Ride System & Media',
    'Magnetic underwater guideway controls yaw and speed; the gold ribbon traces boat centerline.'
  ],
  [
    'High Tech Pirates｜轨道演示',
    'https://www.youtube.com/watch?v=lpX8YHcepW8&t=643s',
    '双轨与转向原理参考。模型用关键点示意朝向，未模拟机械组件。',
    'High Tech Pirates · Track Demonstration',
    'Reference for dual-rail orientation mechanics; yaw is interpolated smoothly in this model.'
  ],
  [
    '4K POV｜乘船实录',
    'https://www.youtube.com/watch?v=tddRV-HYqEs',
    '可与模型按场景顺序对照观看。',
    '4K POV · Full Ride-Through',
    'Timestamped walkthrough matched to each of the 12 acts.'
  ]
]

export const seconds = [105, 149, 177, 227, 247, 276, 358, 406, 450, 492, 536, 570]
